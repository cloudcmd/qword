import daffy from 'daffy';
import {alert} from 'smalltalk';

const {applyPatch} = daffy;

const getHost = () => {
    const l = location;
    
    return l.origin || l.protocol + '//' + l.host;
};

export default function() {
    const qword = this;
    const href = getHost();
    const FIVE_SECONDS = 5000;
    
    const patch = (name, data) => {
        socket.emit('patch', name, data);
    };
    
    const {_prefixSocket} = qword;
    
    const socket = globalThis.io.connect(href + _prefixSocket, {
        'max reconnection attempts': 2 ** 32,
        'reconnection limit': FIVE_SECONDS,
        'path': this._socketPath + '/socket.io',
    });
    
    this._socket = socket;
    
    socket.on('reject', () => {
        this.emit('reject');
    });
    
    socket.on('connect', () => {
        qword._patch = patch;
    });
    
    socket.on('message', (msg) => {
        this._onSave(null, msg);
    });
    
    socket.on('file', (name, data) => {
        qword
            .setModeForPath(name)
            .setValueFirst(name, data)
            .moveCursorTo(0, 0);
    });
    
    socket.on('patch', (name, data, hash) => {
        if (name !== this._FileName)
            return;
        
        if (hash !== this._story.getHash(name))
            return;
        
        const cursor = qword.getCursor();
        const value = qword.getValue();
        const result = applyPatch(value, data);
        
        this.setValue(result);
        
        this
            ._story
            .setData(name, value)
            .setHash(name, this.sha());
        
        qword.moveCursorTo(cursor.row, cursor.column);
    });
    
    socket.on('disconnect', () => {
        qword.save.patch = globalThis._patchHttp;
    });
    
    socket.on('err', (error) => {
        alert(this._TITLE, error);
    });
}

import {test} from 'supertape';
import {highlightStyle} from './highlight.js';

test('highlight: highlightStyle is defined', (t) => {
    t.ok(highlightStyle);
    t.end();
});

test('highlight: highlightStyle has specs array', (t) => {
    const result = Array.isArray(highlightStyle.specs);
    
    t.ok(result);
    t.end();
});

test('highlight: highlightStyle has keyword class', (t) => {
    let hasKeyword = false;
    
    for (const s of highlightStyle.specs) {
        if (s.class === 'hl-keyword') {
            hasKeyword = true;
            break;
        }
    }
    
    t.ok(hasKeyword);
    t.end();
});

test('highlight: highlightStyle has function class', (t) => {
    let hasFunction = false;
    
    for (const s of highlightStyle.specs) {
        if (s.class === 'hl-function') {
            hasFunction = true;
            break;
        }
    }
    
    t.ok(hasFunction);
    t.end();
});

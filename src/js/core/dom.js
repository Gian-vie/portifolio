/**
 * Safe DOM & SVG Builders (Zero innerHTML — Security Rule 4.2)
 */
(function (root) {
    'use strict';

    const Portfolio = (root.Portfolio = root.Portfolio || {});
    const SVG_NS = 'http://www.w3.org/2000/svg';

    /**
     * Create an SVG element with optional attributes and text content.
     */
    function createSvgEl(tag, attrs, textContent) {
        const el = document.createElementNS(SVG_NS, tag);
        if (attrs) {
            const keys = Object.keys(attrs);
            for (let i = 0; i < keys.length; i++) {
                el.setAttribute(keys[i], String(attrs[keys[i]]));
            }
        }
        if (textContent !== undefined && textContent !== null) {
            el.textContent = textContent;
        }
        return el;
    }

    /**
     * Build Arrow and I-Beam cursor SVGs for a Swarm agent.
     */
    function createCursorSVGs(color) {
        // Arrow SVG
        const arrowSvg = createSvgEl('svg', {
            width: 20,
            height: 20,
            viewBox: '0 0 24 24'
        });
        arrowSvg.style.filter = 'drop-shadow(0 2px 4px rgba(0,0,0,0.65))';

        arrowSvg.appendChild(createSvgEl('polygon', {
            points: '3,3 10,20 13,13 20,10',
            fill: color,
            stroke: '#000000',
            'stroke-width': '1.5'
        }));

        // I-Beam SVG
        const ibeamSvg = createSvgEl('svg', {
            width: 20,
            height: 20,
            viewBox: '0 0 24 24'
        });
        ibeamSvg.style.display = 'none';
        ibeamSvg.style.filter = 'drop-shadow(0 2px 4px rgba(0,0,0,0.65))';

        ibeamSvg.appendChild(createSvgEl('path', {
            d: 'M8,4 L16,4 M12,4 L12,20 M8,20 L16,20',
            stroke: color,
            'stroke-width': '2.2',
            'stroke-linecap': 'round'
        }));

        return { arrowSvg, ibeamSvg };
    }

    /**
     * Non-Destructive Text Node Wrapper for Typewriter Mode.
     * Replaces non-whitespace characters with <span class="tw-char">.
     */
    function wrapTextNodes(rootEl) {
        const chars = [];
        const walker = document.createTreeWalker(rootEl, NodeFilter.SHOW_TEXT, null, false);
        const textNodes = [];

        while (walker.nextNode()) {
            const node = walker.currentNode;
            if (node.nodeValue && node.nodeValue.trim().length > 0) {
                textNodes.push(node);
            }
        }

        textNodes.forEach((node) => {
            const frag = document.createDocumentFragment();
            const text = node.nodeValue;
            for (let i = 0; i < text.length; i++) {
                const ch = text[i];
                if (ch === ' ' || ch === '\n' || ch === '\t') {
                    frag.appendChild(document.createTextNode(ch));
                } else {
                    const span = document.createElement('span');
                    span.className = 'tw-char';
                    span.textContent = ch;
                    frag.appendChild(span);
                    chars.push(span);
                }
            }
            node.parentNode.replaceChild(frag, node);
        });

        return chars;
    }

    Portfolio.dom = Object.freeze({
        SVG_NS,
        createSvgEl,
        createCursorSVGs,
        wrapTextNodes
    });
})(window);

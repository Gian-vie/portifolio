/**
 * Figma-Style Marquee Selection Box Builder (Zero innerHTML)
 */
(function (root) {
    'use strict';

    const Portfolio = (root.Portfolio = root.Portfolio || {});
    const HANDLE_POSITIONS = Object.freeze(['tl', 'tr', 'bl', 'br']);

    function createMarqueeBox(marqueeLayer, cfg, labelStr) {
        const box = document.createElement('div');
        box.className = 'marquee-box';
        box.style.setProperty('--agent-color', cfg.color);
        box.style.setProperty('--agent-bg', cfg.bg);

        for (let i = 0; i < HANDLE_POSITIONS.length; i++) {
            const handle = document.createElement('div');
            handle.className = 'marquee-handle ' + HANDLE_POSITIONS[i];
            box.appendChild(handle);
        }

        const label = document.createElement('div');
        label.className = 'marquee-label';
        label.textContent = labelStr;
        box.appendChild(label);

        const dims = document.createElement('div');
        dims.className = 'marquee-dims';
        dims.textContent = '0 × 0 px';
        box.appendChild(dims);

        marqueeLayer.appendChild(box);
        return { box, label, dims };
    }

    Portfolio.swarm = Portfolio.swarm || {};
    Portfolio.swarm.createMarqueeBox = createMarqueeBox;
})(window);

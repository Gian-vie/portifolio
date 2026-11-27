/**
 * Pure Math Helpers for 60fps Interpolation & Easing
 */
(function (root) {
    'use strict';

    const Portfolio = (root.Portfolio = root.Portfolio || {});

    function lerp(a, b, t) {
        return a + (b - a) * t;
    }

    function clamp(v, min, max) {
        return Math.max(min, Math.min(max, v));
    }

    function smoothstep(x) {
        const t = clamp(x, 0, 1);
        return t * t * (3 - 2 * t);
    }

    Portfolio.math = Object.freeze({
        lerp,
        clamp,
        smoothstep
    });
})(window);

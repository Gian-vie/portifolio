/**
 * Application Bootstrap Entry Point
 * Enforces manual scroll restoration and mounts graphics, visual effects, and the Swarm Scroll Engine.
 */
(function (root) {
    'use strict';

    // Force scroll to top on page refresh
    if ('scrollRestoration' in history) {
        history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);

    const Portfolio = (root.Portfolio = root.Portfolio || {});

    window.addEventListener('DOMContentLoaded', () => {
        // 1. Mount dynamic SVG graphics (Zero innerHTML)
        Portfolio.graphics.mountConstellations();
        Portfolio.graphics.mountSantaSleighSprites();

        // 2. Initialize visual effects
        Portfolio.effects.initHeroSpotlight();

        const cometsCanvas = document.getElementById('standby-comets-layer');
        const standbyComets = Portfolio.effects.createStandbyComets(cometsCanvas);

        const heroEl = document.getElementById('hero');
        const sleighActor = document.getElementById('santa-sleigh-actor');
        const santaSleigh = Portfolio.effects.createSantaSleigh(heroEl, sleighActor);

        // 3. Boot Swarm Scroll Engine
        const engine = Portfolio.swarm.createSwarmEngine({
            standbyComets,
            santaSleigh
        });
        engine.start();
    });
})(window);

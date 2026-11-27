/**
 * Hero Interactive Constellation Spotlight Controller
 * Tracks mouse/touch inside #hero and smoothly updates CSS custom properties.
 */
(function (root) {
    'use strict';

    const Portfolio = (root.Portfolio = root.Portfolio || {});
    const { lerp } = Portfolio.math;

    function initHeroSpotlight() {
        const heroEl = document.getElementById('hero');
        const revealLayer = document.getElementById('hero-bg-reveal');
        if (!heroEl || !revealLayer) return;

        let targetSpotX = heroEl.offsetWidth * 0.5;
        let targetSpotY = heroEl.offsetHeight * 0.5;
        let curSpotX = targetSpotX;
        let curSpotY = targetSpotY;
        let isPointerInside = false;

        function updateSpotlightCoords(clientX, clientY) {
            const rect = heroEl.getBoundingClientRect();
            if (clientY >= rect.top - 40 && clientY <= rect.bottom + 40) {
                targetSpotX = clientX - rect.left;
                targetSpotY = clientY - rect.top;
                isPointerInside = true;
                heroEl.style.setProperty('--spot-opacity', '1');
            } else {
                isPointerInside = false;
                heroEl.style.setProperty('--spot-opacity', '0');
            }
        }

        window.addEventListener('mousemove', (e) => {
            updateSpotlightCoords(e.clientX, e.clientY);
        }, { passive: true });

        window.addEventListener('touchmove', (e) => {
            if (e.touches && e.touches.length > 0) {
                updateSpotlightCoords(e.touches[0].clientX, e.touches[0].clientY);
            }
        }, { passive: true });

        document.addEventListener('mouseleave', () => {
            isPointerInside = false;
            heroEl.style.setProperty('--spot-opacity', '0');
        }, { passive: true });

        function animateSpotlight() {
            if (isPointerInside) {
                curSpotX = lerp(curSpotX, targetSpotX, 0.16);
                curSpotY = lerp(curSpotY, targetSpotY, 0.16);
                heroEl.style.setProperty('--spot-x', `${curSpotX.toFixed(1)}px`);
                heroEl.style.setProperty('--spot-y', `${curSpotY.toFixed(1)}px`);
            }
            requestAnimationFrame(animateSpotlight);
        }

        requestAnimationFrame(animateSpotlight);
    }

    Portfolio.effects = Portfolio.effects || {};
    Portfolio.effects.initHeroSpotlight = initHeroSpotlight;
})(window);

/**
 * Showcase Auto-Build Scroll Controller
 * Automatically scrolls the page at constant speed and cancels immediately on user wheel or touch.
 */
(function (root) {
    'use strict';

    const Portfolio = (root.Portfolio = root.Portfolio || {});
    const { ENGINE_CONFIG } = Portfolio.config;

    function createAutoBuildController({ buttonEl, labelEl, isComplete }) {
        let isAutoBuilding = false;
        let autoBuildRaf = null;

        function stop() {
            isAutoBuilding = false;
            if (autoBuildRaf) {
                cancelAnimationFrame(autoBuildRaf);
                autoBuildRaf = null;
            }
            if (labelEl) {
                labelEl.textContent = 'scroll';
            }
        }

        function step() {
            if (!isAutoBuilding || isComplete()) {
                stop();
                return;
            }
            window.scrollBy(0, ENGINE_CONFIG.AUTO_BUILD_STEP_PX);
            if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
                stop();
                return;
            }
            autoBuildRaf = requestAnimationFrame(step);
        }

        function bindEvents() {
            if (buttonEl) {
                buttonEl.addEventListener('click', () => {
                    if (isComplete()) return;
                    if (isAutoBuilding) {
                        stop();
                    } else {
                        isAutoBuilding = true;
                        if (labelEl) labelEl.textContent = 'auto';
                        autoBuildRaf = requestAnimationFrame(step);
                    }
                });
            }

            // Cancel Auto-Build immediately on user wheel or touch
            window.addEventListener('wheel', () => {
                if (isAutoBuilding) stop();
            }, { passive: true });

            window.addEventListener('touchstart', () => {
                if (isAutoBuilding) stop();
            }, { passive: true });
        }

        return Object.freeze({
            bindEvents,
            stop
        });
    }

    Portfolio.swarm = Portfolio.swarm || {};
    Portfolio.swarm.createAutoBuildController = createAutoBuildController;
})(window);

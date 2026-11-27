/**
 * Swarm Scroll Engine Core Orchestrator (Zero XSS, 60fps)
 * Coordinates Standby Orbit, Sticky Hero Lock collapse, Task Evaluation, Agents, and Clean Exit.
 */
(function (root) {
    'use strict';

    const Portfolio = (root.Portfolio = root.Portfolio || {});
    const { lerp, clamp, smoothstep } = Portfolio.math;
    const { AGENT_CONFIGS, ENGINE_CONFIG } = Portfolio.config;
    const { createAgentManager, createTaskRegistry, createAutoBuildController } = Portfolio.swarm;

    function createSwarmEngine({ standbyComets, santaSleigh }) {
        const standbyLogo = document.getElementById('standby-nv-logo');
        const agentLayer = document.getElementById('agent-layer');
        const marqueeLayer = document.getElementById('marquee-layer');
        const toolbar = document.getElementById('faux-toolbar');
        const btnAutoBuild = document.getElementById('btn-autobuild');
        const autoBuildLabel = document.getElementById('autobuild-label');
        const heroStickyWrap = document.getElementById('hero-sticky-wrap');
        const heroEl = document.getElementById('hero');

        let heroLockCollapsed = false;
        let collapsedDeltaH = 0;
        let standbyDismissed = false;
        let smoothedScrollY = window.scrollY || 0;
        let maxScrollY = smoothedScrollY;
        let isSiteComplete = false;

        const agentManager = createAgentManager(agentLayer, AGENT_CONFIGS);
        const taskRegistry = createTaskRegistry(marqueeLayer, AGENT_CONFIGS);
        const autoBuild = createAutoBuildController({
            buttonEl: btnAutoBuild,
            labelEl: autoBuildLabel,
            isComplete: () => isSiteComplete
        });

        function syncHeroStickyHeight() {
            if (!heroLockCollapsed && heroStickyWrap && heroEl) {
                heroStickyWrap.style.height = (heroEl.offsetHeight + ENGINE_CONFIG.HERO_LOCK_BUFFER) + 'px';
            }
            if (standbyComets) {
                standbyComets.resize();
            }
        }

        function updateStandbyLogo(orbitBlend) {
            if (!standbyLogo || standbyDismissed) return;

            if (isSiteComplete || orbitBlend <= 0.005) {
                standbyLogo.style.opacity = '0';
                standbyLogo.style.visibility = 'hidden';
            } else {
                standbyLogo.style.visibility = 'visible';
                standbyLogo.style.opacity = orbitBlend.toFixed(3);
                const logoScale = 0.88 + 0.12 * orbitBlend;
                standbyLogo.style.transform = `translate(-50%, -50%) scale(${logoScale.toFixed(3)})`;
            }
        }

        function maybeCollapseHeroStickyLock(allHeroDone) {
            if (heroLockCollapsed || !heroStickyWrap || !heroEl) return;
            if (window.scrollY < ENGINE_CONFIG.HERO_LOCK_BUFFER || !allHeroDone) return;

            const prevWrapHeight = heroStickyWrap.offsetHeight;
            const currentY = window.scrollY;
            heroLockCollapsed = true;
            standbyDismissed = true;
            if (standbyLogo) {
                standbyLogo.style.display = 'none';
            }

            heroStickyWrap.style.height = 'auto';
            heroEl.classList.remove('sticky', 'top-16');

            const newWrapHeight = heroStickyWrap.offsetHeight;
            const deltaH = Math.max(0, prevWrapHeight - newWrapHeight);
            collapsedDeltaH = deltaH;

            if (deltaH > 0) {
                const htmlEl = document.documentElement;
                htmlEl.classList.remove('scroll-smooth');
                htmlEl.style.scrollBehavior = 'auto';
                window.scrollTo(0, Math.max(0, currentY - deltaH));
                // Force layout reflow so instant scroll jump settles in the same frame
                void htmlEl.offsetHeight;
                htmlEl.style.scrollBehavior = '';
                htmlEl.classList.add('scroll-smooth');
            }
        }

        function triggerCleanExit() {
            isSiteComplete = true;
            autoBuild.stop();
            taskRegistry.completeAll();
            agentManager.fadeOutAll();

            if (marqueeLayer) {
                marqueeLayer.style.opacity = '0';
            }

            setTimeout(() => {
                if (toolbar) {
                    toolbar.style.opacity = '0';
                    toolbar.style.transform = 'translate(-50%, 16px)';
                    toolbar.style.pointerEvents = 'none';
                }
            }, 600);
        }

        function renderLoop(now) {
            const currentVirtualScrollY = window.scrollY + (heroLockCollapsed ? collapsedDeltaH : 0);
            smoothedScrollY = lerp(smoothedScrollY, currentVirtualScrollY, ENGINE_CONFIG.SCROLL_LERP_FACTOR);
            maxScrollY = Math.max(maxScrollY, smoothedScrollY);

            // If user scrolled to the very bottom of the page, ensure all tasks complete
            const totalVirtualScrollHeight = document.documentElement.scrollHeight + (heroLockCollapsed ? collapsedDeltaH : 0);
            const docMaxScroll = Math.max(1, totalVirtualScrollHeight - window.innerHeight);
            const scrollFraction = clamp(maxScrollY / docMaxScroll, 0, 1);
            const forceFinish = scrollFraction >= ENGINE_CONFIG.FORCE_FINISH_SCROLL_FRACTION;

            // Latch standbyDismissed permanently once scroll passes 50px so N_V never flickers back
            if (maxScrollY >= ENGINE_CONFIG.STANDBY_DISMISS_SCROLL && !standbyDismissed) {
                standbyDismissed = true;
                if (standbyLogo) {
                    standbyLogo.style.opacity = '0';
                    standbyLogo.style.visibility = 'hidden';
                    standbyLogo.style.display = 'none';
                }
            }

            // Orbit factor: 1.0 at scrollY=0, smoothly blends to 0.0 over first 50px, permanently 0 once dismissed
            const orbitBlend = standbyDismissed
                ? 0
                : (1 - smoothstep(maxScrollY / ENGINE_CONFIG.STANDBY_DISMISS_SCROLL));

            // Render occasional shooting stars / comets exclusively during Standby Orbit mode
            if (standbyComets) {
                standbyComets.updateAndRender(now, orbitBlend, standbyDismissed || isSiteComplete);
            }

            // Update & render Santa Sleigh 6-frame wave flight inside Hero spotlight layer
            if (santaSleigh) {
                santaSleigh.updateAndRender(now);
            }

            // Fade & scale out central N_V standby logo as soon as scrolling begins
            updateStandbyLogo(orbitBlend);

            // Reset frame assignments & evaluate all portfolio tasks
            agentManager.resetFrameAssignments();
            const vh = window.innerHeight;
            const vw = window.innerWidth;
            const { completedCount, totalCount, allHeroDone } = taskRegistry.updateAll(
                agentManager.agents,
                vh,
                currentVirtualScrollY,
                maxScrollY,
                forceFinish
            );

            // Collapse Sticky Hero Lock buffer seamlessly once Hero tasks are done & user reaches #about
            maybeCollapseHeroStickyLock(allHeroDone);

            // Update Agent Cursor Trajectories (3D Tilted Ring Orbit <-> Active Work / Bottom-Right Idle Dock)
            agentManager.updateTrajectories(now, orbitBlend, vw, vh);

            // Clean Exit at >= 99% completion (Rule 2.6)
            const overallProgress = totalCount > 0 ? completedCount / totalCount : 1;
            if ((overallProgress >= ENGINE_CONFIG.COMPLETE_PROGRESS_THRESHOLD || forceFinish) && !isSiteComplete) {
                triggerCleanExit();
            }

            requestAnimationFrame(renderLoop);
        }

        function start() {
            syncHeroStickyHeight();
            window.addEventListener('resize', syncHeroStickyHeight, { passive: true });
            agentManager.init();
            taskRegistry.registerPortfolioTasks();
            autoBuild.bindEvents();
            requestAnimationFrame(renderLoop);
        }

        return Object.freeze({
            start
        });
    }

    Portfolio.swarm = Portfolio.swarm || {};
    Portfolio.swarm.createSwarmEngine = createSwarmEngine;
})(window);

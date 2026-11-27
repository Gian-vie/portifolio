/**
 * Autonomous Swarm Agent Cursor Manager
 * Handles cursor DOM construction, 3D tilted N_V Standby Orbit, idle dock, and Arrow/I-Beam switching.
 */
(function (root) {
    'use strict';

    const Portfolio = (root.Portfolio = root.Portfolio || {});
    const { lerp, clamp } = Portfolio.math;
    const { createCursorSVGs } = Portfolio.dom;
    const { ENGINE_CONFIG } = Portfolio.config;

    const TILT_ANGLE = -16 * (Math.PI / 180);
    const COS_TILT = Math.cos(TILT_ANGLE);
    const SIN_TILT = Math.sin(TILT_ANGLE);
    const ORBIT_SPEED = 0.00145;

    function createAgentManager(agentLayer, agentConfigs) {
        const agents = [];

        function init() {
            if (!agentLayer) return;
            agentConfigs.forEach((cfg, idx) => {
                const cursorEl = document.createElement('div');
                cursorEl.className = 'swarm-cursor';

                const { arrowSvg, ibeamSvg } = createCursorSVGs(cfg.color);
                const pill = document.createElement('div');
                pill.className = 'swarm-cursor-pill';
                pill.style.backgroundColor = cfg.color;
                pill.textContent = cfg.name;

                cursorEl.appendChild(arrowSvg);
                cursorEl.appendChild(ibeamSvg);
                cursorEl.appendChild(pill);
                agentLayer.appendChild(cursorEl);

                agents.push({
                    id: idx,
                    cfg,
                    el: cursorEl,
                    arrowSvg,
                    ibeamSvg,
                    pill,
                    x: window.innerWidth / 2,
                    y: window.innerHeight / 2,
                    tx: window.innerWidth / 2,
                    ty: window.innerHeight / 2,
                    mode: 'arrow',
                    activeTask: null
                });
            });
        }

        function resetFrameAssignments() {
            for (let i = 0; i < agents.length; i++) {
                agents[i].activeTask = null;
            }
        }

        function updateTrajectories(now, orbitBlend, vw, vh) {
            const isMobile = vw < 768;
            const centerX = vw * 0.5;
            const centerY = vh * 0.46;

            // Calibrated 3D tilted elliptical ring for text-6xl/text-8xl N_V logo
            const rx = isMobile ? Math.min(vw * 0.38, 130) : 175;
            const ry = isMobile ? 22 : 30;

            // Smoothly hide cursor name pills during initial orbit (orbitBlend > 0.5)
            const pillOpacity = clamp((0.65 - orbitBlend) * 2.5, 0, 1);

            // Bottom-Right Mini-Orbit Dock coordinates for idle agents during page build
            const dockCenterX = vw - 90;
            const dockCenterY = vh - 90;

            agents.forEach((ag, i) => {
                const phase = (i / agents.length) * Math.PI * 2;
                const theta = now * ORBIT_SPEED + phase;

                // Unrotated ellipse coordinates (sin(theta) < 0 is the upper/back half behind N_V)
                const ex = Math.cos(theta) * rx;
                const ey = Math.sin(theta) * ry;
                const depth = Math.sin(theta); // -1 (behind N_V) to +1 (in front of N_V)

                // Apply -16 deg 2D rotation for the tilted ring path
                const standbyOrbitX = centerX + (ex * COS_TILT - ey * SIN_TILT) - 6;
                const standbyOrbitY = centerY + (ex * SIN_TILT + ey * COS_TILT) - 6;

                let buildTargetX = ag.tx;
                let buildTargetY = ag.ty;

                if (!ag.activeTask) {
                    const miniRadiusX = 24 + (i % 3) * 6;
                    const miniRadiusY = 18 + (i % 2) * 6;
                    const miniSpeed = 0.0022 + (i % 3) * 0.0004;
                    buildTargetX = dockCenterX + Math.cos(now * miniSpeed + phase) * miniRadiusX;
                    buildTargetY = dockCenterY + Math.sin(now * miniSpeed + phase) * miniRadiusY;
                    ag.mode = 'arrow';
                }

                // Blend smoothly between initial central N_V orbit (orbitBlend = 1) and active/dock state (orbitBlend = 0)
                const finalX = lerp(buildTargetX, standbyOrbitX, orbitBlend);
                const finalY = lerp(buildTargetY, standbyOrbitY, orbitBlend);

                ag.x = lerp(ag.x, finalX, ENGINE_CONFIG.CURSOR_LERP_FACTOR);
                ag.y = lerp(ag.y, finalY, ENGINE_CONFIG.CURSOR_LERP_FACTOR);

                // 3D Depth scale and true z-index interleaving with #standby-nv-logo (z-index: 9995)
                const orbitDepthScale = 0.92 + 0.16 * depth;
                const currentScale = lerp(1.0, orbitDepthScale, orbitBlend);

                if (orbitBlend > 0.05) {
                    ag.el.style.zIndex = depth < 0 ? '9990' : '9999';
                } else {
                    ag.el.style.zIndex = '9999';
                }

                ag.pill.style.opacity = pillOpacity.toFixed(2);
                ag.el.style.transform = `translate3d(${ag.x.toFixed(1)}px, ${ag.y.toFixed(1)}px, 0) scale(${currentScale.toFixed(3)})`;

                if (ag.mode === 'ibeam' && orbitBlend < 0.3) {
                    ag.arrowSvg.style.display = 'none';
                    ag.ibeamSvg.style.display = 'block';
                } else {
                    ag.arrowSvg.style.display = 'block';
                    ag.ibeamSvg.style.display = 'none';
                }
            });
        }

        function fadeOutAll() {
            for (let i = 0; i < agents.length; i++) {
                agents[i].el.style.opacity = '0';
            }
        }

        return Object.freeze({
            agents,
            init,
            resetFrameAssignments,
            updateTrajectories,
            fadeOutAll
        });
    }

    Portfolio.swarm = Portfolio.swarm || {};
    Portfolio.swarm.createAgentManager = createAgentManager;
})(window);

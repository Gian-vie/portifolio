/**
 * Standby Orbit Comets / Shooting Stars Canvas Controller
 * Visible exclusively during initial Standby Orbit mode (scrollY === 0).
 */
(function (root) {
    'use strict';

    const Portfolio = (root.Portfolio = root.Portfolio || {});
    const { COMETS_CONFIG } = Portfolio.config;

    function createStandbyComets(canvasEl) {
        const ctx = canvasEl ? canvasEl.getContext('2d') : null;
        const activeComets = [];
        let nextCometSpawnAt =
            performance.now() +
            COMETS_CONFIG.INITIAL_DELAY_MIN_MS +
            Math.random() * COMETS_CONFIG.INITIAL_DELAY_JITTER_MS;

        function resize() {
            if (!canvasEl) return;
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            canvasEl.width = window.innerWidth * dpr;
            canvasEl.height = window.innerHeight * dpr;
            if (ctx) {
                ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            }
        }

        function spawn(now) {
            const vw = window.innerWidth;
            const vh = window.innerHeight;
            // Angle between 20° and 36° (streaking from top-left/mid-top toward bottom-right, or mirrored)
            const dir = Math.random() < 0.78 ? 1 : -1;
            const deg = 20 + Math.random() * 16;
            const rad = deg * (Math.PI / 180);
            const vx = Math.cos(rad) * dir;
            const vy = Math.sin(rad);

            const startX = dir === 1
                ? (Math.random() * vw * 0.85 - vw * 0.1)
                : (vw * 0.25 + Math.random() * vw * 0.85);
            const startY = Math.random() * vh * 0.45;

            const speed = 880 + Math.random() * 520; // px per second
            const duration = 650 + Math.random() * 480; // ms
            const tailLength = 135 + Math.random() * 115;
            const isRedAccent = Math.random() < 0.26;

            activeComets.push({
                x: startX,
                y: startY,
                vx,
                vy,
                speed,
                tailLength,
                headRadius: 1.6 + Math.random() * 0.7,
                bornAt: now,
                duration,
                colorRgb: isRedAccent ? '239, 68, 68' : '6, 182, 212'
            });
        }

        function updateAndRender(now, orbitBlend, isHidden) {
            if (!canvasEl || !ctx) return;

            if (isHidden || orbitBlend <= 0.01) {
                if (canvasEl.style.display !== 'none') {
                    canvasEl.style.opacity = '0';
                    canvasEl.style.display = 'none';
                    activeComets.length = 0;
                }
                return;
            }

            canvasEl.style.display = 'block';
            canvasEl.style.opacity = orbitBlend.toFixed(3);
            ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

            if (now >= nextCometSpawnAt && activeComets.length === 0) {
                spawn(now);
                nextCometSpawnAt =
                    now +
                    COMETS_CONFIG.NEXT_DELAY_MIN_MS +
                    Math.random() * COMETS_CONFIG.NEXT_DELAY_JITTER_MS;
            }

            for (let i = activeComets.length - 1; i >= 0; i--) {
                const c = activeComets[i];
                const elapsed = now - c.bornAt;
                if (elapsed < 0) continue;

                const progress = elapsed / c.duration;
                if (progress >= 1) {
                    activeComets.splice(i, 1);
                    continue;
                }

                // Smooth fade-in and atmospheric burn-out envelope
                const alpha = Math.sin(progress * Math.PI) * 0.9;
                const dist = (elapsed / 1000) * c.speed;
                const curX = c.x + c.vx * dist;
                const curY = c.y + c.vy * dist;
                const currentTail = c.tailLength * Math.sin(Math.min(1, progress * 1.35) * (Math.PI * 0.5));
                const tailX = curX - c.vx * currentTail;
                const tailY = curY - c.vy * currentTail;

                // Tapered glowing tail
                const grad = ctx.createLinearGradient(curX, curY, tailX, tailY);
                grad.addColorStop(0, `rgba(255, 255, 255, ${(alpha * 0.95).toFixed(3)})`);
                grad.addColorStop(0.22, `rgba(${c.colorRgb}, ${(alpha * 0.65).toFixed(3)})`);
                grad.addColorStop(1, `rgba(${c.colorRgb}, 0)`);

                ctx.save();
                ctx.beginPath();
                ctx.moveTo(curX, curY);
                ctx.lineTo(tailX, tailY);
                ctx.strokeStyle = grad;
                ctx.lineWidth = c.headRadius * 1.15;
                ctx.lineCap = 'round';
                ctx.stroke();

                // Glowing comet head
                const headGlow = ctx.createRadialGradient(curX, curY, 0, curX, curY, c.headRadius * 5.5);
                headGlow.addColorStop(0, `rgba(255, 255, 255, ${alpha.toFixed(3)})`);
                headGlow.addColorStop(0.4, `rgba(${c.colorRgb}, ${(alpha * 0.55).toFixed(3)})`);
                headGlow.addColorStop(1, `rgba(${c.colorRgb}, 0)`);

                ctx.fillStyle = headGlow;
                ctx.beginPath();
                ctx.arc(curX, curY, c.headRadius * 5.5, 0, Math.PI * 2);
                ctx.fill();

                ctx.fillStyle = `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
                ctx.beginPath();
                ctx.arc(curX, curY, c.headRadius, 0, Math.PI * 2);
                ctx.fill();
                ctx.restore();
            }
        }

        return Object.freeze({
            resize,
            updateAndRender
        });
    }

    Portfolio.effects = Portfolio.effects || {};
    Portfolio.effects.createStandbyComets = createStandbyComets;
})(window);

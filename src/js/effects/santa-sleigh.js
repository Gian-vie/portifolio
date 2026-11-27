/**
 * Santa Sleigh 6-Frame Easter Egg Flight Controller
 * Runs inside the Hero spotlight reveal layer at 10 FPS frame switching with sinusoidal trajectory.
 */
(function (root) {
    'use strict';

    const Portfolio = (root.Portfolio = root.Portfolio || {});
    const { SLEIGH_CONFIG } = Portfolio.config;

    function createSantaSleigh(heroEl, actorEl) {
        const frames = actorEl ? Array.from(actorEl.querySelectorAll('.sleigh-svg-frame')) : [];

        const flight = {
            active: false,
            startTime: 0,
            nextSpawnAt:
                performance.now() +
                SLEIGH_CONFIG.MIN_INTERVAL_MS +
                Math.random() * (SLEIGH_CONFIG.MAX_INTERVAL_MS - SLEIGH_CONFIG.MIN_INTERVAL_MS),
            startX: -75,
            endX: 1995,
            baseY: 220,
            waveAmp: 34,
            waveCycles: 2.5,
            phaseOffset: 0,
            lastFrameIdx: 0
        };

        function spawn(now) {
            if (!heroEl || !actorEl || frames.length === 0) return;
            const heroW = heroEl.offsetWidth || window.innerWidth;
            const heroH = heroEl.offsetHeight || window.innerHeight;

            flight.active = true;
            flight.startTime = now;
            flight.startX = -SLEIGH_CONFIG.WIDTH - 15;
            flight.endX = heroW + SLEIGH_CONFIG.WIDTH + 15;
            flight.baseY = heroH * (0.16 + Math.random() * 0.56);
            flight.waveAmp = 24 + Math.random() * 20;
            flight.waveCycles = 2.0 + Math.random() * 1.2;
            flight.phaseOffset = Math.random() * Math.PI * 2;
            flight.lastFrameIdx = -1;
            actorEl.style.opacity = '1';
        }

        function updateAndRender(now) {
            if (!actorEl || frames.length === 0) return;

            if (!flight.active) {
                if (now >= flight.nextSpawnAt) {
                    spawn(now);
                }
                return;
            }

            const elapsed = now - flight.startTime;
            const progress = elapsed / SLEIGH_CONFIG.DURATION_MS;

            if (progress >= 1) {
                flight.active = false;
                actorEl.style.opacity = '0';
                flight.nextSpawnAt =
                    now +
                    SLEIGH_CONFIG.MIN_INTERVAL_MS +
                    Math.random() * (SLEIGH_CONFIG.MAX_INTERVAL_MS - SLEIGH_CONFIG.MIN_INTERVAL_MS);
                return;
            }

            // 1. 10 FPS discrete frame switching (100ms per frame)
            const frameIdx = Math.floor(elapsed / SLEIGH_CONFIG.FRAME_INTERVAL_MS) % frames.length;
            if (frameIdx !== flight.lastFrameIdx) {
                for (let i = 0; i < frames.length; i++) {
                    frames[i].classList.toggle('is-active', i === frameIdx);
                }
                flight.lastFrameIdx = frameIdx;
            }

            // 2. Left-to-Right sinusoidal wave trajectory
            const totalDistX = flight.endX - flight.startX;
            const curX = flight.startX + totalDistX * progress;
            const omega = flight.waveCycles * Math.PI * 2;
            const waveAngle = omega * progress + flight.phaseOffset;
            const curY = flight.baseY + Math.sin(waveAngle) * flight.waveAmp;

            // 3. Dynamic pitch rotation according to ascents and descents (dy/dx derivative)
            const dx = totalDistX;
            const dy = Math.cos(waveAngle) * flight.waveAmp * omega;
            const pitchDeg = Math.atan2(dy, dx) * (180 / Math.PI);

            actorEl.style.transform = `translate3d(${curX.toFixed(1)}px, ${curY.toFixed(1)}px, 0) rotate(${pitchDeg.toFixed(2)}deg)`;
        }

        return Object.freeze({
            updateAndRender
        });
    }

    Portfolio.effects = Portfolio.effects || {};
    Portfolio.effects.createSantaSleigh = createSantaSleigh;
})(window);

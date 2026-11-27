/**
 * Immutable Configuration Constants for the Swarm Engine & Effects
 * Enforces Rule 4.3 (Object.freeze) for runtime integrity.
 */
(function (root) {
    'use strict';

    const Portfolio = (root.Portfolio = root.Portfolio || {});

    const AGENT_CONFIGS = Object.freeze([
        Object.freeze({ name: '0xGIAN_CORE',   color: '#ef4444', bg: 'rgba(239, 68, 68, 0.10)' }),
        Object.freeze({ name: 'APPSEC_BOT',    color: '#06b6d4', bg: 'rgba(6, 182, 212, 0.10)' }),
        Object.freeze({ name: 'RED_TEAM_01',   color: '#f59e0b', bg: 'rgba(245, 158, 11, 0.10)' }),
        Object.freeze({ name: 'LARAVEL_AST',   color: '#8b5cf6', bg: 'rgba(139, 92, 246, 0.10)' }),
        Object.freeze({ name: 'VUE_COMPILER',  color: '#10b981', bg: 'rgba(16, 185, 129, 0.10)' }),
        Object.freeze({ name: 'RECON_DAEMON',  color: '#3b82f6', bg: 'rgba(59, 130, 246, 0.10)' }),
        Object.freeze({ name: 'GHIDRA_DECOMP', color: '#ec4899', bg: 'rgba(236, 72, 153, 0.10)' }),
        Object.freeze({ name: 'CLOUD_GUARD',   color: '#f97316', bg: 'rgba(249, 115, 22, 0.10)' })
    ]);

    const ENGINE_CONFIG = Object.freeze({
        HERO_LOCK_BUFFER: 480,
        STANDBY_DISMISS_SCROLL: 50,
        SCROLL_LERP_FACTOR: 0.18,
        CURSOR_LERP_FACTOR: 0.24,
        AUTO_BUILD_STEP_PX: 18,
        COMPLETE_PROGRESS_THRESHOLD: 0.99,
        FORCE_FINISH_SCROLL_FRACTION: 0.985,
        BELOW_FOLD_START_VH: 0.88,
        BELOW_FOLD_END_VH: 0.42
    });

    const SLEIGH_CONFIG = Object.freeze({
        WIDTH: 60,
        DURATION_MS: 6000,
        FRAME_INTERVAL_MS: 100, // 10 FPS
        MIN_INTERVAL_MS: 15000,
        MAX_INTERVAL_MS: 20000
    });

    const COMETS_CONFIG = Object.freeze({
        INITIAL_DELAY_MIN_MS: 4500,
        INITIAL_DELAY_JITTER_MS: 4000,
        NEXT_DELAY_MIN_MS: 9000,
        NEXT_DELAY_JITTER_MS: 9000
    });

    Portfolio.config = Object.freeze({
        AGENT_CONFIGS,
        ENGINE_CONFIG,
        SLEIGH_CONFIG,
        COMETS_CONFIG
    });
})(window);

/**
 * Portfolio Swarm Task Registry & Progress Evaluator
 * Registers DOM targets (P1->P2 Rects & Typewriter Text) and updates reveals per frame.
 */
(function (root) {
    'use strict';

    const Portfolio = (root.Portfolio = root.Portfolio || {});
    const { clamp, smoothstep } = Portfolio.math;
    const { wrapTextNodes } = Portfolio.dom;
    const { ENGINE_CONFIG } = Portfolio.config;
    const { createMarqueeBox } = Portfolio.swarm;

    function createTaskRegistry(marqueeLayer, agentConfigs) {
        const tasks = [];
        let agentCounter = 0;

        function addRectTask(el, labelStr, heroSlot) {
            if (!el || !marqueeLayer) return;
            el.classList.add('rect-build-target');
            const cfg = agentConfigs[agentCounter % agentConfigs.length];
            const marquee = createMarqueeBox(marqueeLayer, cfg, labelStr);
            tasks.push({
                type: 'rect',
                el,
                agentId: agentCounter % agentConfigs.length,
                heroSlot,
                marquee,
                labelBase: labelStr,
                completed: false
            });
            agentCounter++;
        }

        function addTextTask(el, heroSlot) {
            if (!el) return;
            const chars = wrapTextNodes(el);
            if (chars.length === 0) return;
            tasks.push({
                type: 'text',
                el,
                chars,
                agentId: agentCounter % agentConfigs.length,
                heroSlot,
                completed: false
            });
            agentCounter++;
        }

        function registerPortfolioTasks() {
            // --- 01. HERO SECTION (Sticky Lock: 35px to 470px scroll) ---
            addRectTask(document.getElementById('hero-badge'), 'div#hero-badge', Object.freeze({ start: 35, end: 150 }));
            addTextTask(document.querySelector('#hero h2'), Object.freeze({ start: 70, end: 230 }));
            addTextTask(document.querySelector('#hero h3'), Object.freeze({ start: 140, end: 380 }));
            addRectTask(document.getElementById('hero-cta'), 'a#hero-cta.btn', Object.freeze({ start: 260, end: 430 }));
            addRectTask(document.getElementById('hero-avatar-box'), 'div#hero-avatar.hud', Object.freeze({ start: 90, end: 470 }));

            // --- 02. ABOUT SECTION ---
            document.querySelectorAll('#about h2, #about .lg\\:col-span-4 p').forEach((el) => addTextTask(el, null));
            addRectTask(document.querySelector('#about .hud-box'), 'div.hud-box.profile', null);
            document.querySelectorAll('#about .hud-box p').forEach((el) => addTextTask(el, null));

            // --- 03. PROJECTS SECTION ---
            addTextTask(document.querySelector('#projects h2'), null);
            document.querySelectorAll('#projects .hud-box').forEach((el, idx) => {
                addRectTask(el, 'div.hud-box.repo-0' + (idx + 1), null);
            });

            // --- 04. EXPERIENCE SECTION ---
            addTextTask(document.querySelector('#experience h2'), null);
            document.querySelectorAll('#experience .exp-card').forEach((el, idx) => {
                addRectTask(el, 'div.exp-node-0' + (idx + 1), null);
            });

            // --- 05. EDUCATION SECTION ---
            addTextTask(document.querySelector('#education h2'), null);
            addRectTask(document.querySelector('#education .edu-card'), 'div.edu-record.ifrs', null);

            // --- 06. CERTIFICATIONS SECTION ---
            addTextTask(document.querySelector('#certifications h2'), null);
            document.querySelectorAll('#certifications .hud-box').forEach((el, idx) => {
                addRectTask(el, 'div.cert-hash-0' + (idx + 1), null);
            });

            // --- 07. FOOTER TERMINAL ---
            addRectTask(document.querySelector('footer'), 'footer.sec-terminal', null);
        }

        function computeTaskProgress(task, rect, vh, currentVirtualScrollY, maxScrollY) {
            if (task.completed) return 1;

            // Sticky Hero tasks are driven by maxScrollY within the lock window
            if (task.heroSlot) {
                return clamp((maxScrollY - task.heroSlot.start) / (task.heroSlot.end - task.heroSlot.start), 0, 1);
            }

            // Scrollytelling below-the-fold tasks:
            // Convert current element viewport top back to what its top was at maxScrollY
            const scrollDelta = maxScrollY - currentVirtualScrollY;
            const effectiveTop = rect.top - scrollDelta;

            const startLine = vh * ENGINE_CONFIG.BELOW_FOLD_START_VH;
            const endLine = vh * ENGINE_CONFIG.BELOW_FOLD_END_VH;
            return clamp((startLine - effectiveTop) / (startLine - endLine), 0, 1);
        }

        function markTaskCompleted(task) {
            task.completed = true;
            if (task.type === 'rect') {
                task.el.classList.add('built-complete');
                task.el.style.opacity = '1';
                task.el.style.clipPath = 'none';
                task.marquee.box.style.opacity = '0';
            } else if (task.type === 'text') {
                for (let i = 0; i < task.chars.length; i++) {
                    task.chars[i].classList.add('typed');
                    task.chars[i].classList.remove('just-typed');
                }
            }
        }

        function updateAll(agents, vh, currentVirtualScrollY, maxScrollY, forceFinish) {
            let completedCount = 0;
            let allHeroDone = true;

            for (let t = 0; t < tasks.length; t++) {
                const task = tasks[t];
                const rect = task.el.getBoundingClientRect();

                // Hidden desktop elements on mobile (e.g. lg:flex profile avatar when on phone)
                if (rect.width === 0 && rect.height === 0) {
                    task.completed = true;
                    completedCount++;
                    continue;
                }

                let localT = forceFinish
                    ? 1
                    : computeTaskProgress(task, rect, vh, currentVirtualScrollY, maxScrollY);

                if (localT >= 0.995 && !task.completed) {
                    markTaskCompleted(task);
                    localT = 1;
                }

                if (task.completed) {
                    completedCount++;
                    if (task.type === 'rect' && document.body.classList.contains('show-wireframes')) {
                        task.marquee.box.style.transform = `translate3d(${rect.left}px, ${rect.top}px, 0)`;
                        task.marquee.box.style.width = `${rect.width}px`;
                        task.marquee.box.style.height = `${rect.height}px`;
                    }
                    continue;
                }

                if (task.heroSlot) {
                    allHeroDone = false;
                }

                // Active build state (0 < localT < 1)
                if (localT > 0.005) {
                    const agent = agents[task.agentId];

                    if (task.type === 'rect') {
                        const dragT = smoothstep((localT - 0.06) / 0.94);
                        const curW = rect.width * dragT;
                        const curH = rect.height * dragT;
                        const rightInset = ((1 - dragT) * 100).toFixed(2);
                        const bottomInset = ((1 - dragT) * 100).toFixed(2);

                        task.el.style.opacity = '1';
                        task.el.style.clipPath = `inset(0% ${rightInset}% ${bottomInset}% 0% round 8px)`;

                        // Update Marquee Selection Box P1 -> P2
                        task.marquee.box.style.opacity = '1';
                        task.marquee.box.style.transform = `translate3d(${rect.left}px, ${rect.top}px, 0)`;
                        task.marquee.box.style.width = `${Math.max(4, curW)}px`;
                        task.marquee.box.style.height = `${Math.max(4, curH)}px`;
                        task.marquee.label.textContent = `${task.labelBase} • P1(${Math.round(rect.left)},${Math.round(rect.top)})`;
                        task.marquee.dims.textContent = `${Math.round(curW)} × ${Math.round(curH)} px`;

                        agent.activeTask = task;
                        agent.mode = 'arrow';
                        agent.tx = rect.left + curW;
                        agent.ty = rect.top + curH;
                    } else if (task.type === 'text') {
                        const totalChars = task.chars.length;
                        const targetIdx = Math.floor(localT * totalChars);
                        let activeCharEl = null;

                        for (let i = 0; i < totalChars; i++) {
                            const chEl = task.chars[i];
                            if (i <= targetIdx) {
                                chEl.classList.add('typed');
                                if (i === targetIdx) {
                                    chEl.classList.add('just-typed');
                                    activeCharEl = chEl;
                                } else {
                                    chEl.classList.remove('just-typed');
                                }
                            }
                        }

                        if (activeCharEl) {
                            const cRect = activeCharEl.getBoundingClientRect();
                            agent.activeTask = task;
                            agent.mode = 'ibeam';
                            agent.tx = cRect.right + 2;
                            agent.ty = cRect.top + cRect.height * 0.5;
                        }
                    }
                }
            }

            return {
                completedCount,
                totalCount: tasks.length,
                allHeroDone
            };
        }

        function completeAll() {
            for (let i = 0; i < tasks.length; i++) {
                markTaskCompleted(tasks[i]);
            }
        }

        return Object.freeze({
            registerPortfolioTasks,
            updateAll,
            completeAll
        });
    }

    Portfolio.swarm = Portfolio.swarm || {};
    Portfolio.swarm.createTaskRegistry = createTaskRegistry;
})(window);

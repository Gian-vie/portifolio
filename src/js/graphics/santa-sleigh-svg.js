/**
 * Santa Sleigh & 3 Reindeer 6-Frame SVG Sprite Builder
 * Safely builds shared SVG <defs> and 6 animated frames via createElementNS (zero innerHTML).
 */
(function (root) {
    'use strict';

    const Portfolio = (root.Portfolio = root.Portfolio || {});
    const { createSvgEl } = Portfolio.dom;

    const ANTLERS_PATH = 'M 29,-39 C 18,-53 -2,-60 -19,-72 C -23,-75 -26,-81 -25,-86 M 9,-59 C 7,-67 6,-74 8,-80 M -6,-65 C -9,-73 -11,-79 -10,-85 M 26,-38 C 12,-43 -8,-40 -26,-47 C -32,-50 -37,-55 -39,-60 M 6,-41 C 2,-48 0,-54 1,-59 M -11,-43 C -16,-50 -19,-56 -19,-61 M 31,-39 C 34,-46 37,-51 40,-54 M 27,-39 C 28,-45 29,-49 31,-52';
    const BODY_PATH = 'M -30,-3 C -15,-3 2,-1 12,-6 C 20,-12 22,-27 24,-37 L 16,-35 C 18,-38 21,-40 25,-39 C 27,-42 32,-42 36,-40 C 41,-39 48,-37 50,-35 C 51,-33 48,-31 44,-30 C 40,-29 36,-29 34,-27 C 36,-17 42,-3 40,8 C 38,16 30,20 20,20 C 4,20 -10,16 -22,19 C -28,16 -33,10 -32,2 C -36,-2 -38,-9 -34,-14 C -32,-11 -31,-7 -30,-3 Z';

    const REINDEER_POSES = Object.freeze([
        // Pose 1: Apice da Extensao
        Object.freeze({
            id: 'sh-pose-1',
            legs: Object.freeze([
                'M -26,9 C -39,12 -56,15 -69,17 C -75,18 -81,17 -82,14 C -80,11 -74,13 -68,11 C -55,8 -41,5 -31,3 Z',
                'M -16,12 C -29,17 -44,22 -57,25 C -63,26 -70,25 -70,22 C -68,19 -62,20 -55,17 C -43,13 -32,8 -24,6 Z',
                'M 26,15 C 37,8 49,2 56,4 C 60,6 59,16 54,24 C 51,28 47,30 46,27 C 46,24 49,21 51,17 C 53,12 53,9 50,9 C 44,9 34,15 23,18 Z',
                'M 32,13 C 44,4 58,-2 65,1 C 69,3 67,15 62,24 C 59,28 54,30 53,27 C 53,24 57,21 59,16 C 61,10 61,6 58,6 C 52,6 40,13 30,17 Z'
            ])
        }),
        // Pose 2: Voo Amplo
        Object.freeze({
            id: 'sh-pose-2',
            legs: Object.freeze([
                'M -26,10 C -36,16 -50,22 -61,26 C -66,28 -72,28 -73,25 C -71,22 -66,23 -61,20 C -50,15 -39,9 -31,4 Z',
                'M -16,13 C -26,21 -38,29 -49,34 C -54,36 -61,35 -61,32 C -59,29 -54,30 -48,26 C -39,20 -30,13 -24,7 Z',
                'M 25,16 C 33,11 41,6 44,8 C 46,10 44,22 39,31 C 36,35 32,38 31,35 C 31,32 34,29 36,25 C 38,19 40,14 38,13 C 35,13 28,18 22,19 Z',
                'M 31,14 C 40,7 50,2 53,5 C 55,8 53,22 47,32 C 44,37 39,39 38,36 C 38,33 42,30 44,25 C 47,18 49,12 47,10 C 44,10 36,16 29,18 Z'
            ])
        }),
        // Pose 3: Mergulho
        Object.freeze({
            id: 'sh-pose-3',
            legs: Object.freeze([
                'M -25,12 C -31,21 -38,31 -44,39 C -47,43 -53,44 -54,41 C -53,38 -48,37 -45,32 C -39,24 -33,15 -29,6 Z',
                'M -16,14 C -21,23 -26,33 -31,41 C -34,45 -40,46 -41,43 C -40,40 -35,39 -32,34 C -27,26 -23,17 -21,8 Z',
                'M 23,17 C 26,24 27,32 23,41 C 21,45 16,47 15,44 C 15,41 18,39 20,34 C 22,28 21,22 18,18 Z',
                'M 30,15 C 34,23 36,32 32,42 C 30,46 25,48 24,45 C 24,42 27,39 29,34 C 31,27 30,20 26,17 Z'
            ])
        }),
        // Pose 4: Suspensao Recolhida
        Object.freeze({
            id: 'sh-pose-4',
            legs: Object.freeze([
                'M -24,12 C -20,22 -14,31 -8,38 C -5,41 -9,45 -12,43 C -16,39 -22,30 -27,20 C -29,15 -29,10 -24,12 Z',
                'M -15,14 C -10,24 -4,32 2,39 C 5,42 1,46 -2,44 C -7,40 -13,31 -18,21 C -20,16 -19,12 -15,14 Z',
                'M 24,16 C 20,24 12,31 2,33 C -3,34 -6,30 -2,28 C 5,26 12,21 16,15 Z',
                'M 31,15 C 26,25 17,33 6,36 C 1,37 -2,33 2,31 C 10,28 18,22 23,15 Z'
            ])
        }),
        // Pose 5: Impulso Traseiro
        Object.freeze({
            id: 'sh-pose-5',
            legs: Object.freeze([
                'M -26,12 C -32,22 -40,33 -47,42 C -50,46 -56,47 -57,44 C -56,41 -51,40 -48,35 C -41,26 -35,16 -30,6 Z',
                'M -16,14 C -22,25 -29,36 -35,45 C -38,49 -44,50 -45,47 C -44,44 -39,43 -36,38 C -30,29 -25,19 -22,9 Z',
                'M 24,16 C 32,14 40,14 42,18 C 44,22 36,32 28,36 C 24,38 20,37 21,34 C 22,31 27,30 31,26 C 35,22 36,19 33,18 C 29,18 24,19 20,19 Z',
                'M 30,14 C 40,11 49,11 51,15 C 53,20 45,31 36,36 C 32,38 27,37 28,34 C 29,31 35,29 39,25 C 43,20 45,17 42,16 C 38,16 32,18 27,18 Z'
            ])
        }),
        // Pose 6: Pre-Extensao Ascendente
        Object.freeze({
            id: 'sh-pose-6',
            legs: Object.freeze([
                'M -26,11 C -35,18 -47,26 -57,32 C -62,35 -68,35 -69,32 C -67,29 -62,29 -57,25 C -47,19 -37,12 -30,5 Z',
                'M -16,13 C -25,22 -35,31 -45,38 C -50,41 -56,40 -57,37 C -55,34 -50,34 -44,29 C -36,22 -28,15 -23,8 Z',
                'M 25,16 C 35,10 45,5 49,7 C 52,9 49,21 43,29 C 40,33 36,35 35,32 C 35,29 38,26 41,22 C 43,17 44,13 42,12 C 38,12 30,17 22,19 Z',
                'M 31,14 C 42,6 54,1 58,4 C 61,7 58,20 51,29 C 48,33 43,35 42,32 C 42,29 46,26 49,21 C 52,15 53,10 51,9 C 47,9 37,15 29,18 Z'
            ])
        })
    ]);

    const FRAMES_DATA = Object.freeze([
        Object.freeze({
            active: true,
            reinsTop: 'M 121,144 C 128,155 134,169 141,175 C 204,189 284,178 361,145 C 424,119 464,132 522,113 C 580,95 622,134 682,122',
            reinsBot: 'M 138,181 C 204,196 284,186 359,151',
            uses: Object.freeze([
                ['#sh-sleigh-base', 'translate(80, 199) rotate(-4) translate(-140, -195)'],
                ['#sh-pose-1', 'translate(335, 160) rotate(-21)'],
                ['#sh-pose-5', 'translate(495, 128) rotate(-12)'],
                ['#sh-pose-3', 'translate(655, 124) rotate(5)']
            ])
        }),
        Object.freeze({
            active: false,
            reinsTop: 'M 122,148 C 129,158 135,172 142,177 C 205,192 285,186 362,154 C 425,126 465,112 522,102 C 580,92 622,146 682,130',
            reinsBot: 'M 140,183 C 205,199 285,194 360,160',
            uses: Object.freeze([
                ['#sh-sleigh-base', 'translate(80, 200) rotate(-3) translate(-140, -195)'],
                ['#sh-pose-2', 'translate(335, 168) rotate(-18)'],
                ['#sh-pose-6', 'translate(495, 116) rotate(-10)'],
                ['#sh-pose-4', 'translate(655, 132) rotate(7)']
            ])
        }),
        Object.freeze({
            active: false,
            reinsTop: 'M 122,154 C 129,164 135,177 141,182 C 206,202 288,197 362,164 C 425,132 465,112 522,98 C 580,86 622,135 682,121',
            reinsBot: 'M 139,188 C 206,209 288,204 360,170',
            uses: Object.freeze([
                ['#sh-sleigh-base', 'translate(80, 203) rotate(-1) translate(-140, -195)'],
                ['#sh-pose-3', 'translate(335, 176) rotate(-13)'],
                ['#sh-pose-1', 'translate(495, 110) rotate(-6)'],
                ['#sh-pose-5', 'translate(655, 126) rotate(0)']
            ])
        }),
        Object.freeze({
            active: false,
            reinsTop: 'M 122,161 C 129,170 135,181 141,186 C 208,211 290,206 362,171 C 425,136 465,126 522,108 C 580,92 622,118 682,107',
            reinsBot: 'M 139,192 C 208,218 290,213 360,177',
            uses: Object.freeze([
                ['#sh-sleigh-base', 'translate(80, 205) rotate(1) translate(-140, -195)'],
                ['#sh-pose-4', 'translate(335, 182) rotate(-10)'],
                ['#sh-pose-2', 'translate(495, 118) rotate(-4)'],
                ['#sh-pose-6', 'translate(655, 114) rotate(-3)']
            ])
        }),
        Object.freeze({
            active: false,
            reinsTop: 'M 123,152 C 130,162 135,176 141,181 C 206,196 286,191 362,161 C 425,134 465,142 522,121 C 580,100 622,114 682,102',
            reinsBot: 'M 139,187 C 206,203 286,198 360,167',
            uses: Object.freeze([
                ['#sh-sleigh-base', 'translate(80, 202) rotate(-1) translate(-140, -195)'],
                ['#sh-pose-5', 'translate(335, 174) rotate(-16)'],
                ['#sh-pose-3', 'translate(495, 128) rotate(-2)'],
                ['#sh-pose-1', 'translate(655, 108) rotate(-1)']
            ])
        }),
        Object.freeze({
            active: false,
            reinsTop: 'M 121,146 C 128,156 135,171 142,176 C 205,189 285,180 361,150 C 424,124 464,152 522,126 C 580,100 622,124 682,111',
            reinsBot: 'M 140,182 C 205,196 285,187 359,156',
            uses: Object.freeze([
                ['#sh-sleigh-base', 'translate(80, 199) rotate(-3) translate(-140, -195)'],
                ['#sh-pose-6', 'translate(335, 164) rotate(-20)'],
                ['#sh-pose-4', 'translate(495, 135) rotate(-6)'],
                ['#sh-pose-2', 'translate(655, 116) rotate(2)']
            ])
        })
    ]);

    function buildSleighBaseGroup() {
        const g = createSvgEl('g', { id: 'sh-sleigh-base', fill: '#0d0d0d' });

        g.appendChild(createSvgEl('path', { d: 'M 75,235 L 185,235 C 215,235 230,215 225,198 C 222,188 210,188 208,196 C 206,202 214,205 216,200 C 219,212 206,227 185,227 L 75,227 Z' }));
        g.appendChild(createSvgEl('path', { d: 'M 105,212 L 98,231 M 140,212 L 138,231 M 175,212 L 182,231', stroke: '#0d0d0d', 'stroke-width': '5', 'stroke-linecap': 'round' }));
        g.appendChild(createSvgEl('path', { d: 'M 58,172 C 66,154 84,162 88,186 C 112,192 155,192 178,180 C 184,170 196,166 203,174 C 207,179 201,188 195,185 C 195,206 180,218 155,218 L 105,218 C 80,218 70,202 69,180 C 67,170 61,168 58,172 Z' }));
        g.appendChild(createSvgEl('circle', { cx: 200, cy: 179, r: 3.5 }));
        g.appendChild(createSvgEl('path', { d: 'M 84,208 C 80,174 92,154 106,154 C 122,154 136,174 138,208 Z' }));
        g.appendChild(createSvgEl('path', { d: 'M 106,155 L 97,141 M 106,155 L 116,142 M 106,155 C 93,147 93,161 106,157 C 119,161 119,147 106,155', stroke: '#0d0d0d', 'stroke-width': '2.6', fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
        g.appendChild(createSvgEl('path', { d: 'M 122,210 C 122,172 134,148 152,148 C 168,148 178,168 178,210 Z' }));
        g.appendChild(createSvgEl('circle', { cx: 152, cy: 138, r: 11.5 }));
        g.appendChild(createSvgEl('path', { d: 'M 160,134 C 166,134 167,140 161,141 Z' }));
        g.appendChild(createSvgEl('path', { d: 'M 155,140 C 170,144 174,160 162,168 C 150,170 144,158 148,144 Z' }));
        g.appendChild(createSvgEl('path', { d: 'M 141,139 C 141,127 154,124 162,131 C 150,118 132,120 114,128 C 128,132 136,135 141,139 Z' }));
        g.appendChild(createSvgEl('circle', { cx: 111, cy: 128, r: 4 }));
        g.appendChild(createSvgEl('path', { d: 'M 156,158 L 183,145', stroke: '#0d0d0d', 'stroke-width': '8.5', 'stroke-linecap': 'round' }));
        g.appendChild(createSvgEl('path', { d: 'M 69,176 C 62,156 48,156 46,176', stroke: '#0d0d0d', 'stroke-width': '5', fill: 'none', 'stroke-linecap': 'round' }));

        const lantern = createSvgEl('g', { transform: 'translate(46, 176) rotate(2)' });
        lantern.appendChild(createSvgEl('line', { x1: 0, y1: 0, x2: 0, y2: 8, stroke: '#0d0d0d', 'stroke-width': '2' }));
        lantern.appendChild(createSvgEl('polygon', { points: '-6,8 6,8 8,13 -8,13' }));
        lantern.appendChild(createSvgEl('polygon', { points: '-6,13 6,13 4,24 -4,24', fill: 'none', stroke: '#0d0d0d', 'stroke-width': '2' }));
        lantern.appendChild(createSvgEl('line', { x1: 0, y1: 13, x2: 0, y2: 24, stroke: '#0d0d0d', 'stroke-width': '1.5' }));
        lantern.appendChild(createSvgEl('polygon', { points: '-5,24 5,24 6,27 -6,27' }));
        g.appendChild(lantern);

        return g;
    }

    function buildReindeerPoseGroup(pose) {
        const g = createSvgEl('g', { id: pose.id, fill: '#0d0d0d' });
        g.appendChild(createSvgEl('path', {
            d: ANTLERS_PATH,
            stroke: '#0d0d0d',
            'stroke-width': '2.1',
            fill: 'none',
            'stroke-linecap': 'round',
            'stroke-linejoin': 'round'
        }));
        g.appendChild(createSvgEl('path', { d: BODY_PATH }));

        for (let i = 0; i < pose.legs.length; i++) {
            g.appendChild(createSvgEl('path', { d: pose.legs[i] }));
        }
        return g;
    }

    function mountSantaSleighSprites() {
        const actor = document.getElementById('santa-sleigh-actor');
        if (!actor || actor.querySelector('.sleigh-svg-frame')) return;

        const frag = document.createDocumentFragment();

        // Shared SVG <defs> container
        const defsSvg = createSvgEl('svg', {
            width: 0,
            height: 0,
            class: 'absolute pointer-events-none',
            'aria-hidden': 'true'
        });
        const defs = createSvgEl('defs');
        defs.appendChild(buildSleighBaseGroup());
        for (let i = 0; i < REINDEER_POSES.length; i++) {
            defs.appendChild(buildReindeerPoseGroup(REINDEER_POSES[i]));
        }
        defsSvg.appendChild(defs);
        frag.appendChild(defsSvg);

        // 6 Discrete Animation Frames
        for (let i = 0; i < FRAMES_DATA.length; i++) {
            const frame = FRAMES_DATA[i];
            const frameSvg = createSvgEl('svg', {
                class: frame.active ? 'sleigh-svg-frame is-active' : 'sleigh-svg-frame',
                viewBox: '0 0 800 320'
            });

            frameSvg.appendChild(createSvgEl('path', {
                d: frame.reinsTop,
                fill: 'none',
                stroke: '#0d0d0d',
                'stroke-width': '2',
                'stroke-linecap': 'round'
            }));
            frameSvg.appendChild(createSvgEl('path', {
                d: frame.reinsBot,
                fill: 'none',
                stroke: '#0d0d0d',
                'stroke-width': '1.8',
                'stroke-linecap': 'round'
            }));

            for (let j = 0; j < frame.uses.length; j++) {
                const [href, transform] = frame.uses[j];
                frameSvg.appendChild(createSvgEl('use', { href, transform }));
            }

            frag.appendChild(frameSvg);
        }

        actor.appendChild(frag);
    }

    Portfolio.graphics = Portfolio.graphics || {};
    Portfolio.graphics.mountSantaSleighSprites = mountSantaSleighSprites;
})(window);

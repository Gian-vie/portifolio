/**
 * Astronomical Constellation Star Charts (J2000.0 Real Sky)
 * Safely constructs the #hero-bg-base and #hero-bg-reveal SVGs via createElementNS (zero innerHTML).
 */
(function (root) {
    'use strict';

    const Portfolio = (root.Portfolio = root.Portfolio || {});
    const { createSvgEl } = Portfolio.dom;

    const MONO_FONT = 'JetBrains Mono, monospace';

    function appendNodes(parent, nodes) {
        for (let i = 0; i < nodes.length; i++) {
            const spec = nodes[i];
            const el = createSvgEl(spec.tag, spec.attrs, spec.text);
            if (spec.children) {
                appendNodes(el, spec.children);
            }
            parent.appendChild(el);
        }
    }

    function buildBaseStarChart() {
        const svg = createSvgEl('svg', {
            class: 'w-full h-full object-cover',
            viewBox: '0 0 1920 1080',
            preserveAspectRatio: 'xMidYMid slice'
        });

        appendNodes(svg, [
            { tag: 'path', attrs: { d: 'M 0,620 Q 960,410 1920,560', fill: 'none', stroke: '#06b6d4', 'stroke-width': '0.7', 'stroke-dasharray': '4 8', 'stroke-opacity': '0.4' } },
            { tag: 'path', attrs: { d: 'M 0,480 L 1920,480', fill: 'none', stroke: '#ffffff', 'stroke-width': '0.5', 'stroke-dasharray': '2 10', 'stroke-opacity': '0.25' } },
            {
                tag: 'g',
                attrs: { fill: '#ffffff', 'fill-opacity': '0.45' },
                children: [
                    { tag: 'circle', attrs: { cx: 240, cy: 180, r: 1.2 } },
                    { tag: 'circle', attrs: { cx: 790, cy: 495, r: 1.5 } },
                    { tag: 'circle', attrs: { cx: 885, cy: 615, r: 1.5 } },
                    { tag: 'circle', attrs: { cx: 1010, cy: 705, r: 2 } },
                    { tag: 'circle', attrs: { cx: 1430, cy: 740, r: 1.4 } },
                    { tag: 'circle', attrs: { cx: 1555, cy: 240, r: 1.5 } },
                    { tag: 'circle', attrs: { cx: 1220, cy: 220, r: 1.3 } },
                    { tag: 'circle', attrs: { cx: 620, cy: 390, r: 1.4 } },
                    { tag: 'circle', attrs: { cx: 480, cy: 820, r: 1.1 } }
                ]
            }
        ]);

        return svg;
    }

    function buildRevealConstellationChart() {
        const svg = createSvgEl('svg', {
            class: 'w-full h-full object-cover',
            viewBox: '0 0 1920 1080',
            preserveAspectRatio: 'xMidYMid slice'
        });

        appendNodes(svg, [
            // Nebula Radial Gradients
            {
                tag: 'defs',
                children: [
                    {
                        tag: 'radialGradient',
                        attrs: { id: 'nebula-m42', cx: '50%', cy: '50%', r: '50%' },
                        children: [
                            { tag: 'stop', attrs: { offset: '0%', 'stop-color': '#ef4444', 'stop-opacity': '0.28' } },
                            { tag: 'stop', attrs: { offset: '45%', 'stop-color': '#06b6d4', 'stop-opacity': '0.12' } },
                            { tag: 'stop', attrs: { offset: '100%', 'stop-color': '#06b6d4', 'stop-opacity': '0' } }
                        ]
                    },
                    {
                        tag: 'radialGradient',
                        attrs: { id: 'nebula-cygnus', cx: '50%', cy: '50%', r: '50%' },
                        children: [
                            { tag: 'stop', attrs: { offset: '0%', 'stop-color': '#06b6d4', 'stop-opacity': '0.16' } },
                            { tag: 'stop', attrs: { offset: '60%', 'stop-color': '#a855f7', 'stop-opacity': '0.06' } },
                            { tag: 'stop', attrs: { offset: '100%', 'stop-color': '#06b6d4', 'stop-opacity': '0' } }
                        ]
                    },
                    {
                        tag: 'radialGradient',
                        attrs: { id: 'nebula-antares', cx: '50%', cy: '50%', r: '50%' },
                        children: [
                            { tag: 'stop', attrs: { offset: '0%', 'stop-color': '#ef4444', 'stop-opacity': '0.22' } },
                            { tag: 'stop', attrs: { offset: '100%', 'stop-color': '#ef4444', 'stop-opacity': '0' } }
                        ]
                    }
                ]
            },

            // Celestial Equator, Ecliptic Arc & Astrometric Grid
            {
                tag: 'g',
                attrs: { fill: 'none' },
                children: [
                    { tag: 'path', attrs: { d: 'M 0,535 L 1920,535', stroke: '#ffffff', 'stroke-width': '0.6', 'stroke-dasharray': '3 9', 'stroke-opacity': '0.22' } },
                    { tag: 'path', attrs: { d: 'M 0,680 Q 480,350 960,510 T 1920,410', stroke: '#06b6d4', 'stroke-width': '0.85', 'stroke-dasharray': '6 8', 'stroke-opacity': '0.32' } },
                    { tag: 'path', attrs: { d: 'M 140,0 Q 940,560 1760,1080', stroke: '#ef4444', 'stroke-width': '0.65', 'stroke-dasharray': '2 8', 'stroke-opacity': '0.25' } },
                    { tag: 'path', attrs: { d: 'M 380,0 V 1080 M 820,0 V 1080 M 1280,0 V 1080 M 1680,0 V 1080', stroke: '#ffffff', 'stroke-width': '0.4', 'stroke-dasharray': '2 14', 'stroke-opacity': '0.14' } }
                ]
            },

            // Astrometric HUD Coordinate Telemetry
            {
                tag: 'g',
                attrs: { 'font-family': MONO_FONT, 'font-size': '9', fill: '#06b6d4', 'fill-opacity': '0.45', 'letter-spacing': '1.5' },
                children: [
                    { tag: 'text', attrs: { x: 28, y: 528 }, text: "DEC 00°00' // CELESTIAL_EQUATOR" },
                    { tag: 'text', attrs: { x: 1710, y: 528 }, text: 'RA 05h 35m // J2000.0' },
                    { tag: 'text', attrs: { x: 388, y: 28 }, text: 'RA 18h' },
                    { tag: 'text', attrs: { x: 828, y: 28 }, text: 'RA 06h' },
                    { tag: 'text', attrs: { x: 1288, y: 28 }, text: 'RA 12h' },
                    { tag: 'text', attrs: { x: 1688, y: 28 }, text: 'RA 16h' }
                ]
            },

            // 1. Cassiopeia (Upper Left)
            {
                tag: 'g',
                attrs: { id: 'constellation-cassiopeia' },
                children: [
                    { tag: 'polyline', attrs: { points: '155,145 215,205 275,172 338,225 405,168', fill: 'none', stroke: '#06b6d4', 'stroke-width': '1.1', 'stroke-opacity': '0.65' } },
                    { tag: 'circle', attrs: { cx: 155, cy: 145, r: 2.6, fill: '#ffffff' } },
                    { tag: 'circle', attrs: { cx: 215, cy: 205, r: 3.2, fill: '#ef4444' } },
                    { tag: 'circle', attrs: { cx: 215, cy: 205, r: 6.5, fill: 'none', stroke: '#ef4444', 'stroke-width': '0.7', 'stroke-opacity': '0.55' } },
                    { tag: 'circle', attrs: { cx: 275, cy: 172, r: 2.8, fill: '#06b6d4' } },
                    { tag: 'circle', attrs: { cx: 338, cy: 225, r: 2.5, fill: '#ffffff' } },
                    { tag: 'circle', attrs: { cx: 405, cy: 168, r: 2.1, fill: '#06b6d4' } },
                    { tag: 'text', attrs: { x: 210, y: 232, 'font-family': MONO_FONT, 'font-size': '9.5', fill: '#06b6d4', 'fill-opacity': '0.65', 'letter-spacing': '1.5' }, text: 'CASSIOPEIA // α SCHEDAR' }
                ]
            },

            // 2. Cygnus / Northern Cross (Mid-Left)
            {
                tag: 'g',
                attrs: { id: 'constellation-cygnus' },
                children: [
                    { tag: 'circle', attrs: { cx: 295, cy: 495, r: 68, fill: 'url(#nebula-cygnus)' } },
                    { tag: 'line', attrs: { x1: 235, y1: 435, x2: 295, y2: 495, stroke: '#06b6d4', 'stroke-width': '1.15', 'stroke-opacity': '0.68' } },
                    { tag: 'line', attrs: { x1: 295, y1: 495, x2: 395, y2: 595, stroke: '#06b6d4', 'stroke-width': '1.15', 'stroke-opacity': '0.68' } },
                    { tag: 'polyline', attrs: { points: '205,555 295,495 375,425', fill: 'none', stroke: '#06b6d4', 'stroke-width': '1.05', 'stroke-opacity': '0.62' } },
                    { tag: 'line', attrs: { x1: 155, y1: 585, x2: 205, y2: 555, stroke: '#06b6d4', 'stroke-width': '0.8', 'stroke-dasharray': '3 3', 'stroke-opacity': '0.5' } },
                    { tag: 'line', attrs: { x1: 375, y1: 425, x2: 425, y2: 395, stroke: '#06b6d4', 'stroke-width': '0.8', 'stroke-dasharray': '3 3', 'stroke-opacity': '0.5' } },
                    { tag: 'circle', attrs: { cx: 235, cy: 435, r: 3.8, fill: '#ffffff' } },
                    { tag: 'circle', attrs: { cx: 235, cy: 435, r: 8, fill: 'none', stroke: '#06b6d4', 'stroke-width': '0.8', 'stroke-opacity': '0.65' } },
                    { tag: 'path', attrs: { d: 'M235,422 V448 M222,435 H248', stroke: '#06b6d4', 'stroke-width': '0.7', 'stroke-opacity': '0.7' } },
                    { tag: 'circle', attrs: { cx: 295, cy: 495, r: 3.0, fill: '#06b6d4' } },
                    { tag: 'circle', attrs: { cx: 395, cy: 595, r: 2.7, fill: '#ef4444' } },
                    { tag: 'circle', attrs: { cx: 399, cy: 592, r: 1.5, fill: '#06b6d4' } },
                    { tag: 'circle', attrs: { cx: 205, cy: 555, r: 2.3, fill: '#ffffff' } },
                    { tag: 'circle', attrs: { cx: 375, cy: 425, r: 2.5, fill: '#ffffff' } },
                    { tag: 'circle', attrs: { cx: 155, cy: 585, r: 1.7, fill: '#06b6d4' } },
                    { tag: 'circle', attrs: { cx: 425, cy: 395, r: 1.7, fill: '#06b6d4' } },
                    { tag: 'text', attrs: { x: 175, y: 415, 'font-family': MONO_FONT, 'font-size': '9.5', fill: '#06b6d4', 'fill-opacity': '0.65', 'letter-spacing': '1.5' }, text: 'CYGNUS // α DENEB' }
                ]
            },

            // 3. Taurus & Pleiades M45 (Center-Left)
            {
                tag: 'g',
                attrs: { id: 'constellation-taurus' },
                children: [
                    { tag: 'polyline', attrs: { points: '545,270 638,372 672,402 645,428 525,355', fill: 'none', stroke: '#06b6d4', 'stroke-width': '1.05', 'stroke-opacity': '0.58' } },
                    { tag: 'line', attrs: { x1: 672, y1: 402, x2: 718, y2: 442, stroke: '#06b6d4', 'stroke-width': '0.9', 'stroke-opacity': '0.5' } },
                    { tag: 'circle', attrs: { cx: 645, cy: 428, r: 3.8, fill: '#ef4444' } },
                    { tag: 'circle', attrs: { cx: 645, cy: 428, r: 8, fill: 'none', stroke: '#ef4444', 'stroke-width': '0.8', 'stroke-dasharray': '2 2', 'stroke-opacity': '0.75' } },
                    { tag: 'circle', attrs: { cx: 545, cy: 270, r: 2.8, fill: '#06b6d4' } },
                    { tag: 'circle', attrs: { cx: 525, cy: 355, r: 2.4, fill: '#ffffff' } },
                    { tag: 'circle', attrs: { cx: 638, cy: 372, r: 2.0, fill: '#ffffff' } },
                    { tag: 'circle', attrs: { cx: 672, cy: 402, r: 2.1, fill: '#ffffff' } },
                    { tag: 'circle', attrs: { cx: 718, cy: 442, r: 2.0, fill: '#06b6d4' } },
                    {
                        tag: 'g',
                        attrs: { transform: 'translate(568, 438)' },
                        children: [
                            { tag: 'circle', attrs: { cx: 0, cy: 0, r: 16, fill: 'none', stroke: '#06b6d4', 'stroke-width': '0.6', 'stroke-dasharray': '2 3', 'stroke-opacity': '0.55' } },
                            { tag: 'circle', attrs: { cx: -5, cy: -4, r: 1.6, fill: '#06b6d4' } },
                            { tag: 'circle', attrs: { cx: 2, cy: -6, r: 1.4, fill: '#ffffff' } },
                            { tag: 'circle', attrs: { cx: 6, cy: -1, r: 1.8, fill: '#06b6d4' } },
                            { tag: 'circle', attrs: { cx: -2, cy: 3, r: 1.5, fill: '#ffffff' } },
                            { tag: 'circle', attrs: { cx: 4, cy: 5, r: 1.3, fill: '#06b6d4' } },
                            { tag: 'circle', attrs: { cx: -8, cy: 2, r: 1.2, fill: '#ffffff' } },
                            { tag: 'text', attrs: { x: -22, y: 26, 'font-family': MONO_FONT, 'font-size': '8', fill: '#06b6d4', 'fill-opacity': '0.55' }, text: 'M45_PLEIADES' }
                        ]
                    },
                    { tag: 'text', attrs: { x: 630, y: 452, 'font-family': MONO_FONT, 'font-size': '9.5', fill: '#ef4444', 'fill-opacity': '0.75', 'letter-spacing': '1.5' }, text: 'TAURUS // α ALDEBARAN' }
                ]
            },

            // 4. Orion The Hunter (Center Focal Constellation)
            {
                tag: 'g',
                attrs: { id: 'constellation-orion' },
                children: [
                    { tag: 'circle', attrs: { cx: 842, cy: 602, r: 52, fill: 'url(#nebula-m42)' } },
                    { tag: 'polygon', attrs: { points: '790,485 832,442 878,498 855,562 888,635 805,648 825,574', fill: 'none', stroke: '#06b6d4', 'stroke-width': '1.15', 'stroke-opacity': '0.65' } },
                    { tag: 'polyline', attrs: { points: '825,574 840,568 855,562', fill: 'none', stroke: '#ffffff', 'stroke-width': '1.35', 'stroke-opacity': '0.85' } },
                    { tag: 'polyline', attrs: { points: '878,498 928,482 936,508 932,538 918,564', fill: 'none', stroke: '#06b6d4', 'stroke-width': '0.85', 'stroke-dasharray': '3 3', 'stroke-opacity': '0.52' } },
                    { tag: 'line', attrs: { x1: 840, y1: 568, x2: 842, y2: 606, stroke: '#ef4444', 'stroke-width': '0.9', 'stroke-opacity': '0.7' } },
                    { tag: 'circle', attrs: { cx: 790, cy: 485, r: 4.4, fill: '#ef4444' } },
                    { tag: 'circle', attrs: { cx: 790, cy: 485, r: 9.5, fill: 'none', stroke: '#ef4444', 'stroke-width': '0.9', 'stroke-opacity': '0.75' } },
                    { tag: 'path', attrs: { d: 'M790,471 V499 M776,485 H804', stroke: '#ef4444', 'stroke-width': '0.75', 'stroke-opacity': '0.8' } },
                    { tag: 'circle', attrs: { cx: 888, cy: 635, r: 4.2, fill: '#06b6d4' } },
                    { tag: 'circle', attrs: { cx: 888, cy: 635, r: 9, fill: 'none', stroke: '#06b6d4', 'stroke-width': '0.85', 'stroke-opacity': '0.75' } },
                    { tag: 'path', attrs: { d: 'M888,622 V648 M875,635 H901', stroke: '#06b6d4', 'stroke-width': '0.75', 'stroke-opacity': '0.8' } },
                    { tag: 'circle', attrs: { cx: 832, cy: 442, r: 2.2, fill: '#06b6d4' } },
                    { tag: 'circle', attrs: { cx: 878, cy: 498, r: 3.0, fill: '#ffffff' } },
                    { tag: 'circle', attrs: { cx: 805, cy: 648, r: 2.8, fill: '#06b6d4' } },
                    { tag: 'circle', attrs: { cx: 825, cy: 574, r: 2.6, fill: '#06b6d4' } },
                    { tag: 'circle', attrs: { cx: 840, cy: 568, r: 2.8, fill: '#ffffff' } },
                    { tag: 'circle', attrs: { cx: 855, cy: 562, r: 2.5, fill: '#06b6d4' } },
                    { tag: 'circle', attrs: { cx: 842, cy: 602, r: 4.5, fill: 'none', stroke: '#ef4444', 'stroke-width': '0.8', 'stroke-dasharray': '2 2' } },
                    { tag: 'circle', attrs: { cx: 842, cy: 602, r: 1.8, fill: '#ef4444' } },
                    { tag: 'circle', attrs: { cx: 928, cy: 482, r: 1.5, fill: '#ffffff' } },
                    { tag: 'circle', attrs: { cx: 936, cy: 508, r: 1.7, fill: '#06b6d4' } },
                    { tag: 'circle', attrs: { cx: 932, cy: 538, r: 1.6, fill: '#ffffff' } },
                    { tag: 'circle', attrs: { cx: 918, cy: 564, r: 1.4, fill: '#06b6d4' } },
                    { tag: 'text', attrs: { x: 720, y: 468, 'font-family': MONO_FONT, 'font-size': '9.5', fill: '#ef4444', 'fill-opacity': '0.8', 'letter-spacing': '1.5' }, text: 'α BETELGEUSE' },
                    { tag: 'text', attrs: { x: 898, y: 655, 'font-family': MONO_FONT, 'font-size': '9.5', fill: '#06b6d4', 'fill-opacity': '0.8', 'letter-spacing': '1.5' }, text: 'ORION // β RIGEL' }
                ]
            },

            // 5. Canis Major & Sirius (Lower Center)
            {
                tag: 'g',
                attrs: { id: 'constellation-canis-major' },
                children: [
                    { tag: 'line', attrs: { x1: 825, y1: 574, x2: 1012, y2: 718, stroke: '#06b6d4', 'stroke-width': '0.6', 'stroke-dasharray': '2 6', 'stroke-opacity': '0.38' } },
                    { tag: 'polyline', attrs: { points: '1042,732 1012,718 982,788 955,818', fill: 'none', stroke: '#06b6d4', 'stroke-width': '1.1', 'stroke-opacity': '0.62' } },
                    { tag: 'polyline', attrs: { points: '1012,718 996,765 982,788 1018,808', fill: 'none', stroke: '#06b6d4', 'stroke-width': '1.0', 'stroke-opacity': '0.55' } },
                    { tag: 'circle', attrs: { cx: 1012, cy: 718, r: 5.2, fill: '#ffffff' } },
                    { tag: 'circle', attrs: { cx: 1012, cy: 718, r: 12, fill: 'none', stroke: '#06b6d4', 'stroke-width': '1.0', 'stroke-opacity': '0.8' } },
                    { tag: 'circle', attrs: { cx: 1012, cy: 718, r: 19, fill: 'none', stroke: '#06b6d4', 'stroke-width': '0.5', 'stroke-dasharray': '3 4', 'stroke-opacity': '0.45' } },
                    { tag: 'path', attrs: { d: 'M1012,692 V744 M986,718 H1038 M1000,706 L1024,730 M1024,706 L1000,730', stroke: '#ffffff', 'stroke-width': '0.85', 'stroke-opacity': '0.85' } },
                    { tag: 'circle', attrs: { cx: 1042, cy: 732, r: 2.6, fill: '#06b6d4' } },
                    { tag: 'circle', attrs: { cx: 982, cy: 788, r: 2.9, fill: '#ffffff' } },
                    { tag: 'circle', attrs: { cx: 1018, cy: 808, r: 3.1, fill: '#06b6d4' } },
                    { tag: 'circle', attrs: { cx: 955, cy: 818, r: 2.4, fill: '#06b6d4' } },
                    { tag: 'circle', attrs: { cx: 996, cy: 765, r: 2.0, fill: '#ffffff' } },
                    { tag: 'text', attrs: { x: 1035, y: 712, 'font-family': MONO_FONT, 'font-size': '10', fill: '#ffffff', 'fill-opacity': '0.85', 'letter-spacing': '1.5' }, text: 'CANIS MAJOR // α SIRIUS (-1.46m)' }
                ]
            },

            // 6. Ursa Major / Big Dipper (Upper Center-Right)
            {
                tag: 'g',
                attrs: { id: 'constellation-ursa-major' },
                children: [
                    { tag: 'polyline', attrs: { points: '1085,172 1098,228 1178,236 1188,186 1085,172', fill: 'none', stroke: '#06b6d4', 'stroke-width': '1.15', 'stroke-opacity': '0.65' } },
                    { tag: 'polyline', attrs: { points: '1188,186 1255,198 1312,188 1382,218', fill: 'none', stroke: '#06b6d4', 'stroke-width': '1.2', 'stroke-opacity': '0.68' } },
                    { tag: 'circle', attrs: { cx: 1085, cy: 172, r: 3.2, fill: '#ef4444' } },
                    { tag: 'circle', attrs: { cx: 1085, cy: 172, r: 7, fill: 'none', stroke: '#ef4444', 'stroke-width': '0.7', 'stroke-opacity': '0.55' } },
                    { tag: 'circle', attrs: { cx: 1098, cy: 228, r: 2.8, fill: '#06b6d4' } },
                    { tag: 'circle', attrs: { cx: 1178, cy: 236, r: 2.7, fill: '#ffffff' } },
                    { tag: 'circle', attrs: { cx: 1188, cy: 186, r: 2.2, fill: '#06b6d4' } },
                    { tag: 'circle', attrs: { cx: 1255, cy: 198, r: 3.3, fill: '#ffffff' } },
                    { tag: 'circle', attrs: { cx: 1312, cy: 188, r: 2.9, fill: '#06b6d4' } },
                    { tag: 'circle', attrs: { cx: 1316, cy: 183, r: 1.4, fill: '#ffffff' } },
                    { tag: 'circle', attrs: { cx: 1382, cy: 218, r: 3.1, fill: '#06b6d4' } },
                    { tag: 'text', attrs: { x: 1085, y: 152, 'font-family': MONO_FONT, 'font-size': '9.5', fill: '#06b6d4', 'fill-opacity': '0.65', 'letter-spacing': '1.5' }, text: 'URSA MAJOR // α DUBHE — ζ MIZAR' }
                ]
            },

            // 7. Scorpius & Antares (Upper/Mid Right)
            {
                tag: 'g',
                attrs: { id: 'constellation-scorpius' },
                children: [
                    { tag: 'circle', attrs: { cx: 1548, cy: 392, r: 56, fill: 'url(#nebula-antares)' } },
                    { tag: 'polyline', attrs: { points: '1465,305 1548,392', fill: 'none', stroke: '#06b6d4', 'stroke-width': '1.1', 'stroke-opacity': '0.62' } },
                    { tag: 'polyline', attrs: { points: '1450,348 1502,368 1548,392', fill: 'none', stroke: '#06b6d4', 'stroke-width': '1.1', 'stroke-opacity': '0.62' } },
                    { tag: 'polyline', attrs: { points: '1468,395 1502,368', fill: 'none', stroke: '#06b6d4', 'stroke-width': '0.95', 'stroke-opacity': '0.55' } },
                    { tag: 'polyline', attrs: { points: '1548,392 1582,425 1618,478 1648,542 1682,585 1742,572 1775,528 1752,492 1738,498', fill: 'none', stroke: '#06b6d4', 'stroke-width': '1.2', 'stroke-opacity': '0.68' } },
                    { tag: 'circle', attrs: { cx: 1548, cy: 392, r: 4.5, fill: '#ef4444' } },
                    { tag: 'circle', attrs: { cx: 1548, cy: 392, r: 10, fill: 'none', stroke: '#ef4444', 'stroke-width': '0.95', 'stroke-opacity': '0.8' } },
                    { tag: 'path', attrs: { d: 'M1548,376 V408 M1532,392 H1564', stroke: '#ef4444', 'stroke-width': '0.8', 'stroke-opacity': '0.85' } },
                    { tag: 'circle', attrs: { cx: 1465, cy: 305, r: 2.6, fill: '#06b6d4' } },
                    { tag: 'circle', attrs: { cx: 1450, cy: 348, r: 2.8, fill: '#ffffff' } },
                    { tag: 'circle', attrs: { cx: 1468, cy: 395, r: 2.4, fill: '#06b6d4' } },
                    { tag: 'circle', attrs: { cx: 1502, cy: 368, r: 2.2, fill: '#ffffff' } },
                    { tag: 'circle', attrs: { cx: 1582, cy: 425, r: 2.3, fill: '#06b6d4' } },
                    { tag: 'circle', attrs: { cx: 1618, cy: 478, r: 2.8, fill: '#ffffff' } },
                    { tag: 'circle', attrs: { cx: 1648, cy: 542, r: 2.4, fill: '#06b6d4' } },
                    { tag: 'circle', attrs: { cx: 1682, cy: 585, r: 2.5, fill: '#ffffff' } },
                    { tag: 'circle', attrs: { cx: 1742, cy: 572, r: 3.1, fill: '#06b6d4' } },
                    { tag: 'circle', attrs: { cx: 1775, cy: 528, r: 2.3, fill: '#ffffff' } },
                    { tag: 'circle', attrs: { cx: 1752, cy: 492, r: 3.3, fill: '#06b6d4' } },
                    { tag: 'circle', attrs: { cx: 1738, cy: 498, r: 2.4, fill: '#ffffff' } },
                    { tag: 'text', attrs: { x: 1564, y: 384, 'font-family': MONO_FONT, 'font-size': '9.5', fill: '#ef4444', 'fill-opacity': '0.85', 'letter-spacing': '1.5' }, text: 'SCORPIUS // α ANTARES' }
                ]
            },

            // 8. Crux / Southern Cross & Alpha/Beta Centauri (Lower Right)
            {
                tag: 'g',
                attrs: { id: 'constellation-crux' },
                children: [
                    { tag: 'line', attrs: { x1: 1385, y1: 695, x2: 1398, y2: 812, stroke: '#06b6d4', 'stroke-width': '1.35', 'stroke-opacity': '0.82' } },
                    { tag: 'line', attrs: { x1: 1342, y1: 742, x2: 1436, y2: 756, stroke: '#06b6d4', 'stroke-width': '1.35', 'stroke-opacity': '0.82' } },
                    { tag: 'polyline', attrs: { points: '1612,795 1528,772 1392,754', fill: 'none', stroke: '#ef4444', 'stroke-width': '0.75', 'stroke-dasharray': '3 5', 'stroke-opacity': '0.5' } },
                    { tag: 'circle', attrs: { cx: 1398, cy: 812, r: 4.0, fill: '#06b6d4' } },
                    { tag: 'circle', attrs: { cx: 1398, cy: 812, r: 8.5, fill: 'none', stroke: '#06b6d4', 'stroke-width': '0.85', 'stroke-opacity': '0.75' } },
                    { tag: 'circle', attrs: { cx: 1342, cy: 742, r: 3.5, fill: '#ffffff' } },
                    { tag: 'circle', attrs: { cx: 1385, cy: 695, r: 3.4, fill: '#ef4444' } },
                    { tag: 'circle', attrs: { cx: 1436, cy: 756, r: 2.8, fill: '#06b6d4' } },
                    { tag: 'circle', attrs: { cx: 1414, cy: 776, r: 2.1, fill: '#ef4444' } },
                    { tag: 'circle', attrs: { cx: 1612, cy: 795, r: 4.2, fill: '#ffffff' } },
                    { tag: 'circle', attrs: { cx: 1612, cy: 795, r: 9, fill: 'none', stroke: '#ef4444', 'stroke-width': '0.8', 'stroke-opacity': '0.65' } },
                    { tag: 'circle', attrs: { cx: 1528, cy: 772, r: 3.6, fill: '#06b6d4' } },
                    { tag: 'text', attrs: { x: 1335, y: 838, 'font-family': MONO_FONT, 'font-size': '9.5', fill: '#06b6d4', 'fill-opacity': '0.8', 'letter-spacing': '1.5' }, text: 'CRUX // α ACRUX (SOUTHERN CROSS)' },
                    { tag: 'text', attrs: { x: 1532, y: 818, 'font-family': MONO_FONT, 'font-size': '8.5', fill: '#ef4444', 'fill-opacity': '0.7', 'letter-spacing': '1.2' }, text: 'α & β CENTAURI' }
                ]
            },

            // 9. Sparse Occasional Field Stars
            {
                tag: 'g',
                attrs: { fill: '#ffffff', 'fill-opacity': '0.5' },
                children: [
                    { tag: 'circle', attrs: { cx: 88, cy: 92, r: 1.1 } },
                    { tag: 'circle', attrs: { cx: 118, cy: 312, r: 1.3, fill: '#06b6d4' } },
                    { tag: 'circle', attrs: { cx: 72, cy: 745, r: 1.2 } },
                    { tag: 'circle', attrs: { cx: 195, cy: 885, r: 1.4, fill: '#ef4444' } },
                    { tag: 'circle', attrs: { cx: 342, cy: 812, r: 1.0 } },
                    { tag: 'circle', attrs: { cx: 465, cy: 118, r: 1.2, fill: '#06b6d4' } },
                    { tag: 'circle', attrs: { cx: 485, cy: 642, r: 1.1 } },
                    { tag: 'circle', attrs: { cx: 592, cy: 895, r: 1.3 } },
                    { tag: 'circle', attrs: { cx: 712, cy: 165, r: 1.2 } },
                    { tag: 'circle', attrs: { cx: 748, cy: 295, r: 1.0, fill: '#06b6d4' } },
                    { tag: 'circle', attrs: { cx: 728, cy: 790, r: 1.4 } },
                    { tag: 'circle', attrs: { cx: 892, cy: 128, r: 1.1 } },
                    { tag: 'circle', attrs: { cx: 945, cy: 318, r: 1.3, fill: '#ef4444' } },
                    { tag: 'circle', attrs: { cx: 1065, cy: 435, r: 1.1 } },
                    { tag: 'circle', attrs: { cx: 1142, cy: 595, r: 1.2, fill: '#06b6d4' } },
                    { tag: 'circle', attrs: { cx: 1185, cy: 895, r: 1.0 } },
                    { tag: 'circle', attrs: { cx: 1245, cy: 395, r: 1.3 } },
                    { tag: 'circle', attrs: { cx: 1295, cy: 542, r: 1.1, fill: '#06b6d4' } },
                    { tag: 'circle', attrs: { cx: 1445, cy: 112, r: 1.4 } },
                    { tag: 'circle', attrs: { cx: 1595, cy: 148, r: 1.1, fill: '#06b6d4' } },
                    { tag: 'circle', attrs: { cx: 1690, cy: 242, r: 1.2 } },
                    { tag: 'circle', attrs: { cx: 1825, cy: 185, r: 1.3, fill: '#ef4444' } },
                    { tag: 'circle', attrs: { cx: 1855, cy: 385, r: 1.0 } },
                    { tag: 'circle', attrs: { cx: 1840, cy: 685, r: 1.4, fill: '#06b6d4' } },
                    { tag: 'circle', attrs: { cx: 1765, cy: 895, r: 1.2 } },
                    { tag: 'circle', attrs: { cx: 1485, cy: 935, r: 1.1 } }
                ]
            }
        ]);

        return svg;
    }

    function mountConstellations() {
        const baseContainer = document.getElementById('hero-bg-base');
        if (baseContainer && !baseContainer.querySelector('svg')) {
            baseContainer.appendChild(buildBaseStarChart());
        }

        const revealContainer = document.getElementById('hero-bg-reveal');
        if (revealContainer && !revealContainer.querySelector(':scope > svg')) {
            // Insert before #santa-sleigh-actor so the sleigh stays above the star map
            revealContainer.insertBefore(buildRevealConstellationChart(), revealContainer.firstChild);
        }
    }

    Portfolio.graphics = Portfolio.graphics || {};
    Portfolio.graphics.mountConstellations = mountConstellations;
})(window);

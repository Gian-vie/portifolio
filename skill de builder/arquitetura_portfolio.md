# Arquitetura do Sistema — Portfólio Modular (`Swarm Scroll Engine` + Estética HUD/Astrometria)

Este documento descreve a arquitetura modular adotada em `src/` e detalha o funcionamento interno de cada camada estética e interativa do portfólio, mantendo integridade estática, **zero `innerHTML`** (Segurança DOM / Tríade CIA), **imutabilidade (`Object.freeze`)** e renderização a **60 FPS** compatível tanto com `file://` quanto com servidores HTTP (sem necessidade de bundler).

---

## 1. Visão Geral da Estrutura de Diretórios (`src/`)

```text
src/
├── index.html                        # Estrutura semântica estática, camadas de overlay e ordem de scripts
├── assets/
│   └── icons/
│       └── favicon.svg               # Logotipo vetorial N_V com filtro feDropShadow
├── styles/
│   ├── base.css                      # Tema dark (#0a0a0a), grade de fundo 60x60px, scrollbar e float
│   ├── hud.css                       # Molduras táticas .hud-box, cantoneiras e efeito CRT .scanline
│   ├── hero-constellations.css       # Máscara radial spotlight do Hero e estilização night-gold do trenó
│   └── swarm-engine.css              # Camadas fixas do Swarm, clip-path, typewriter, marquee e toolbar
└── js/
    ├── config/
    │   ├── tailwind.config.js        # Configuração síncrona do Tailwind CDN (cores e fontes)
    │   └── swarm.config.js           # Constantes imutáveis (Object.freeze) de agentes, motor e efeitos
    ├── core/
    │   ├── math.js                   # Primitivas matemáticas: lerp, clamp e smoothstep
    │   └── dom.js                    # Construtores seguros SVG/DOM (createElementNS, TreeWalker, zero innerHTML)
    ├── graphics/
    │   ├── constellations.js         # Gerador vetorial do mapa estelar base e mapa astronômico J2000.0
    │   └── santa-sleigh-svg.js       # Gerador vetorial de <defs> e 6 frames anatômicos do trenó/renas
    ├── effects/
    │   ├── hero-spotlight.js         # Rastreamento suave de ponteiro para lanterna radial no Hero
    │   ├── standby-comets.js         # Canvas 2D de estrelas cadentes exclusivo do modo Standby Orbit
    │   └── santa-sleigh.js           # Controlador de voo senoidal 10 FPS com inclinação dinâmica (pitch)
    ├── swarm/
    │   ├── marquee.js                # Caixas de seleção estilo Figma (alças, coordenadas P1 e dimensões)
    │   ├── agents.js                 # 8 cursores autônomos, órbita 3D inclinada e dock ocioso
    │   ├── tasks.js                  # Registro round-robin de tarefas (rect/text) e avaliador de progresso
    │   ├── auto-build.js             # Rolagem automática showcase com interrupção por wheel/touchstart
    │   └── engine.js                 # Loop principal 60 FPS, trava Sticky Hero Lock e Clean Exit
    └── main.js                       # Bootstrap, scrollRestoration manual e inicialização ordenada
```

### Padrão Arquitetural de Módulos
- **Namespace único (`window.Portfolio`)**: Cada arquivo JS é encapsulado em uma IIFE em `'use strict'` e expõe apenas sua API congelada (`Object.freeze`) em `Portfolio.config`, `Portfolio.math`, `Portfolio.dom`, `Portfolio.graphics`, `Portfolio.effects` ou `Portfolio.swarm`.
- **Carregamento compatível com `file://` e `http://`**: `tailwind.config.js` carrega de forma síncrona logo após o Tailwind CDN no `<head>`. Todos os demais módulos utilizam `<script defer>` em ordem explícita de dependência no fim do `<body>`, evitando bloqueios de CORS de ES Modules em abertura local.
- **Segurança DOM (Zero XSS)**: Todo elemento dinâmico (mapa de constelações, sprites do trenó, cursores Arrow/I-Beam, caixas Marquee e spans de Typewriter) é montado estritamente via `document.createElement`, `document.createElementNS` e `textContent`.

---

## 2. Fluxo de Inicialização e Loop Unificado (`60 FPS`)

```mermaid
flowchart TD
    A["index.html (HTML Semântico + CSS Modular)"] --> B["js/main.js: scrollRestoration='manual' + scrollTo(0,0)"]
    B --> C["DOMContentLoaded"]
    C --> D["Graphics: mountConstellations() + mountSantaSleighSprites()"]
    C --> E["Effects: initHeroSpotlight() + createStandbyComets() + createSantaSleigh()"]
    C --> F["SwarmEngine.start(): syncHeroStickyHeight(), initAgents(), registerPortfolioTasks(), bindAutoBuild()"]
    F --> G["requestAnimationFrame(renderLoop)"]
    G --> H["1. Atualiza smoothedScrollY e maxScrollY (unidirecional)"]
    H --> I["2. Calcula orbitBlend e atualiza Logo N_V + Standby Comets"]
    I --> J["3. Atualiza voo 10 FPS do Santa Sleigh"]
    J --> K["4. Avalia tarefas P1→P2 e Typewriter + colapso do Hero Lock"]
    K --> L["5. Atualiza trajetórias 3D/Dock dos 8 agentes"]
    L --> M{"Progresso >= 99%?"}
    M -- Não --> G
    M -- Sim --> N["Clean Exit: revela 100%, esmaece cursores, marquees e toolbar"]
```

---

## 3. Pilha de Camadas (`z-index`) e Composição Visual

A sensação de profundidade 3D e sobreposição limpa depende de uma hierarquia rigorosa de `z-index`:

| Camada / Elemento | `z-index` | Papel Visual |
| :--- | :---: | :--- |
| `#hero-bg-glow` | `0` | Brilho radial atmosférico ciano/vermelho que acompanha o ponteiro no Hero. |
| `#hero-bg-base` | `1` | Carta celeste ambiente fixa em baixa opacidade (`0.14`). |
| `#hero-bg-reveal` | `2` | Mapa astronômico J2000.0 completo mascarado pela lanterna radial (`mask-image`). |
| `#santa-sleigh-actor` | `5` *(dentro de `#hero-bg-reveal`)* | Easter Egg do trenó; por estar dentro de `#hero-bg-reveal`, só aparece quando iluminado pelo spotlight. |
| Conteúdo do Hero / Telemetria | `10` / `30` | Textos, CTA, avatar com anéis giratórios e HUD astrométrico superior direito. |
| `<header>` | `50` | Barra de navegação sticky com `backdrop-blur-md`. |
| `.swarm-cursor` (atrás do logo) | `9990` | Agentes na metade traseira da órbita elíptica 3D (`depth < 0`). |
| `#standby-comets-layer` | `9993` | Canvas 2D de estrelas cadentes durante o modo Standby. |
| `#marquee-layer` | `9994` | Caixas de seleção estilo Figma (`P1 → P2`) durante a construção. |
| `#standby-nv-logo` | `9995` | Monograma central `N_V` entre as metades traseira (`9990`) e frontal (`9999`) da órbita. |
| `.swarm-cursor` (à frente / ativo) | `9999` | Agentes passando na frente do `N_V` (`depth >= 0`) ou construindo elementos. |
| `#faux-toolbar` | `10000` | Indicador discreto inferior de rolagem / botão Auto-Build. |

> **Detalhe crítico de CSS**: `#agent-layer` utiliza `position: static` propositalmente. Se tivesse `position: fixed` com um `z-index` próprio, criaria um *stacking context* isolado e impediria que os cursores filhos alternassem entre `9990` (atrás de `#standby-nv-logo`) e `9999` (à frente).

---

## 4. Detalhamento das Funcionalidades Estéticas

### 4.1. Estética Cyberpunk / Tactical HUD (`base.css` + `hud.css`)
- **Grade Técnica de Fundo**: `body` aplica dois `linear-gradient` ortogonais de `1px` em `rgba(255,255,255,0.02)` repetidos a cada `60px`, criando aparência de blueprint/radar sobre `#0a0a0a`.
- **Molduras `.hud-box`**: Pseudo-elementos `::before` e `::after` desenham cantoneiras de `10×10px` nos cantos superior esquerdo e inferior direito em vermelho (`#ef4444`) ou ciano (`.cyan-accent`, `#06b6d4`).
- **Efeito CRT `.scanline`**: Sobreposição não-interativa (`pointer-events: none`) com gradiente vertical repetido a cada `4px` e opacidade `0.3`, conferindo textura de monitor tático sobre cards, avatar e terminal do rodapé.
- **Avatar com Anéis Orbitais**: `#hero-avatar-box` combina `before:` e `after:` circulares com bordas parciais girando em sentidos opostos (`12s` e `18s` reverso) e transição `grayscale → colorido` no hover.

### 4.2. Modo Standby Orbital 3D & Cometas (`agents.js` + `standby-comets.js` + `engine.js`)
- **Órbita Elíptica Inclinada (`-16°`)**: Com `scrollY === 0`, os 8 agentes percorrem uma elipse calibrada ao redor do monograma `N_V` (`rx = 175px`, `ry = 30px` em desktop; reduzido em `< 768px`) rotacionada em `-16°`.
- **Profundidade 3D Real**: O seno do ângulo orbital (`depth = Math.sin(theta)`) controla simultaneamente:
  1. **Escala**: `0.92 + 0.16 * depth` (menor atrás, maior à frente).
  2. **Intercalação de Z-Index**: `depth < 0` → `9990` (atrás de `N_V`), `depth >= 0` → `9999` (à frente de `N_V`).
  3. **Pílulas de Nome**: Ocultas durante a órbita (`orbitBlend > 0.5`) e reveladas suavemente quando os agentes partem para o trabalho.
- **Estrelas Cadentes (Standby Comets)**: O canvas `#standby-comets-layer` (escala `dpr <= 2`) dispara meteoros esporádicos entre `20°` e `36°` de inclinação, com cauda cônica via `createLinearGradient`, halo radial na ponta e opacidade regida por `sin(progress * π)`. Assim que o scroll ultrapassa `50px`, `standbyDismissed` é travado permanentemente e tanto o logo `N_V` quanto os cometas desaparecem sem nunca piscar de volta.

### 4.3. Motor Swarm Scroll-Driven (`engine.js` + `tasks.js` + `marquee.js` + `auto-build.js`)
- **Retenção da Primeira Dobra (Sticky Hero Lock)**: `#hero-sticky-wrap` recebe altura `hero.offsetHeight + 480px` mantendo `#hero` fixo (`sticky top-16`) enquanto os agentes desenham o badge, título, subtítulo, CTA e avatar nos primeiros `480px` de scroll. Assim que o Hero conclui e o scroll atinge `480px`, o buffer colapsa para `height: auto`, removendo temporariamente `scroll-smooth` + forçando reflow para ajustar `window.scrollTo` em `deltaH` no mesmo frame — transição imperceptível, sem salto visual.
- **Construção Geométrica `P1 → P2` (`type: 'rect'`)**: Cards, botões, avatar e rodapé iniciam ocultos (`clip-path: inset(0% 100% 100% 0% round 8px)`). Conforme o progresso local `t` avança com `smoothstep`, o cursor arrasta da origem `P1` até `P2`, atualizando em tempo real a caixa `.marquee-box` estilo Figma (4 alças nos vértices, coordenadas `P1(x,y)` e dimensões `W × H px`) enquanto abre o `clip-path` na área demarcada.
- **Modo Typewriter com I-Beam (`type: 'text'`)**: `wrapTextNodes()` usa `TreeWalker` para envolver cada caractere não-branco em `<span class="tw-char">` sem destruir marcação HTML interna (`<span>`, `<strong>`). Quando ativa, a seta do cursor alterna para o SVG `I-Beam`, posiciona-se exatamente à direita do caractere atual e destaca a última letra com `.just-typed`.
- **Progresso Unidirecional & Clean Exit**: `maxScrollY = Math.max(maxScrollY, smoothedScrollY)` impede que seções já construídas sejam desmontadas ao rolar para cima. Agentes ociosos orbitam discretamente num mini-dock no canto inferior direito (`vw - 90, vh - 90`). Ao atingir `>= 99%` (ou fim do documento), todas as tarefas são consolidadas e cursores, marquees e toolbar desaparecem suavemente (`opacity: 0; pointer-events: none`).
- **Auto-Build Showcase**: Clicar em `#btn-autobuild` alterna o rótulo entre `scroll` e `auto`, rolando `18px/frame` via `rAF` e cancelando imediatamente diante de qualquer `wheel` ou `touchstart`.

### 4.4. Carta Celeste Interativa com Spotlight (`constellations.js` + `hero-spotlight.js` + `hero-constellations.css`)
- **Duas Camadas Astronômicas**: `#hero-bg-base` exibe arcos sutis e estrelas-guia em `14%` de opacidade; `#hero-bg-reveal` contém o mapa completo J2000.0 em `viewBox="0 0 1920 1080"` com equador celeste, eclíptica, plano galáctico, nebulosas (`M42`, `Cygnus`, `Antares`) e 8 constelações reais (`Cassiopeia`, `Cygnus`, `Taurus + M45 Pleiades`, `Orion`, `Canis Major + Sirius`, `Ursa Major`, `Scorpius`, `Crux + α/β Centauri`).
- **Lanterna Radial Suavizada**: `hero-spotlight.js` escuta `mousemove` e `touchmove` na área do Hero e interpola as variáveis CSS `--spot-x` e `--spot-y` com `lerp(0.16)`. O CSS aplica `mask-image: radial-gradient(430px circle at var(--spot-x) var(--spot-y), ...)` sobre `#hero-bg-reveal` e um brilho complementar de `480px` em `#hero-bg-glow`. Como o SVG reside diretamente no DOM (e não em `<img>`), os rótulos `<text>` herdam nativamente a fonte `JetBrains Mono`.

### 4.5. Easter Egg: Trenó do Papai Noel em 6 Frames (`santa-sleigh-svg.js` + `santa-sleigh.js`)
- **Animação Vetorial em Sprites (`10 FPS`)**: Um `<svg>` oculto (`width="0" height="0"`) define a base do trenó (`#sh-sleigh-base`) e 6 poses anatômicas de galope das renas (`#sh-pose-1..6`). Seis SVGs `.sleigh-svg-frame` reutilizam essas definições via `<use href="...">` com fases defasadas entre as 3 renas, alternando a classe `.is-active` a cada `100ms`.
- **Trajetória Senoidal e Pitch Realista**: A cada `15–20s`, o trenó cruza o Hero da esquerda para a direita em `6s` seguindo `curY = baseY + sin(ω·progress + φ) · A`. A rotação de arfagem (`pitchDeg`) é derivada matematicamente da tangente da onda (`atan2(cos(waveAngle) · A · ω, totalDistX)`), fazendo o trenó apontar para cima nas subidas e para baixo nas descidas.
- **Revelação Secreta pelo Spotlight**: Por ser filho de `#hero-bg-reveal`, o trenó em tonalidade dourada noturna (obtida via CSS `filter: invert(...) sepia(...) drop-shadow(...)`) permanece invisível até que o visitante passe o feixe da lanterna sobre sua trajetória no céu estrelado.

export interface CuratedDiagramTemplate {
  id: string;
  title: string;
  topic: string;
  department: string;
  description: string;
  svgMarkup: string;
}

export const CURATED_DIAGRAMS: CuratedDiagramTemplate[] = [
  {
    id: 'diagram-prisoners-dilemma',
    title: "The Prisoner's Dilemma Matrix",
    topic: "Game Theory — Why Rational Players Fail to Cooperate",
    department: 'CURIOSITY.exe',
    description: 'Four-layer editorial payoff diagram showing Mutual Cooperation vs. Nash Equilibrium.',
    svgMarkup: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 480" width="800" height="480">
  <g id="layer-paper-canvas" data-layer-name="Warm Paper Canvas">
    <rect x="0" y="0" width="800" height="480" fill="#F4F0E6" />
    <rect x="20" y="20" width="760" height="440" fill="none" stroke="#20231F" stroke-width="1.2" opacity="0.22" />
  </g>
  <g id="layer-matrix-cells" data-layer-name="Payoff Quadrants">
    <rect x="220" y="130" width="240" height="135" fill="#A0B77A" fill-opacity="0.28" stroke="#20231F" stroke-width="1.5" />
    <rect x="460" y="130" width="240" height="135" fill="#F0D68A" fill-opacity="0.32" stroke="#20231F" stroke-width="1.5" />
    <rect x="220" y="265" width="240" height="135" fill="#CBBCE3" fill-opacity="0.32" stroke="#20231F" stroke-width="1.5" />
    <rect x="460" y="265" width="240" height="135" fill="#A05238" fill-opacity="0.26" stroke="#A05238" stroke-width="2" />
  </g>
  <g id="layer-axis-guides" data-layer-name="Editorial Axis & Dividers">
    <line x1="60" y1="92" x2="740" y2="92" stroke="#20231F" stroke-width="1" opacity="0.35" />
    <circle cx="580" cy="332" r="56" fill="none" stroke="#A05238" stroke-width="1.5" stroke-dasharray="5 4" />
  </g>
  <g id="layer-editorial-labels" data-layer-name="Editable Typography Labels">
    <text x="60" y="64" font-family="Georgia, serif" font-size="26" fill="#20231F">The Prisoner's Dilemma Payoff Matrix</text>
    <text x="60" y="84" font-family="monospace" font-size="11" fill="#77796F">GYAAN.EXE · FIG. 01 · GAME THEORY AT THE DINNER TABLE</text>
    <text x="340" y="118" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="600" fill="#20231F">Friend B: Split Fairly</text>
    <text x="580" y="118" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="600" fill="#20231F">Friend B: Dodge Bill</text>
    <text x="135" y="202" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="600" fill="#20231F">Friend A: Split</text>
    <text x="135" y="337" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="600" fill="#20231F">Friend A: Dodge</text>
    <text x="340" y="190" text-anchor="middle" font-family="Georgia, serif" font-size="18" fill="#20231F">Both Happy (+3, +3)</text>
    <text x="340" y="214" text-anchor="middle" font-family="monospace" font-size="11" fill="#4B602B">SOCIAL OPTIMUM</text>
    <text x="580" y="190" text-anchor="middle" font-family="Georgia, serif" font-size="17" fill="#20231F">A Pays All (-2, +5)</text>
    <text x="580" y="214" text-anchor="middle" font-family="monospace" font-size="11" fill="#735A17">TEMPTATION PAYOFF</text>
    <text x="340" y="325" text-anchor="middle" font-family="Georgia, serif" font-size="17" fill="#20231F">B Pays All (+5, -2)</text>
    <text x="340" y="349" text-anchor="middle" font-family="monospace" font-size="11" fill="#5C4978">SUCKER'S PAYOFF</text>
    <text x="580" y="325" text-anchor="middle" font-family="Georgia, serif" font-size="18" fill="#A05238">Awkward Standoff (-1, -1)</text>
    <text x="580" y="349" text-anchor="middle" font-family="monospace" font-size="11" fill="#A05238">NASH EQUILIBRIUM</text>
    <text x="60" y="438" font-family="sans-serif" font-size="12" fill="#77796F">Repeated trust ("Tit for Tat") shifts rational players back to the top-left cooperation cell.</text>
  </g>
</svg>`,
  },
  {
    id: 'diagram-indian-federalism',
    title: 'Seventh Schedule Federal Architecture',
    topic: 'Constitutional Design — Union, State & Concurrent Lists',
    department: 'POLITICS.exe',
    description: 'Layered concentric editorial schematic mapping how India divides legislative authority.',
    svgMarkup: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 480" width="800" height="480">
  <g id="layer-paper-bg" data-layer-name="Archival Paper Background">
    <rect x="0" y="0" width="800" height="480" fill="#F4F0E6" />
    <rect x="20" y="20" width="760" height="440" fill="none" stroke="#20231F" stroke-width="1.2" opacity="0.22" />
  </g>
  <g id="layer-venn-shapes" data-layer-name="Federal Power Circles">
    <circle cx="300" cy="270" r="135" fill="#A05238" fill-opacity="0.20" stroke="#A05238" stroke-width="2" />
    <circle cx="500" cy="270" r="135" fill="#A0B77A" fill-opacity="0.26" stroke="#4B602B" stroke-width="2" />
  </g>
  <g id="layer-connectors" data-layer-name="Constitutional Callout Lines">
    <line x1="60" y1="92" x2="740" y2="92" stroke="#20231F" stroke-width="1" opacity="0.35" />
    <line x1="400" y1="150" x2="400" y2="112" stroke="#20231F" stroke-width="1.2" stroke-dasharray="3 3" />
    <circle cx="400" cy="270" r="48" fill="#F0D68A" fill-opacity="0.55" stroke="#20231F" stroke-width="1.2" />
  </g>
  <g id="layer-text-annotations" data-layer-name="Editable Federal Labels">
    <text x="60" y="64" font-family="Georgia, serif" font-size="26" fill="#20231F">India's Seventh Schedule: Who Decides What?</text>
    <text x="60" y="84" font-family="monospace" font-size="11" fill="#77796F">GYAAN.EXE · FIG. 02 · ARTICLE 246 COOPERATIVE FEDERALISM</text>
    <text x="255" y="242" text-anchor="middle" font-family="Georgia, serif" font-size="20" fill="#A05238">Union List</text>
    <text x="255" y="268" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#20231F">Defence · Foreign Affairs</text>
    <text x="255" y="288" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#20231F">Railways · Banking · RBI</text>
    <text x="545" y="242" text-anchor="middle" font-family="Georgia, serif" font-size="20" fill="#4B602B">State List</text>
    <text x="545" y="268" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#20231F">Police · Public Health</text>
    <text x="545" y="288" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#20231F">Agriculture · Local Govt</text>
    <text x="400" y="264" text-anchor="middle" font-family="Georgia, serif" font-size="15" fill="#20231F">Concurrent</text>
    <text x="400" y="284" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#20231F">Education · Forests</text>
    <text x="400" y="108" text-anchor="middle" font-family="monospace" font-size="11" fill="#20231F">SHARED JURISDICTION (GST COUNCIL + FINANCE COMMISSION)</text>
    <text x="60" y="438" font-family="sans-serif" font-size="12" fill="#77796F">Built to hold 28 states together through negotiation rather than rigid central command.</text>
  </g>
</svg>`,
  },
  {
    id: 'diagram-confirmation-bias',
    title: 'The Confirmation Bias Loop',
    topic: 'Cognitive Science — How Prior Beliefs Filter Reality',
    department: 'MIND.exe',
    description: 'Editorial cyclical diagram showing selective search, biased interpretation, and echo reinforcement.',
    svgMarkup: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 480" width="800" height="480">
  <g id="layer-backdrop" data-layer-name="Cream Canvas">
    <rect x="0" y="0" width="800" height="480" fill="#F4F0E6" />
    <rect x="20" y="20" width="760" height="440" fill="none" stroke="#20231F" stroke-width="1.2" opacity="0.22" />
  </g>
  <g id="layer-loop-nodes" data-layer-name="Cognitive Stage Cards">
    <rect x="70" y="140" width="190" height="100" fill="#CBBCE3" fill-opacity="0.40" stroke="#20231F" stroke-width="1.5" />
    <rect x="310" y="140" width="190" height="100" fill="#F0D68A" fill-opacity="0.42" stroke="#20231F" stroke-width="1.5" />
    <rect x="550" y="140" width="190" height="100" fill="#D9A9A0" fill-opacity="0.42" stroke="#20231F" stroke-width="1.5" />
    <rect x="240" y="305" width="320" height="90" fill="#A0B77A" fill-opacity="0.30" stroke="#20231F" stroke-width="1.5" />
  </g>
  <g id="layer-flow-arrows" data-layer-name="Feedback Connectors">
    <line x1="60" y1="92" x2="740" y2="92" stroke="#20231F" stroke-width="1" opacity="0.35" />
    <line x1="260" y1="190" x2="310" y2="190" stroke="#20231F" stroke-width="2" />
    <line x1="500" y1="190" x2="550" y2="190" stroke="#20231F" stroke-width="2" />
    <path d="M 645 240 L 645 350 L 560 350" fill="none" stroke="#A05238" stroke-width="2" stroke-dasharray="5 4" />
    <path d="M 240 350 L 165 350 L 165 240" fill="none" stroke="#A05238" stroke-width="2" stroke-dasharray="5 4" />
  </g>
  <g id="layer-copy" data-layer-name="Editable Cognitive Labels">
    <text x="60" y="64" font-family="Georgia, serif" font-size="26" fill="#20231F">Inside the Confirmation Bias Loop</text>
    <text x="60" y="84" font-family="monospace" font-size="11" fill="#77796F">GYAAN.EXE · FIG. 03 · WASON (1960) &amp; MOTIVATED REASONING</text>
    <text x="165" y="182" text-anchor="middle" font-family="Georgia, serif" font-size="17" fill="#20231F">1. Prior Belief</text>
    <text x="165" y="206" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#20231F">Intuitive hunch forms</text>
    <text x="405" y="182" text-anchor="middle" font-family="Georgia, serif" font-size="17" fill="#20231F">2. Selective Search</text>
    <text x="405" y="206" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#20231F">Seek validating clips</text>
    <text x="645" y="182" text-anchor="middle" font-family="Georgia, serif" font-size="17" fill="#20231F">3. Memory Filter</text>
    <text x="645" y="206" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#20231F">Discard counter-proof</text>
    <text x="400" y="344" text-anchor="middle" font-family="Georgia, serif" font-size="18" fill="#20231F">Circuit Breaker: Ask "What would prove me wrong?"</text>
    <text x="400" y="368" text-anchor="middle" font-family="monospace" font-size="11" fill="#4B602B">DELIBERATE FALSIFICATION INTERRUPTS THE LOOP</text>
  </g>
</svg>`,
  },
];

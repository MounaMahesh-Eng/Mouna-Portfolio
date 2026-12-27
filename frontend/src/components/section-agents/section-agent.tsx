import "./section-agent.css";

type Section = "about" | "skills" | "projects" | "ai-lab" | "research";

/** A small visual illustration, separate from the section's actual content. */
function Agent({ x, y, variant = "" }: { x: number; y: number; variant?: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className={`section-agent__robot ${variant}`}>
        <ellipse className="section-agent__shadow" cx="0" cy="46" rx="27" ry="6" />
        <path className="section-agent__limb" d="M-13 31 L-17 42 M13 31 L17 42" />
        <path className="section-agent__body" d="M-17 9 Q0 2 17 9 L15 29 Q0 36 -15 29 Z" />
        <path className="section-agent__limb section-agent__arm" d="M-16 14 L-27 23 L-31 17 M16 14 L28 21 L34 14" />
        <path className="section-agent__antenna" d="M0 -21 V-28" />
        <circle className="section-agent__accent" cy="-30" r="3" />
        <rect className="section-agent__head" x="-22" y="-22" width="44" height="30" rx="10" />
        <rect className="section-agent__face" x="-16" y="-16" width="32" height="17" rx="6" />
        <circle className="section-agent__eye" cx="-7" cy="-8" r="2" />
        <circle className="section-agent__eye" cx="7" cy="-8" r="2" />
        <circle className="section-agent__accent" cy="19" r="3" />
      </g>
    </g>
  );
}

function Illustration({ section }: { section: Section }) {
  switch (section) {
    case "about":
      return (
        <>
          <g className="section-agent__float">
            <rect className="section-agent__panel" x="143" y="33" width="122" height="103" rx="11" />
            <circle className="section-agent__soft" cx="174" cy="68" r="18" />
            <circle className="section-agent__accent" cx="174" cy="64" r="6" />
            <path className="section-agent__accent" d="M163 77 Q174 66 185 77" />
            <path className="section-agent__line" d="M202 59 H246 M202 68 H237 M158 104 H247 M158 114 H229" />
          </g>
          <Agent x={110} y={121} />
          <path className="section-agent__spark" d="M273 45 v10 M268 50 h10 M113 54 v8 M109 58 h8" />
        </>
      );
    case "skills":
      return (
        <>
          <g className="section-agent__float">
            <rect className="section-agent__panel" x="149" y="41" width="40" height="40" rx="9" />
            <rect className="section-agent__panel" x="196" y="41" width="40" height="40" rx="9" />
            <rect className="section-agent__panel" x="243" y="41" width="40" height="40" rx="9" />
            <rect className="section-agent__panel" x="173" y="88" width="40" height="40" rx="9" />
            <rect className="section-agent__panel" x="220" y="88" width="40" height="40" rx="9" />
            <path className="section-agent__symbol" d="m169 54 -6 7 6 7 m2 -14 6 7 -6 7 M205 61 h22 M216 50 v22 M254 53 l18 17 m0 -17 -18 17 M184 108 h17 m-8 -8 v16 M230 108 l6 6 13 -14" />
          </g>
          <Agent x={105} y={122} />
          <path className="section-agent__spark" d="M290 100 v10 M285 105 h10" />
        </>
      );
    case "projects":
      return (
        <>
          <g className="section-agent__float">
            <rect className="section-agent__panel" x="140" y="34" width="142" height="103" rx="10" />
            <path className="section-agent__line" d="M141 56 H281" />
            <circle className="section-agent__accent" cx="153" cy="45" r="2" />
            <circle className="section-agent__accent" cx="162" cy="45" r="2" />
            <circle className="section-agent__accent" cx="171" cy="45" r="2" />
            <rect className="section-agent__soft" x="154" y="68" width="46" height="47" rx="5" />
            <path className="section-agent__symbol" d="m168 82 -6 7 6 7 m15 -14 6 7 -6 7 m-6 -16 -4 18" />
            <path className="section-agent__line" d="M212 75 H266 M212 86 H256 M212 97 H263 M212 108 H245" />
          </g>
          <Agent x={100} y={122} />
          <path className="section-agent__spark" d="M288 28 v10 M283 33 h10" />
        </>
      );
    case "ai-lab":
      return (
        <>
          <g className="section-agent__float">
            <path className="section-agent__network" d="M170 52 L221 43 L266 66 L236 100 L185 113 L157 83 Z M170 52 L185 113 M170 52 L236 100 M221 43 L185 113 M221 43 L236 100 M157 83 L266 66" />
            <circle className="section-agent__node" cx="170" cy="52" r="7" />
            <circle className="section-agent__node" cx="221" cy="43" r="8" />
            <circle className="section-agent__node" cx="266" cy="66" r="7" />
            <circle className="section-agent__node" cx="236" cy="100" r="8" />
            <circle className="section-agent__node" cx="185" cy="113" r="7" />
            <circle className="section-agent__node" cx="157" cy="83" r="6" />
          </g>
          <Agent x={102} y={122} />
          <path className="section-agent__spark" d="M284 99 v10 M279 104 h10 M143 35 v8 M139 39 h8" />
        </>
      );
    case "research":
      return (
        <>
          <g className="section-agent__float">
            <rect className="section-agent__panel" x="154" y="35" width="105" height="101" rx="10" />
            <path className="section-agent__line" d="M169 54 H241 M169 64 H225 M169 74 H238" />
            <path className="section-agent__chart" d="M169 117 L185 103 L198 108 L213 88 L228 95 L244 82" />
            <circle className="section-agent__accent" cx="244" cy="82" r="3" />
            <circle className="section-agent__lens" cx="253" cy="95" r="24" />
            <path className="section-agent__lens-handle" d="M270 112 L284 126" />
          </g>
          <Agent x={108} y={122} />
          <path className="section-agent__spark" d="M283 47 v10 M278 52 h10" />
        </>
      );
  }
}

export function SectionAgent({ section }: { section: Section }) {
  return (
    <div className={`section-agent section-agent--${section}`} aria-hidden="true">
      <svg className="section-agent__scene" viewBox="0 0 360 200" focusable="false">
        <ellipse className="section-agent__orbit section-agent__orbit--outer" cx="186" cy="102" rx="145" ry="78" />
        <ellipse className="section-agent__orbit" cx="186" cy="102" rx="125" ry="65" />
        <path className="section-agent__floor" d="M42 161 Q180 130 318 161 Q180 196 42 161Z" />
        <path className="section-agent__floor-grid" d="M84 155 L130 177 M132 147 L155 182 M181 144 V185 M230 147 L207 182 M278 155 L232 177 M63 161 Q180 143 297 161 M82 170 Q180 155 278 170" />
        <Illustration section={section} />
      </svg>
    </div>
  );
}

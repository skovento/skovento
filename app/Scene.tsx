import type { CSSProperties, ReactNode } from "react";

/** `i` sets when a part enters. Keyframes live in app/scenes.css. */
const at = (i: number, extra?: Record<string, string>) =>
  ({ "--i": i, ...extra }) as CSSProperties;

const Window = ({ children }: { children?: ReactNode }) => (
  <>
    <rect className="pane pop" x="40" y="28" width="240" height="164" rx="16" />
    <path className="rule draw" d="M40 58h240" pathLength="1" style={at(2)} />
    {[58, 72, 86].map((x, i) => (
      <circle
        key={x}
        className="hot pop"
        cx={x}
        cy="43"
        r="4"
        style={at(3 + i)}
      />
    ))}
    {children}
  </>
);
const Line = ({
  x,
  y,
  w,
  i,
  hot,
}: {
  x: number;
  y: number;
  w: number;
  i: number;
  hot?: boolean;
}) => (
  <rect
    className={(hot ? "hot" : "ink") + " grow"}
    x={x}
    y={y}
    width={w}
    height="8"
    rx="4"
    style={at(i)}
  />
);
const Cursor = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle className="ripple" r="16" />
    <path
      className="solid cursor"
      d="M0 0 5 21l5-7 8-2Z"
      strokeLinejoin="round"
    />
  </g>
);
const Tick = ({ x, y, i }: { x: number; y: number; i: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle className="hot pop" r="10" style={at(i)} />
    <path
      className="mark draw"
      d="m-4.5 0 3.5 3.5 6-7"
      pathLength="1"
      style={at(i + 2)}
    />
  </g>
);

const scenes = {
  // A page assembles itself, then someone presses the button.
  browser: (
    <Window>
      <rect
        className="soft pop"
        x="58"
        y="76"
        width="92"
        height="98"
        rx="10"
        style={at(5)}
      />
      <path
        className="stroke draw"
        d="m66 158 24-32 18 20 14-16 20 28"
        pathLength="1"
        style={at(8)}
      />
      <circle className="hot pop" cx="126" cy="98" r="8" style={at(9)} />
      <Line x={168} y={84} w={88} i={6} />
      <Line x={168} y={102} w={64} i={7} />
      <rect
        className="hot pop"
        x="168"
        y="132"
        width="76"
        height="28"
        rx="14"
        style={at(10)}
      />
      <Cursor x={222} y={150} />
    </Window>
  ),
  landing: (
    <Window>
      <Line x={100} y={80} w={120} i={5} />
      <Line x={118} y={98} w={84} i={6} />
      <rect
        className="hot pop"
        x="102"
        y="122"
        width="116"
        height="40"
        rx="20"
        style={at(8)}
      />
      <Cursor x={176} y={144} />
    </Window>
  ),
  store: (
    <Window>
      {[58, 128, 198].map((x, i) => (
        <g key={x} className="rise" style={at(5 + i * 2)}>
          <rect className="soft" x={x} y="76" width="58" height="66" rx="10" />
          <rect className="ink" x={x} y="152" width="36" height="7" rx="3.5" />
        </g>
      ))}
      <rect
        className="hot toCart"
        x="146"
        y="96"
        width="24"
        height="24"
        rx="7"
      />
      <g className="pop" style={at(4)}>
        <circle className="solid" cx="270" cy="40" r="23" />
        <path className="mark" d="M259 33h4l4 13h11l3-9h-16" />
      </g>
    </Window>
  ),
  gallery: (
    <>
      {[
        [34, 50, 84, 120],
        [128, 30, 84, 74],
        [128, 114, 84, 76],
        [222, 50, 64, 120],
      ].map(([x, y, width, height], i) => (
        <rect
          key={i}
          className={(i === 1 ? "hot" : "pane") + " tile"}
          {...{ x, y, width, height }}
          rx="14"
          style={at(i * 3)}
        />
      ))}
      <circle
        className="stroke draw"
        cx="76"
        cy="92"
        r="16"
        pathLength="1"
        style={at(6)}
      />
      <path
        className="stroke draw"
        d="M48 146q28-34 56 0"
        pathLength="1"
        style={at(8)}
      />
      <path
        className="stroke draw"
        d="m140 176 20-28 16 16 12-12 12 24"
        pathLength="1"
        style={at(9)}
      />
    </>
  ),
  // Work arrives, branches and completes without anyone carrying it.
  flow: (
    <>
      <path
        className="stroke draw"
        d="M82 110h56M182 110c30 0 20-58 52-58M182 110h52M182 110c30 0 20 58 52 58"
        pathLength="1"
        style={at(3)}
      />
      <path
        className="packet"
        d="M82 110h56M182 110c30 0 20-58 52-58"
        pathLength="1"
      />
      <path
        className="packet late"
        d="M82 110h56M182 110c30 0 20 58 52 58"
        pathLength="1"
      />
      <rect className="pane pop" x="34" y="86" width="48" height="48" rx="14" />
      <Line x={45} y={101} w={26} i={4} />
      <Line x={45} y={114} w={16} i={5} />
      <g className="pop" style={at(4)}>
        <rect className="hot" x="134" y="84" width="52" height="52" rx="26" />
        <path
          className="mark spin"
          d="M160 99v22m-11-11h22m-19-8 16 16m0-16-16 16"
        />
      </g>
      {[52, 110, 168].map((y, i) => (
        <g key={y}>
          <rect
            className="pane pop"
            x="234"
            y={y - 20}
            width="52"
            height="40"
            rx="12"
            style={at(7 + i)}
          />
          <Tick x={260} y={y} i={9 + i * 2} />
        </g>
      ))}
    </>
  ),
  phone: (
    <>
      <g className="tiltLeft">
        <rect
          className="pane pop"
          x="60"
          y="40"
          width="84"
          height="150"
          rx="18"
        />
        <rect
          className="soft pop"
          x="72"
          y="62"
          width="60"
          height="50"
          rx="10"
          style={at(4)}
        />
        <Line x={72} y={124} w={60} i={5} />
        <Line x={72} y={140} w={38} i={6} />
      </g>
      <rect
        className="solid pop"
        x="142"
        y="20"
        width="102"
        height="180"
        rx="22"
        style={at(3)}
      />
      {[46, 82, 118].map((y, i) => (
        <rect
          key={y}
          className={(i === 0 ? "hot" : "onSolid") + " slideIn"}
          x="154"
          y={y}
          width="78"
          height="28"
          rx="9"
          style={at(6 + i * 2)}
        />
      ))}
      <circle className="hot beat" cx="193" cy="172" r="11" />
    </>
  ),
  // One result climbs past the others.
  rank: (
    <>
      <rect
        className="pane pop"
        x="40"
        y="20"
        width="240"
        height="38"
        rx="19"
      />
      <circle
        className="stroke draw"
        cx="62"
        cy="38"
        r="7"
        pathLength="1"
        style={at(2)}
      />
      <path
        className="stroke draw"
        d="m67 43 6 6"
        pathLength="1"
        style={at(3)}
      />
      <Line x={86} y={35} w={104} i={4} />
      {[0, 1].map((n) => (
        <g key={n} className="stepDown" style={at(n)}>
          <rect
            className="pane"
            x="40"
            y={72 + n * 44}
            width="240"
            height="36"
            rx="11"
          />
          <rect
            className="ink"
            x="58"
            y={86 + n * 44}
            width={120 - n * 26}
            height="8"
            rx="4"
          />
        </g>
      ))}
      <g className="climb">
        <rect className="hot" x="40" y="72" width="240" height="36" rx="11" />
        <rect className="onHot" x="58" y="86" width="140" height="8" rx="4" />
        <path className="mark" d="m252 97 8-9 8 9" />
      </g>
    </>
  ),
  page: (
    <>
      <rect
        className="pane pop"
        x="76"
        y="22"
        width="168"
        height="176"
        rx="16"
      />
      <Line x={96} y={46} w={112} i={3} hot />
      {[72, 88, 104, 132, 148, 164].map((y, i) => (
        <Line
          key={y}
          x={96}
          y={y}
          w={[126, 118, 78, 126, 104, 60][i]}
          i={5 + i}
        />
      ))}
      <rect
        className="hot caret"
        x="164"
        y="160"
        width="4"
        height="16"
        rx="2"
      />
    </>
  ),
  checks: (
    <>
      <path className="track" d="M60 150a62 62 0 0 1 124 0" />
      <path className="gauge" d="M60 150a62 62 0 0 1 124 0" pathLength="1" />
      <path className="stroke needle" d="M122 150V104" />
      <circle className="solid" cx="122" cy="150" r="8" />
      {[62, 104, 146].map((y, i) => (
        <g key={y}>
          <Tick x={218} y={y} i={4 + i * 3} />
          <Line x={238} y={y - 4} w={[46, 34, 42][i]} i={5 + i * 3} />
        </g>
      ))}
    </>
  ),
  network: (
    <>
      {[
        "M160 110 72 54",
        "M160 110 62 150",
        "M160 110 246 48",
        "M160 110 262 132",
        "M160 110 172 190",
      ].map((d, i) => (
        <g key={d}>
          <path
            className="stroke draw"
            d={d}
            pathLength="1"
            style={at(2 + i)}
          />
          <path
            className={i % 2 ? "packet" : "packet late"}
            d={d}
            pathLength="1"
          />
        </g>
      ))}
      {[
        [72, 54, 17],
        [62, 150, 21],
        [246, 48, 21],
        [262, 132, 16],
        [172, 190, 13],
      ].map(([cx, cy, r], i) => (
        <circle
          key={i}
          className="pane pop"
          {...{ cx, cy, r }}
          style={at(4 + i)}
        />
      ))}
      <circle className="hot beat" cx="160" cy="110" r="30" />
      <path className="mark" d="m148 110 8 8 15-16" />
    </>
  ),
  redirect: (
    <>
      <rect
        className="pane pop"
        x="30"
        y="56"
        width="92"
        height="108"
        rx="14"
      />
      <Line x={46} y={78} w={54} i={2} />
      <Line x={46} y={96} w={38} i={3} />
      <rect
        className="solid pop"
        x="198"
        y="56"
        width="92"
        height="108"
        rx="14"
        style={at(4)}
      />
      <rect
        className="hot pop"
        x="214"
        y="74"
        width="60"
        height="40"
        rx="9"
        style={at(6)}
      />
      <rect
        className="onSolid grow"
        x="214"
        y="128"
        width="44"
        height="8"
        rx="4"
        style={at(7)}
      />
      <path
        className="stroke draw"
        d="M122 92C150 40 170 40 198 84"
        pathLength="1"
        style={at(6)}
      />
      <path
        className="packet"
        d="M122 92C150 40 170 40 198 84"
        pathLength="1"
      />
      <path
        className="packet late"
        d="M122 130c28 52 48 52 76 8"
        pathLength="1"
      />
      <path
        className="stroke draw"
        d="M122 130c28 52 48 52 76 8"
        pathLength="1"
        style={at(7)}
      />
    </>
  ),
  target: (
    <>
      {[80, 54, 28].map((r, i) => (
        <circle
          key={r}
          className={(i === 1 ? "hot" : "pane") + " pop"}
          cx="160"
          cy="110"
          r={r}
          style={at(i * 2)}
        />
      ))}
      <g className="dart">
        <path className="bold" d="m160 110 70-62" />
        <path className="solid" d="m226 52 4-24 16 14 22 3-20 18Z" />
      </g>
      <circle className="ripple big" cx="160" cy="110" r="28" />
    </>
  ),
  channels: (
    <>
      {[0, 60, 120, 180, 240, 300].map((angle, i) => (
        <g key={angle} transform={`rotate(${angle} 160 110)`}>
          <path
            className="stroke draw"
            d="M160 84V46"
            pathLength="1"
            style={at(2 + i)}
          />
          <path
            className={i % 2 ? "packet" : "packet late"}
            d="M160 84V46"
            pathLength="1"
          />
          <rect
            className={(i % 3 ? "pane" : "solid") + " pop"}
            x="143"
            y="16"
            width="34"
            height="30"
            rx="10"
            style={at(4 + i)}
          />
        </g>
      ))}
      <circle className="hot beat" cx="160" cy="110" r="26" />
      <path className="mark" d="m150 118 7-9 6 5 8-12" />
    </>
  ),
  loop: (
    <>
      <circle className="stroke dashes" cx="160" cy="110" r="74" />
      <rect
        className="pane pop"
        x="116"
        y="72"
        width="88"
        height="76"
        rx="16"
      />
      <Line x={132} y={92} w={56} i={4} />
      <rect
        className="hot pop"
        x="132"
        y="112"
        width="40"
        height="18"
        rx="9"
        style={at(6)}
      />
      <g className="orbit">
        <circle className="solid" cx="160" cy="36" r="17" />
        <circle className="onSolid" cx="160" cy="31" r="5" />
        <path className="onSolid" d="M151 45q9-12 18 0Z" />
      </g>
    </>
  ),
  video: (
    <>
      <rect
        className="solid pop"
        x="44"
        y="32"
        width="232"
        height="140"
        rx="18"
      />
      <circle className="hot beat" cx="160" cy="98" r="30" />
      <path className="mark fill" d="m152 84 22 14-22 14Z" />
      <rect
        className="onSolid faint"
        x="64"
        y="150"
        width="192"
        height="6"
        rx="3"
      />
      <rect
        className="hot playhead"
        x="64"
        y="150"
        width="192"
        height="6"
        rx="3"
      />
      <Line x={44} y={186} w={110} i={6} />
    </>
  ),
  map: (
    <>
      <rect
        className="pane pop"
        x="40"
        y="34"
        width="240"
        height="152"
        rx="18"
      />
      <path
        className="stroke faint draw"
        d="M40 84h240M110 34v152M206 34 170 186M40 142h240"
        pathLength="1"
        style={at(2)}
      />
      <path className="packet slow" d="M62 170 110 142v-58h84" pathLength="1" />
      <ellipse className="ripple big" cx="198" cy="106" rx="20" ry="9" />
      <g className="drop">
        <path className="hot" d="M198 106c-34-34-22-64 0-64s34 30 0 64Z" />
        <circle className="onHot" cx="198" cy="66" r="9" />
      </g>
    </>
  ),
  calendar: (
    <>
      <rect
        className="pane pop"
        x="56"
        y="26"
        width="208"
        height="168"
        rx="18"
      />
      <rect
        className="solid pop"
        x="56"
        y="26"
        width="208"
        height="34"
        rx="16"
        style={at(1)}
      />
      {Array.from({ length: 12 }, (_, i) => (
        <rect
          key={i}
          className={([1, 4, 6, 11].includes(i) ? "hot" : "soft") + " pop"}
          x={74 + (i % 4) * 45}
          y={74 + Math.floor(i / 4) * 38}
          width="36"
          height="28"
          rx="8"
          style={at(3 + i)}
        />
      ))}
    </>
  ),
  post: (
    <>
      <g className="tiltRight">
        <rect
          className="pane pop"
          x="146"
          y="34"
          width="112"
          height="150"
          rx="16"
        />
      </g>
      <rect
        className="pane solidPane pop"
        x="74"
        y="24"
        width="130"
        height="172"
        rx="18"
        style={at(3)}
      />
      <circle className="solid pop" cx="96" cy="46" r="10" style={at(5)} />
      <Line x={114} y={42} w={54} i={6} />
      <rect
        className="soft pop"
        x="88"
        y="66"
        width="102"
        height="82"
        rx="10"
        style={at(6)}
      />
      <path
        className="stroke draw"
        d="m96 138 26-34 20 20 14-14 26 28"
        pathLength="1"
        style={at(8)}
      />
      <path
        className="hot beat"
        d="M100 180c-22-16-8-28 0-18 8-10 22 2 0 18Z"
      />
      {[0, 1, 2].map((i) => (
        <path
          key={i}
          className="hot float"
          d="M214 176c-16-12-6-20 0-13 6-7 16 1 0 13Z"
          style={at(i)}
        />
      ))}
    </>
  ),
  chat: (
    <>
      <path
        className="pane pop"
        d="M58 34h132q16 0 16 16v28q0 16-16 16H86l-22 18V94q-22 0-22-16V50q0-16 16-16Z"
      />
      <Line x={62} y={54} w={120} i={3} />
      <Line x={62} y={70} w={76} i={4} />
      <path
        className="hot pop"
        d="M140 114h124q16 0 16 16v28q0 16-16 16v20l-22-20H140q-16 0-16-16v-28q0-16 16-16Z"
        style={at(7)}
      />
      {[178, 202, 226].map((x, i) => (
        <circle
          key={x}
          className="onHot typing"
          cx={x}
          cy="144"
          r="6"
          style={at(i)}
        />
      ))}
    </>
  ),
  plan: (
    <>
      <path
        className="stroke draw"
        d="M66 158c40 0 34-76 86-60s40-58 104-54"
        pathLength="1"
        style={at(2)}
      />
      <path
        className="packet slow"
        d="M66 158c40 0 34-76 86-60s40-58 104-54"
        pathLength="1"
      />
      {[
        [66, 158],
        [152, 98],
      ].map(([cx, cy], i) => (
        <circle
          key={cx}
          className="pane pop"
          {...{ cx, cy }}
          r="17"
          style={at(3 + i * 3)}
        />
      ))}
      <path
        className="stroke draw"
        d="M256 78V24"
        pathLength="1"
        style={at(9)}
      />
      <path className="hot flag" d="M256 26h40l-10 13 10 13h-40Z" />
    </>
  ),
} as const;

export type SceneName = keyof typeof scenes;

/** A small looping illustration. It is decorative: the text beside it says the same. */
export function Scene({ name }: { name: SceneName }) {
  return (
    <svg className="scene" viewBox="0 0 320 220" aria-hidden="true">
      {scenes[name]}
    </svg>
  );
}

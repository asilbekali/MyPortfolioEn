import type { ReactNode } from "react";
import type { SketchName } from "@/lib/sketches";

/** Small moving drawings in ink. lib/sketches.ts chooses one by the words of an experiment. */
export default function Sketch({ kind, words }: { kind: SketchName; words: string[] }) {
  return (
    <svg className={`sketch sketch-${kind}`} viewBox="0 0 400 260" aria-hidden="true">
      {drawings[kind](words)}
    </svg>
  );
}

const drawings: Record<SketchName, (words: string[]) => ReactNode> = {
  generator: () => (
    <>
      <path d="M52 226h296M72 226v-16h256v16" />
      <path d="M232 210v-92M318 210v-92" />
      <circle cx="232" cy="104" r="15" />
      <circle cx="318" cy="104" r="15" />
      <path d="M128 210l-10-78M118 132l-10 78" />
      <g className="turn">
        <circle cx="118" cy="128" r="58" />
        <circle cx="118" cy="128" r="48" />
        <path d="M118 80v96M70 128h96M84 94l68 68M152 94l-68 68" />
      </g>
      <circle className="fill" cx="118" cy="128" r="7" />
      <path d="M176 140c24 10 36 30 56 34" strokeDasharray="6 7" />
      <path className="red zap zap-1" d="M248 102l12-13 8 20 10-17 8 15 16-5" />
      <path className="red zap zap-2" d="M248 106l9 10 11-22 9 19 11-12 14 4" />
    </>
  ),
  robot: () => (
    <>
      <path d="M30 218h340" />
      <path d="M310 218v-62h46v62M310 156l12-12h46l-12 12M356 218l12-12v-62" />
      <g className="drive">
        <g className="red">
          <path className="wave wave-1" d="M134 138q12 16 0 32" />
          <path className="wave wave-2" d="M148 130q18 24 0 48" />
          <path className="wave wave-3" d="M162 122q24 32 0 64" />
        </g>
        <path d="M44 196v-36h74v36ZM58 160v-22h40v22M78 138v-20" />
        <circle className="fill" cx="78" cy="113" r="5" />
        <path d="M118 148v12" />
        <circle cx="60" cy="204" r="14" />
        <circle cx="102" cy="204" r="14" />
        <path className="wheel" style={{ transformOrigin: "60px 204px" }} d="M60 194v20M50 204h20" />
        <path className="wheel" style={{ transformOrigin: "102px 204px" }} d="M102 194v20M92 204h20" />
      </g>
    </>
  ),
  voices: () => (
    <>
      {[
        [62, 64],
        [44, 140],
        [72, 212],
      ].map(([x, y]) => (
        <g key={y}>
          <circle cx={x} cy={y} r="25" />
          <circle className="fill" cx={x + 6} cy={y - 7} r="2.500" />
          <ellipse className="mouth" cx={x + 13} cy={y + 8} rx="6" ry="6" />
        </g>
      ))}
      <g className="red">
        {[26, 54, 86, 40, 104, 66, 92, 44, 70, 30, 50, 22].map((h, n) => (
          <path key={n} className="bar" style={{ animationDelay: `${(n % 5) * -0.23}s` }} d={`M${122 + n * 12} ${136 - h / 2}v${h}`} />
        ))}
      </g>
      <path d="M284 84h86v104h-86ZM312 84v-18M342 84v-18M300 188v18M354 188v18" />
      <path d="M306 160h42M306 170h42" />
      <circle className="fill blink" cx="312" cy="124" r="5" />
      <circle className="fill blink" cx="342" cy="124" r="5" />
    </>
  ),
  face: () => (
    <>
      <g className="aura red">
        <ellipse cx="200" cy="132" rx="82" ry="102" />
        <ellipse cx="200" cy="132" rx="82" ry="102" />
        <ellipse cx="200" cy="132" rx="82" ry="102" />
      </g>
      <g className="look">
        <path d="M200 52c40 0 58 30 56 72-2 48-26 84-56 84s-54-36-56-84c-2-42 16-72 56-72Z" />
        <path d="M146 104c20-6 30-22 34-38 18 22 46 32 76 34" />
        <circle className="fill blink" cx="178" cy="130" r="4.500" />
        <circle className="fill blink" cx="224" cy="130" r="4.500" />
        <path d="M201 132l-7 24h12M182 178q20 12 38 0" />
        <path className="red" d="M122 60V36h26M252 36h26v24M278 204v24h-26M148 228h-26v-24" />
      </g>
    </>
  ),
  words: ([start, ...guesses]) => (
    <>
      <text x="34" y="62">
        {start}
      </text>
      <path className="red caret" d="M36 82h132" />
      {guesses.map((g, n) => (
        <g key={g}>
          <text x="34" y={134 + n * 44} className="guess">
            {g}
          </text>
          <rect x="150" y={114 + n * 44} width="216" height="24" rx="2" />
          <rect className="chance" x="150" y={114 + n * 44} width={[178, 74, 34][n]} height="24" rx="2" style={{ animationDelay: `${n * 0.18}s` }} />
        </g>
      ))}
    </>
  ),
  neurons: () => {
    const layers = [
      [70, [70, 130, 190]],
      [200, [44, 102, 160, 218]],
      [330, [100, 162]],
    ] as const;
    return (
      <>
        {layers.slice(0, 2).flatMap(([x, ys], n) =>
          ys.flatMap((y) =>
            layers[n + 1][1].map((y2) => (
              <g key={`${x}${y}${y2}`}>
                <path className="thin" d={`M${x + 16} ${y}L${layers[n + 1][0] - 16} ${y2}`} />
                <path className="red pulse" pathLength={1} style={{ animationDelay: `${n * 0.7 + ((y + y2) % 5) * 0.09}s` }} d={`M${x + 16} ${y}L${layers[n + 1][0] - 16} ${y2}`} />
              </g>
            )),
          ),
        )}
        {layers.flatMap(([x, ys], n) => ys.map((y) => <circle key={`${x}${y}`} className="cell" style={{ animationDelay: `${n * 0.7}s` }} cx={x} cy={y} r="16" />))}
      </>
    );
  },
  chat: () => (
    <>
      {[
        ["M40 30h190q12 0 12 12v34q0 12-12 12H74l-22 18v-18H40q-12 0-12-12V42q0-12 12-12Z", "M52 52h150M52 68h92"],
        ["M180 112h180q12 0 12 12v24q0 12-12 12h-10v18l-22-18H180q-12 0-12-12v-24q0-12 12-12Z", "M194 136h128"],
        ["M40 184h130q12 0 12 12v26q0 12-12 12H40q-12 0-12-12v-26q0-12 12-12Z", ""],
      ].map(([box, lines], n) => (
        <g key={box} className={`bubble ${n === 1 ? "red" : ""}`} style={{ animationDelay: `${n * 1.1}s` }}>
          <path d={box} />
          <path d={lines} />
          {n === 2 && [72, 105, 138].map((x, k) => <circle key={x} className="fill dot" style={{ animationDelay: `${k * 0.18}s` }} cx={x} cy="209" r="5" />)}
        </g>
      ))}
    </>
  ),
  phone: () => (
    <>
      <rect x="140" y="14" width="120" height="232" rx="18" />
      <path d="M184 30h32M180 232h40" />
      {[54, 108, 162].map((y, n) => (
        <g key={y} className="bubble" style={{ animationDelay: `${n * 0.8}s` }}>
          <rect x="154" y={y} width="92" height="42" rx="6" />
          <circle className="red" cx="174" cy={y + 21} r="9" />
          <path d={`M194 ${y + 15}h38M194 ${y + 28}h24`} />
        </g>
      ))}
      <path className="red wave wave-1" d="M278 92q18 38 0 76" />
      <path className="red wave wave-2" d="M298 78q26 52 0 104" />
      <path className="red wave wave-1" d="M122 92q-18 38 0 76" />
      <path className="red wave wave-2" d="M102 78q-26 52 0 104" />
    </>
  ),
  web: () => (
    <>
      <rect x="40" y="30" width="320" height="200" rx="10" />
      <path d="M40 66h320M58 48h1M76 48h1M94 48h1" />
      <rect className="bubble" x="62" y="88" width="120" height="74" rx="4" />
      {["M204 96h130", "M204 118h96", "M204 140h116", "M62 184h272", "M62 206h190"].map((d, n) => (
        <path key={d} className="write" pathLength={1} style={{ animationDelay: `${0.5 + n * 0.35}s` }} d={d} />
      ))}
      <path className="red pointer" d="M0 0v34l9-8 6 14 8-4-6-13h12Z" />
    </>
  ),
  network: () => (
    <>
      {[
        [70, 56],
        [330, 62],
        [56, 196],
        [342, 200],
        [204, 30],
      ].map(([x, y], n) => (
        <g key={`${x}${y}`}>
          <path className="thin" d={`M${x} ${y}L200 134`} />
          <path className="red pulse" pathLength={1} style={{ animationDelay: `${n * 0.45}s` }} d={n % 2 ? `M${x} ${y}L200 134` : `M200 134L${x} ${y}`} />
          <circle className="paper" cx={x} cy={y} r="20" />
        </g>
      ))}
      <rect className="paper" x="164" y="100" width="72" height="68" rx="6" />
      <path d="M164 122h72M164 145h72" />
      <circle className="fill blink" cx="178" cy="111" r="3" />
      <circle className="fill blink" cx="178" cy="133" r="3" />
      <circle className="fill blink" cx="178" cy="156" r="3" />
    </>
  ),
  chart: () => (
    <>
      <path d="M50 24v200h310" />
      {[60, 96, 78, 132, 164].map((h, n) => (
        <rect key={h} className="grow" style={{ animationDelay: `${n * 0.16}s` }} x={76 + n * 56} y={224 - h} width="32" height={h} />
      ))}
      <path className="red write" pathLength={1} style={{ animationDelay: "1s" }} d="M70 150L148 112 204 126 262 72 340 38M316 36l26 1-6 25" />
    </>
  ),
  code: ([, why]) => (
    <>
      <rect x="40" y="26" width="320" height="208" rx="10" />
      <path d="M40 60h320M58 43h1M76 43h1M94 43h1" />
      {[
        ["M70 90h60", "M142 90h90"],
        ["M96 118h44", "M152 118h120"],
        ["M96 146h110", "M218 146h40"],
        ["M70 174h36", ""],
      ].map(([a, b], n) => (
        <g key={a}>
          <path className="red write" pathLength={1} style={{ animationDelay: `${n * 0.6}s` }} d={a} />
          <path className="write" pathLength={1} style={{ animationDelay: `${n * 0.6 + 0.25}s` }} d={b} />
        </g>
      ))}
      <text x="70" y="218" className="guess">
        {`> ${why}?`}
      </text>
      <path className="red caret" d={`M${110 + why.length * 15} 196v24`} />
    </>
  ),
  rocket: () => (
    <>
      {[70, 128, 290, 340].map((x, n) => (
        <path key={x} className="fall" style={{ animationDelay: `${n * -0.37}s` }} d={`M${x} ${30 + n * 22}v36`} />
      ))}
      <g className="shake">
        <path className="paper" d="M200 22c30 28 40 66 40 104v44h-80v-44c0-38 10-76 40-104Z" />
        <circle cx="200" cy="96" r="17" />
        <path d="M160 128l-28 34v34l28-26M240 128l28 34v34l-28-26M180 170v12h40v-12" />
        <path className="red flame" d="M182 184q-6 30 18 58 24-28 18-58M194 186q-2 16 6 28 8-12 6-28" />
      </g>
    </>
  ),
  map: () => (
    <>
      <path d="M40 54l106-26 108 26 106-26v180l-106 26-108-26-106 26ZM146 28v180M254 54v180" />
      <path className="red route" d="M84 184c40-10 22-62 70-64s46 44 82 26 20-34 52-44" />
      <circle className="fill" cx="84" cy="184" r="7" />
      <g className="pin">
        <path className="paper" d="M288 104c-24-30-28-40-28-52a28 28 0 0 1 56 0c0 12-4 22-28 52Z" />
        <circle className="red" cx="288" cy="52" r="10" />
      </g>
    </>
  ),
  money: () => (
    <>
      <path d="M40 226h320" />
      {[
        [92, 2],
        [200, 4],
        [308, 6],
      ].map(([x, count], c) =>
        Array.from({ length: count }, (_, n) => (
          <g key={`${x}${n}`} className={`coin ${n === count - 1 ? "red" : ""}`} style={{ animationDelay: `${(c * 2 + n) * 0.2}s` }}>
            <path className="paper" d={`M${x - 36} ${212 - n * 24}v-10a36 11 0 0 1 72 0v10a36 11 0 0 1-72 0Z`} />
            <path d={`M${x - 36} ${202 - n * 24}a36 11 0 0 0 72 0`} />
          </g>
        )),
      )}
    </>
  ),
  lock: () => (
    <>
      <path className="shackle" d="M156 122V84a44 44 0 0 1 88 0v38" />
      <rect className="paper" x="130" y="120" width="140" height="108" rx="12" />
      <circle className="fill" cx="200" cy="164" r="10" />
      <path d="M200 170v26" />
      <path className="red wave wave-1" d="M108 142q-20 32 0 64M292 142q20 32 0 64" />
      <path className="red wave wave-2" d="M86 128q-30 46 0 92M314 128q30 46 0 92" />
    </>
  ),
  game: () => (
    <>
      <rect x="40" y="26" width="320" height="208" rx="8" />
      <path d="M200 40v180" strokeDasharray="4 14" />
      <path className="paddle paddle-1" d="M66 96v56" />
      <path className="paddle paddle-2" d="M334 96v56" />
      <circle className="ball" cx="0" cy="0" r="8" />
    </>
  ),
  plant: () => (
    <>
      <path d="M150 174h100l-12 62h-76ZM140 154h120v20H140Z" />
      <path className="write" pathLength={1} d="M200 154c-4-40 6-70 0-112" />
      {["M200 124c-44 4-58-20-60-42 34-2 58 12 60 42Z", "M201 96c40 2 54-20 56-40-32-2-54 12-56 40Z", "M200 62c-22-2-30-18-28-34 20 2 30 14 28 34Z"].map((d, n) => (
        <path key={d} className="leaf" style={{ animationDelay: `${0.7 + n * 0.45}s` }} d={d} />
      ))}
      {[96, 308, 330].map((x, n) => (
        <path key={x} className="red fall" style={{ animationDelay: `${n * -0.5}s` }} d={`M${x} ${40 + n * 20}c-7 12-9 20 0 22 9-2 7-10 0-22Z`} />
      ))}
    </>
  ),
  flask: () => (
    <>
      <path d="M170 24h60M180 24v72L112 212q-8 22 16 22h144q24 0 16-22L220 96V24" />
      <path className="red" d="M138 168q16-10 31 0t31 0 31 0 31 0" />
      {[
        [170, 212, 9],
        [206, 218, 6],
        [232, 208, 11],
        [192, 200, 5],
      ].map(([x, y, r], n) => (
        <circle key={x} className="red rise" style={{ animationDelay: `${n * -0.7}s` }} cx={x} cy={y} r={r} />
      ))}
    </>
  ),
  gears: () => (
    <>
      {[
        [148, 112, 58, 10, "turn"],
        [262, 168, 40, 7, "turn back"],
      ].map(([x, y, r, teeth, cls]) => (
        <g key={String(x)} className={String(cls)} style={{ transformOrigin: `${x}px ${y}px` }}>
          <circle cx={x} cy={y} r={r} />
          <circle className={cls === "turn" ? "" : "red"} cx={x} cy={y} r={Number(r) * 0.36} />
          {Array.from({ length: Number(teeth) }, (_, n) => (
            <path key={n} transform={`rotate(${(360 / Number(teeth)) * n} ${x} ${y})`} d={`M${Number(x) - 9} ${Number(y) - Number(r)}l3-15h12l3 15`} />
          ))}
        </g>
      ))}
    </>
  ),
  bulb: () => (
    <>
      <path className="glass" d="M200 34a62 62 0 0 1 36 112c-8 8-10 16-10 28h-52c0-12-2-20-10-28a62 62 0 0 1 36-112Z" />
      <path d="M176 188h48M180 204h40M190 220h20" />
      <path className="red" d="M186 174v-44l-12-18 14 8 12-10 12 10 14-8-12 18v44" />
      <g className="red rays">
        {[-90, -58, -26, 6, 174, 206, 238].map((a) => (
          <path key={a} d="M284 96h30" transform={`rotate(${a} 200 96)`} />
        ))}
      </g>
    </>
  ),
};

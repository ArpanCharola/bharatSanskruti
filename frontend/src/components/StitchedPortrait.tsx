import type { CSSProperties, ReactNode } from "react";
import { DYE, WEAVES } from "@/lib/cloth";

const { chuna, kajal, neel, rani, haldi, kesar, manjistha, mor, aasmani } = DYE;
const WOOD = "#8a4b22";

type Who = "arpan" | "krish";
const LOOK = {
  arpan: { ground: haldi, skin: "#b87446", shade: "#a0602f", hair: "#2a1a17", coat: WEAVES.bandhani({ g: neel, a: chuna, b: haldi, c: chuna }), trim: manjistha, wave: 1 },
  krish: { ground: aasmani, skin: "#a5683f", shade: "#8d552e", hair: "#17151f", coat: WEAVES.bandhani({ g: kajal, a: aasmani, b: rani, c: chuna }), trim: kesar, wave: -1 },
} as const;

/** The scalloped window of a haveli. */
const ARCH = "M62 634V292A58 58 0 0 1 92 190A60 60 0 0 1 164 110A58 58 0 0 1 240 68Q276 58 300 22Q324 58 360 68A58 58 0 0 1 436 110A60 60 0 0 1 508 190A58 58 0 0 1 538 292V634Z";
const TORSO = "M128 640C126 520 150 452 246 412Q300 440 354 412C450 452 474 520 472 640Z";
const FACE = "M222 236C222 160 378 160 378 236C380 318 352 374 300 374C248 374 220 318 222 236Z";

const delay = (s: number, extra = 0) => ({ "--at": `${s}s`, "--d": `${extra}s` }) as CSSProperties;

/** One piece of cloth: a dark cut edge, the cloth, and white running stitch just inside. */
function Piece({ d, fill, stitch = chuna, w = 2.2 }: { d: string; fill: string; stitch?: string | null; w?: number }) {
  return (
    <>
      <path d={d} fill={fill} stroke={kajal} strokeWidth="5" strokeLinejoin="round" />
      {stitch && <path d={d} fill="none" stroke={stitch} strokeWidth={w} strokeDasharray="7 5" strokeLinejoin="round" />}
    </>
  );
}

/** A sewn-on group. The outer one sews in once; the inner one keeps moving. */
function Sew({ at, dx = 0, dy = 60, r = -8, o, children }: { at: number; dx?: number; dy?: number; r?: number; o: string; children: ReactNode }) {
  return (
    <g className="tp-sew" style={{ "--at": `${at}s`, "--dx": `${dx}px`, "--dy": `${dy}px`, "--r": `${r}deg`, transformOrigin: o } as CSSProperties}>
      {children}
    </g>
  );
}

/** Arpan's wheel: Kutch mirror work. Each mirror catches the light in turn. */
function Mirrors() {
  return (
    <g className="tp-wheel" style={{ transformOrigin: "300px 250px" }}>
      {Array.from({ length: 14 }, (_, k) => (
        <g key={k} transform={`rotate(${(k * 360) / 14} 300 250)`}>
          <circle cx="300" cy="100" r="33" fill={k % 2 ? rani : manjistha} stroke={kajal} strokeWidth="4" />
          <circle cx="300" cy="94" r="20" fill="none" stroke={haldi} strokeWidth="3" strokeDasharray="4 4" />
          <circle cx="300" cy="94" r="12.5" fill={chuna} stroke={kajal} strokeWidth="3" />
          <path className="tp-glint" style={delay(0, k * -0.4)} d="M300 78L303.4 90.6L316 94L303.4 97.4L300 110L296.6 97.4L284 94L296.6 90.6Z" fill={mor} />
        </g>
      ))}
      <circle cx="300" cy="250" r="138" fill={mor} stroke={kajal} strokeWidth="4" />
      <circle cx="300" cy="250" r="126" fill="none" stroke={chuna} strokeWidth="3" strokeDasharray="9 7" />
    </g>
  );
}

/** Krish's wheel: the sun that Rajasthan paints over its doors. */
function Sun() {
  return (
    <g className="tp-wheel" style={{ transformOrigin: "300px 250px" }}>
      {Array.from({ length: 18 }, (_, k) => (
        <path key={k} transform={`rotate(${k * 20} 300 250)`} d={k % 2 ? "M284 112Q286 82 300 58Q314 82 316 112Z" : "M288 112L300 78L312 112Z"} fill={k % 2 ? kesar : rani} stroke={kajal} strokeWidth="2.5" strokeLinejoin="round" />
      ))}
      <circle cx="300" cy="250" r="142" fill={haldi} stroke={kajal} strokeWidth="4" />
      <circle cx="300" cy="250" r="130" fill="none" stroke={manjistha} strokeWidth="3" strokeDasharray="9 7" />
    </g>
  );
}

function Head({ who }: { who: Who }) {
  const { skin, shade, hair } = LOOK[who];
  const arpan = who === "arpan";
  return (
    <g className="tp-head" style={{ transformOrigin: "300px 380px" }}>
      {[218, 382].map((x) => (
        <g key={x}>
          <ellipse cx={x} cy="272" rx="17" ry="25" fill={skin} stroke={kajal} strokeWidth="5" />
          <path d={x < 300 ? "M213 262q-5 10 2 20" : "M387 262q5 10-2 20"} fill="none" stroke={shade} strokeWidth="3.5" strokeLinecap="round" />
        </g>
      ))}
      <Piece d={FACE} fill={skin} stitch={null} />
      {arpan ? (
        <>
          <path d="M224 262C232 300 250 312 268 304C284 294 316 294 332 304C350 312 368 300 376 262C380 332 350 372 300 372C250 372 220 332 224 262Z" fill={hair} />
          <path d="M238 318C250 344 272 358 300 358C328 358 350 344 362 318" fill="none" stroke="#6d4a3e" strokeWidth="2.4" strokeDasharray="6 5" />
          <path d="M270 316Q300 312 330 316Q322 342 300 342Q278 342 270 316Z" fill={chuna} stroke={kajal} strokeWidth="3.5" strokeLinejoin="round" />
        </>
      ) : (
        <>
          <path d="M272 318Q300 326 328 318Q320 344 300 344Q280 344 272 318Z" fill={chuna} stroke={kajal} strokeWidth="3.5" strokeLinejoin="round" />
          <circle cx="246" cy="304" r="12" fill={rani} opacity=".22" />
          <circle cx="354" cy="304" r="12" fill={rani} opacity=".22" />
        </>
      )}
      <path d="M299 262Q288 288 293 292Q300 297 308 291" fill="none" stroke={shade} strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
      <g className="tp-blink" style={{ transformOrigin: "300px 258px" }}>
        {[264, 336].map((x) => (
          <g key={x}>
            <ellipse cx={x} cy="258" rx="8.5" ry="10.5" fill={kajal} />
            <circle cx={x + 3} cy="254" r="3" fill={chuna} />
          </g>
        ))}
      </g>
      <g className="tp-brows" fill="none" stroke={hair} strokeWidth={arpan ? 9 : 8} strokeLinecap="round">
        <path d="M246 235Q262 225 280 233" />
        <path d="M320 233Q338 225 354 235" />
      </g>
      {arpan ? (
        <>
          <Piece fill={hair} stitch={null} d="M219 256C208 214 204 176 226 152C222 132 248 112 276 118C302 96 362 100 380 134C402 150 396 214 381 256C378 226 372 208 358 194C322 204 268 202 242 194C228 210 222 230 219 256Z" />
          <path d="M236 176C246 146 282 134 306 140M256 184C276 152 318 144 344 156M300 188C326 166 354 166 372 178" fill="none" stroke="#7a5143" strokeWidth="2.6" strokeDasharray="8 5" strokeLinecap="round" />
        </>
      ) : (
        <>
          <Piece fill={hair} stitch={null} d="M218 262C200 206 206 138 262 122C312 100 376 116 390 164C398 200 392 236 382 262C380 240 376 226 366 214C352 222 338 214 330 202C304 224 262 226 238 214C226 226 220 242 218 262Z" />
          <path d="M228 196C240 158 278 136 322 140M262 210C284 200 312 176 330 150M348 206C362 194 368 174 362 152" fill="none" stroke="#5c5670" strokeWidth="2.6" strokeDasharray="8 5" strokeLinecap="round" />
        </>
      )}
    </g>
  );
}

/** Drawn for the right side; the left is its mirror. */
function Arm({ who, side }: { who: Who; side: 1 | -1 }) {
  const { skin, trim, wave } = LOOK[who];
  const cloth = `url(#tp-${who})`;
  const fore = "M462 566L408 510";
  return (
    <g transform={side < 0 ? "matrix(-1 0 0 1 600 0)" : undefined}>
      <g fill="none" strokeLinecap="round">
        <path d="M428 474L462 566" stroke={kajal} strokeWidth="68" />
        <path d="M428 474L462 566" stroke={cloth} strokeWidth="63" />
      </g>
      <g className={side === wave ? "tp-wave" : undefined} style={{ transformOrigin: "462px 566px" }}>
        <g fill="none" strokeLinecap="round">
          <path d={fore} stroke={kajal} strokeWidth="62" />
          <path d={fore} stroke={cloth} strokeWidth="57" />
          <path d="M452 588L412 548" stroke={chuna} strokeWidth="2.2" strokeDasharray="7 5" />
        </g>
        <g transform="translate(395 498) rotate(-48)">
          <path d="M-19-32C-26-50-20-60-13-58C-12-72 0-74 3-60C8-70 18-66 17-54C26-56 28-46 24-30L22-4H-20Z" fill={skin} stroke={kajal} strokeWidth="4.5" strokeLinejoin="round" />
          <path d="M-20-14C-38-22-42-36-34-40C-27-42-24-30-17-28Z" fill={skin} stroke={kajal} strokeWidth="4.5" strokeLinejoin="round" />
          <path d="M-18-27L-15-15" stroke={skin} strokeWidth="6" strokeLinecap="round" />
          <path d="M-12-54V-40M4-56V-40M16-50V-38" stroke={kajal} strokeWidth="2.6" strokeLinecap="round" />
          <rect x="-31" y="-12" width="64" height="21" rx="4" fill={trim} stroke={kajal} strokeWidth="4.5" />
          <path d="M-26-1.5H28" stroke={chuna} strokeWidth="2.2" strokeDasharray="6 4" />
        </g>
      </g>
    </g>
  );
}

// What Arpan weaves: </>, the sign every web page is made of, one stitch to a square.
const GLYPH = Array.from({ length: 9 }, (_, y) => {
  const bend = Math.abs(4 - y);
  return [bend, 8 + 4 - Math.floor(y / 2), 16 + 4 - bend].flatMap((x) => [x, x + 1]);
});

function Loom() {
  const cell = 10;
  const columns = 13;
  const paths = Array.from({ length: columns }, () => ({ [haldi]: "", [chuna]: "", [rani]: "" }) as Record<string, string>);
  const put = (x: number, y: number, dye: string) => (paths[Math.floor(x / 3)][dye] += `M${105 + x * cell} ${526 + y * cell}h9v9h-9z`);
  for (let x = 0; x < 39; x++) {
    put(x, 0, x % 2 ? haldi : rani);
    put(x, 10, x % 2 ? haldi : rani);
  }
  GLYPH.forEach((row, y) => row.forEach((x) => put(x + 8, y + 1, chuna)));
  for (const cx of [3, 35]) {
    for (let y = -3; y <= 3; y++) for (let x = -3; x <= 3; x++) {
      const far = Math.abs(x) + Math.abs(y);
      if (far <= 3) put(cx + x, 5 + y, far === 3 ? haldi : far === 0 ? chuna : far === 1 ? haldi : rani);
    }
  }
  return (
    <>
      <rect x="99" y="518" width="402" height="124" fill={kajal} />
      <path d={Array.from({ length: 39 }, (_, k) => `M${109.5 + k * 10} 520V640`).join("")} stroke={chuna} strokeOpacity=".34" strokeWidth="1.6" />
      {paths.map((column, k) => (
        <g key={k} className="tp-weft" style={delay(0, k * 0.2)}>
          <rect x={105 + k * 30} y="522" width="30.5" height="116" fill={manjistha} />
          {Object.entries(column).map(([dye, d]) => d && <path key={dye} d={d} fill={dye} />)}
        </g>
      ))}
      <g className="tp-shuttle">
        <path d="M72 581Q100 562 128 581Q100 600 72 581Z" fill={kesar} stroke={kajal} strokeWidth="4" strokeLinejoin="round" />
        <path d="M88 581H112" stroke={chuna} strokeWidth="5" strokeDasharray="3 2" />
      </g>
      {[512, 642].map((y) => (
        <g key={y}>
          <rect x="80" y={y - 9} width="440" height="18" rx="9" fill={WOOD} stroke={kajal} strokeWidth="4.5" />
          <path d={`M96 ${y - 2}H504`} stroke={haldi} strokeOpacity=".55" strokeWidth="2" strokeDasharray="26 12" />
        </g>
      ))}
    </>
  );
}

/** The painted scroll a Rajasthani storyteller unrolls: a temple, a lamp, a peacock feather. */
function Scroll() {
  return (
    <>
      <rect x="102" y="512" width="396" height="130" fill={chuna} stroke={kajal} strokeWidth="5" />
      <path d="M102 523H498M102 631H498" stroke={manjistha} strokeWidth="13" />
      <path d="M108 523H498M108 631H498" stroke={haldi} strokeWidth="6" strokeDasharray="6 9" />
      <g className="tp-tale" style={{ ...delay(0, 0), transformOrigin: "180px 612px" }}>
        <path d="M142 614V594H150C152 572 160 556 172 546L176 546V538H184V546L188 546C200 556 208 572 210 594H218V614Z" fill={kesar} stroke={kajal} strokeWidth="4" strokeLinejoin="round" />
        <path d="M171 614V598Q180 584 189 598V614Z" fill={kajal} />
        <path d="M156 590H204M162 576H198M169 562H191" stroke={chuna} strokeWidth="2.4" strokeDasharray="5 4" />
        <path className="tp-flag" style={{ transformOrigin: "180px 536px" }} d="M180 538V526L198 531L180 536" fill={rani} stroke={kajal} strokeWidth="2.5" strokeLinejoin="round" />
      </g>
      <g className="tp-tale" style={{ ...delay(0, 2), transformOrigin: "300px 612px" }}>
        <g className="tp-flame" style={{ transformOrigin: "300px 584px" }}>
          <path d="M300 542C316 560 316 578 300 584C284 578 284 560 300 542Z" fill={haldi} stroke={kajal} strokeWidth="4" strokeLinejoin="round" />
          <path d="M300 560C307 568 306 576 300 580C294 576 293 568 300 560Z" fill={rani} />
        </g>
        <path d="M258 586Q300 600 342 586Q334 614 300 614Q266 614 258 586Z" fill={manjistha} stroke={kajal} strokeWidth="4" strokeLinejoin="round" />
        <path d="M272 599Q300 609 328 599" fill="none" stroke={chuna} strokeWidth="2.4" strokeDasharray="5 4" />
      </g>
      <g className="tp-tale" style={{ ...delay(0, 4), transformOrigin: "420px 612px" }}>
        <path d="M420 616Q412 600 420 578" fill="none" stroke={kajal} strokeWidth="4" strokeLinecap="round" />
        <path d="M420 534C448 550 446 586 420 596C394 586 392 550 420 534Z" fill={mor} stroke={kajal} strokeWidth="4" strokeLinejoin="round" />
        <path d="M420 546C438 558 436 580 420 587C404 580 402 558 420 546Z" fill={haldi} />
        <path d="M420 556C431 564 430 577 420 582C410 577 409 564 420 556Z" fill={neel} />
      </g>
      {[96, 504].map((x) => (
        <g key={x}>
          <rect x={x - 11} y="500" width="22" height="154" rx="11" fill={WOOD} stroke={kajal} strokeWidth="4.5" />
          <path d={`M${x - 11} 514h22M${x - 11} 640h22`} stroke={haldi} strokeWidth="5" />
        </g>
      ))}
    </>
  );
}

/**
 * A portrait cut from cloth and sewn down, in place of a photograph.
 * Arpan, who builds the site, works a loom; Krish, who gathers its stories, holds a storyteller's scroll.
 */
export function StitchedPortrait({ who, className = "" }: { who: Who; className?: string }) {
  const { ground, shade, coat, trim } = LOOK[who];
  const arpan = who === "arpan";
  return (
    <svg viewBox="0 0 540 662" className={className} aria-hidden="true" focusable="false">
      <defs>
        <pattern id={`tp-${who}`} width={coat.w} height={coat.h} patternUnits="userSpaceOnUse" patternTransform="scale(1.05)" dangerouslySetInnerHTML={{ __html: coat.body }} />
      </defs>
      <g transform="translate(-30 -4)">
        <path d={ARCH} fill={kajal} opacity=".22" transform="translate(9 12)" />
        <path d={ARCH} fill={ground} stroke={kajal} strokeWidth="7" strokeLinejoin="round" />
        <path className="tp-thread" d={ARCH} fill="none" stroke={arpan ? manjistha : neel} strokeWidth="3.4" strokeDasharray="13 9" strokeLinecap="round" transform="translate(300 334) scale(.945 .955) translate(-300 -334)" />
        <Sew at={0.1} dy={0} r={-120} o="300px 250px">{arpan ? <Mirrors /> : <Sun />}</Sew>
        <g className="tp-breathe">
          <Sew at={0.3} dy={90} r={5} o="300px 640px">
            <Piece d={TORSO} fill={`url(#tp-${who})`} />
            <path d="M262 356H338V420Q300 452 262 420Z" fill={shade} stroke={kajal} strokeWidth="5" />
            {arpan ? (
              <>
                <Piece d="M280 436L320 436V520H280Z" fill={trim} />
                <Piece d="M258 396Q262 430 300 448L282 462Q250 440 246 404ZM342 396Q338 430 300 448L318 462Q350 440 354 404Z" fill={trim} />
                {[472, 496].map((y) => <circle key={y} cx="300" cy={y} r="6" fill={haldi} stroke={kajal} strokeWidth="3" />)}
              </>
            ) : (
              <>
                <Piece d="M256 392Q258 432 296 446L274 474Q240 444 240 404ZM344 392Q342 432 304 446L326 474Q360 444 360 404Z" fill={kajal} />
                <Piece d="M352 398C396 414 414 444 408 520H350C356 470 352 440 330 424Z" fill={trim} />
                <path d="M352 452L406 436M356 476L410 460M356 500L410 484" stroke={haldi} strokeWidth="7" />
              </>
            )}
          </Sew>
          <Sew at={0.55} dy={-90} r={14} o="300px 300px"><Head who={who} /></Sew>
        </g>
        <Sew at={0.85} dx={-70} dy={30} r={18} o="126px 566px"><Arm who={who} side={-1} /></Sew>
        <Sew at={0.95} dx={70} dy={30} r={-18} o="462px 566px"><Arm who={who} side={1} /></Sew>
        <Sew at={1.2} dy={110} r={0} o="300px 580px">{arpan ? <Loom /> : <Scroll />}</Sew>
      </g>
    </svg>
  );
}

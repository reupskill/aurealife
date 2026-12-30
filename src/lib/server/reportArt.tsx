import type { ReactNode } from "react";
import { Circle, Defs, G, Line, Path, RadialGradient, Stop, Svg, Text, View } from "@react-pdf/renderer";
import body from "@/assets/report/body.json";
import { list, type Answers, type AreaKey, type Label, type Report } from "@/lib/check";

/* The drawings in the emailed report: fine lines laid over a photograph, each one drawn from the person's own answers.
   They show what was said and well known background, never a measurement. Gold is always the person; white is what is
   usual or good. The photographs are cropped so their quiet side is on the right, where most drawings sit. */

export const PAGE_W = 595.28, PIC_H = 440;
export const COLOUR: Record<Label, string> = { well: "#12A28F", eye: "#F6DFA4", look: "#FFC247" };
const GOLD = "#FFC247", WHITE = "#ffffff", THIN = "#9fc0ba", MINT = "#7FEFDC";

const f = (n: number) => n.toFixed(1);
export const polar = (cx: number, cy: number, deg: number, q: number): [number, number] => [cx + q * Math.sin((deg * Math.PI) / 180), cy - q * Math.cos((deg * Math.PI) / 180)];
/** An arc, clockwise from the top. */
export function arc(cx: number, cy: number, rad: number, from: number, to: number) {
  const [x0, y0] = polar(cx, cy, from, rad), [x1, y1] = polar(cx, cy, to, rad);
  return `M${f(x0)} ${f(y0)}A${rad} ${rad} 0 ${to - from > 180 ? 1 : 0} 1 ${f(x1)} ${f(y1)}`;
}

type At = { x: number; y: number; w?: number; a?: "left" | "center" | "right"; s?: number; c?: string; b?: boolean; children: ReactNode };
/** A label. x is the left, middle or right edge, depending on `a`. */
export function T({ x, y, w = 130, a = "left", s = 10, c = WHITE, b, children }: At) {
  return <Text style={{ position: "absolute", top: y, left: a === "left" ? x : a === "center" ? x - w / 2 : x - w, width: w, textAlign: a, fontSize: s, lineHeight: 1.3, letterSpacing: s > 20 ? -s * 0.035 : 0, color: c, fontWeight: b ? 500 : 400 }}>{children}</Text>;
}
function Over({ svg, children }: { svg: ReactNode; children?: ReactNode }) {
  return (
    <View style={{ position: "absolute", top: 0, left: 0, width: PAGE_W, height: PIC_H }}>
      <Svg width={PAGE_W} height={PIC_H} viewBox={`0 0 ${PAGE_W} ${PIC_H}`} style={{ position: "absolute", top: 0, left: 0 }}>{svg}</Svg>
      {children}
    </View>
  );
}
type P = { a: Answers; r: Report };
const is = (v: unknown, m: Record<string, string>, d = "") => m[String(v)] ?? d;
const dot = (x: number, y: number, q: number) => `M${f(x - q)} ${f(y)}a${q} ${q} 0 1 0 ${2 * q} 0a${q} ${q} 0 1 0 ${-2 * q} 0`;

/** A day as a ring of fine ticks: the hours asleep in gold, and what suits most adults. */
function Sleep({ a }: P) {
  const cx = 432, cy = 196, rad = 104, deg = (h: number) => (h / 24) * 360;
  const h = Number(is(a.hours, { "4": "4.5", "5": "5.5", "7": "7.5", "9": "9.3" }, "7"));
  const bar = (n: number, x: number, y: number) => [0, 1, 2].map((i) => <Path key={`${x}${i}`} d={`M${x + i * 26} ${y}h20`} stroke={i < n ? GOLD : WHITE} opacity={i < n ? 1 : 0.35} strokeWidth={3.4} strokeLinecap="round" />);
  const am = Number(is(a.morning, { rested: "3", slow: "2", none: "1" }, "2")), pm = Number(is(a.three, { fine: "3", coffee: "2", fight: "1" }, "2"));
  return (
    <Over svg={<>
      {Array.from({ length: 96 }, (_, i) => { const q = i / 4, on = q <= h, [x0, y0] = polar(cx, cy, deg(q), rad - (on ? 11 : i % 4 ? 4 : 8)), [x1, y1] = polar(cx, cy, deg(q), rad + (on ? 7 : 0)); return <Line key={i} x1={x0} y1={y0} x2={x1} y2={y1} stroke={on ? GOLD : WHITE} opacity={on ? 1 : 0.55} strokeWidth={on ? 2.6 : 0.9} strokeLinecap="round" />; })}
      <Path d={arc(cx, cy, rad + 18, deg(7), deg(9))} stroke={WHITE} strokeWidth={1.6} fill="none" strokeLinecap="round" />
      {bar(am, 330, 372)}{bar(pm, 462, 372)}
    </>}>
      <T x={cx} y={cy - 32} w={170} a="center" s={h > 9 || h < 5 ? 31 : 38}>{is(a.hours, { "4": "Under 5", "5": "5 to 6", "7": "7 to 8", "9": "9 or more" })}</T>
      <T x={cx} y={cy + 20} w={130} a="center" s={10.5}>hours a night</T>
      <T x={515} y={288} w={74} s={9}>7 to 9 suits most adults</T>
      <T x={328} y={382} w={120} s={9.6}>{is(a.morning, { rested: "Rested on waking", slow: "Slow on waking", none: "Drained on waking" })}</T>
      <T x={460} y={382} w={120} s={9.6}>{is(a.three, { fine: "Fine at 3pm", coffee: "A coffee by 3pm", fight: "Fading at 3pm" })}</T>
    </Over>
  );
}

/** The last plate as the outer ring, and a better balanced one inside it. */
function Plate({ a }: P) {
  const cx = 452, cy = 178, rad = 92, inner = 66;
  const drink = is(a.drink, { water: "Water", tea: "Tea or coffee", sweet: "Juice, malt or a soft drink" });
  return (
    <Over svg={<>
      <Circle cx={cx} cy={cy} r={rad} stroke={WHITE} opacity={0.4} strokeWidth={1.2} fill="none" />
      <Path d={arc(cx, cy, rad, 0, 236)} stroke={GOLD} strokeWidth={7} strokeLinecap="round" fill="none" />
      <Path d={arc(cx, cy, inner, 3, 177)} stroke={MINT} strokeWidth={2.4} strokeLinecap="round" fill="none" />
      <Path d={arc(cx, cy, inner, 183, 267)} stroke={WHITE} strokeWidth={2.4} strokeLinecap="round" fill="none" />
      <Path d={arc(cx, cy, inner, 273, 357)} stroke={WHITE} opacity={0.6} strokeWidth={2.4} strokeLinecap="round" fill="none" />
      <Path d={`M362 306h18`} stroke={GOLD} strokeWidth={5} strokeLinecap="round" /><Path d="M362 346h18" stroke={MINT} strokeWidth={2.4} strokeLinecap="round" />
    </>}>
      <T x={cx + 9} y={cy - 8} w={50} s={9.4} c={MINT}>Vegetables{"\n"}half</T>
      <T x={cx - 8} y={cy + 16} w={48} a="right" s={9.4}>Protein</T>
      <T x={cx - 8} y={cy - 30} w={48} a="right" s={9.4}>Rice or{"\n"}swallow</T>
      <T x={390} y={299} w={180} s={10.4}>{`Your last plate, mostly ${is(a.plate, { veg: "vegetables or beans", meat: "meat or fish", carb: "rice, bread or swallow", fried: "fried or packaged food" })}`}</T>
      <T x={390} y={339} w={180} s={10.4}>A plate with more balance</T>
      <T x={390} y={372} w={180} s={10.4}>{`You drank ${drink.toLowerCase()} with it.`}</T>
    </Over>
  );
}

/** Three floors, with the part they told us they get up in gold. */
function Stairs({ a }: P) {
  const x0 = 346, y0 = 352, sx = 17, sy = 20.5, n = 12;
  const done = a.stairs === "chat" || a.stairs === "breath" ? n : a.stairs === "rest" ? 6 : 0;
  const run = (from: number, to: number) => `M${x0 + from * sx} ${f(y0 - from * sy)}` + Array.from({ length: to - from }, () => `v${-sy}h${sx}`).join("");
  const mx = x0 + done * sx, my = y0 - done * sy;
  return (
    <Over svg={<>
      <Path d={run(done, n)} stroke={WHITE} opacity={0.6} strokeWidth={1.4} fill="none" strokeLinejoin="round" />
      {done ? <Path d={run(0, done)} stroke={GOLD} strokeWidth={3.2} fill="none" strokeLinejoin="round" strokeLinecap="round" /> : null}
      {[4, 8, 12].map((i) => <Path key={i} d={`M${x0 + i * sx + 6} ${f(y0 - i * sy)}H568`} stroke={WHITE} opacity={0.35} strokeWidth={0.8} strokeDasharray="1.5 3" />)}
      <Circle cx={mx} cy={my} r={13} fill={GOLD} opacity={0.28} /><Circle cx={mx} cy={my} r={5.5} fill={GOLD} />
    </>}>
      {[1, 2, 3].map((i) => <T key={i} x={568} y={y0 - i * 4 * sy + (i === 3 && done === n ? 14 : 4)} w={60} a="right" s={9.4}>{`Floor ${i}`}</T>)}
      <T x={568} y={y0 + 16} w={230} a="right" s={12.5} c={GOLD} b>{is(a.stairs, { chat: "You get to the top still chatting", breath: "You get to the top a bit breathless", rest: "You stop halfway for a rest", down: "You'd rather they came down" })}</T>
    </Over>
  );
}

/** How muscle tends to change through life, used and unused, with their own age marked. */
function Muscle({ r }: P) {
  const L = 326, R = 566, base = 338, x = (age: number) => L + ((age - 18) / 72) * (R - L);
  const keep = (n: number) => (n < 32 ? 128 - 26 * Math.sin(((n - 18) / 28) * Math.PI) : 102 + Math.pow((n - 32) / 58, 1.5) * 78);
  const lose = (n: number) => (n < 32 ? keep(n) : 102 + Math.pow((n - 32) / 58, 1.15) * 205);
  const pts = (g: (n: number) => number) => Array.from({ length: 37 }, (_, i) => 18 + i * 2).map((n) => `${f(x(n))} ${f(g(n))}`);
  const me = Math.min(90, r.age), mx = x(me), left = mx > 470;
  return (
    <Over svg={<>
      {Array.from({ length: 37 }, (_, i) => 18 + i * 2).map((n) => <Line key={n} x1={x(n)} y1={keep(n)} x2={x(n)} y2={lose(n) + 0.1} stroke={MINT} opacity={0.5} strokeWidth={0.8} />)}
      <Path d={`M${pts(keep).join("L")}`} stroke={WHITE} strokeWidth={2.4} fill="none" strokeLinecap="round" />
      <Path d={`M${pts(lose).join("L")}`} stroke={WHITE} opacity={0.75} strokeWidth={1.3} strokeDasharray="3 4" fill="none" />
      <Line x1={L} y1={base} x2={R} y2={base} stroke={WHITE} opacity={0.5} strokeWidth={0.8} />
      <Line x1={mx} y1={keep(me)} x2={mx} y2={base} stroke={GOLD} strokeWidth={1.3} />
      <Circle cx={mx} cy={keep(me)} r={13} fill={GOLD} opacity={0.28} /><Circle cx={mx} cy={keep(me)} r={5.5} fill={GOLD} />
    </>}>
      <T x={left ? mx + 12 : mx - 6} y={me < 32 ? 60 : keep(me) - 42} w={140} a={left ? "right" : "left"} s={15} c={GOLD} b>{`You, ${r.age}`}</T>
      {me < 66 ? <T x={R} y={118} w={76} a="right" s={9.6}>If you use it</T> : <T x={x(36)} y={76} w={80} a="center" s={9.6}>If you use it</T>}
      <T x={me > 29 && me < 62 ? x(63) : x(46)} y={me > 29 && me < 62 ? 266 : 236} w={80} a={me > 29 && me < 62 ? "center" : "right"} s={9.6}>If you don&apos;t</T>
      {[20, 40, 60, 80].map((n) => <T key={n} x={x(n)} y={base + 7} w={40} a="center" s={9.4}>{n}</T>)}
      <T x={L} y={base + 30} w={240} s={9.2} c="#dbe7e4">How muscle tends to change with age. A sketch, not a reading of yours.</T>
    </Over>
  );
}

/** A week of nights, the drinking ones in gold, under what happens after a last cigarette. */
function Habits({ a }: P) {
  const smokes = a.smoke === "daily" || a.smoke === "some", line = smokes || a.smoke === "past";
  const n = a.alcohol === "0" ? 0 : Number(is(a.nights, { "1": "1", "2": "3", "4": "5" }, "1"));
  const x = (i: number) => 60 + i * 79;
  const marks: [number, string, string][] = [[42, "20 minutes", "Your heart rate settles"], [230, "A few weeks", "Your blood flows better"], [418, "One year", "Added heart risk is about half"]];
  return (
    <Over svg={<>
      {line ? <><Line x1={42} y1={272} x2={553} y2={272} stroke={WHITE} opacity={0.55} strokeWidth={1} />{marks.map(([m]) => <Circle key={m} cx={m + 4} cy={272} r={4.6} fill={a.smoke === "past" ? GOLD : WHITE} />)}</> : null}
      {Array.from({ length: 7 }, (_, i) => {
        const on = i < n, maybe = (a.nights === "2" && i === 2) || (a.nights === "4" && i === 4);
        return on && !maybe ? <G key={i}><Circle cx={x(i)} cy={368} r={27} fill={GOLD} opacity={0.2} /><Circle cx={x(i)} cy={368} r={17} fill={GOLD} /></G>
          : <Circle key={i} cx={x(i)} cy={368} r={17} stroke={maybe ? GOLD : WHITE} opacity={maybe ? 1 : 0.7} strokeDasharray={maybe ? "3 3" : undefined} strokeWidth={1.3} fill="none" />;
      })}
    </>}>
      {line ? <>
        <T x={42} y={240} w={300} s={12.5} b>{a.smoke === "past" ? "What's happened since you stopped" : "What happens after your last one"}</T>
        {marks.map(([m, t, d]) => <T key={t} x={m} y={284} w={150} s={9.8} c="#dbe7e4"><Text style={{ color: WHITE, fontWeight: 500 }}>{t}{"\n"}</Text>{d}</T>)}
      </> : <T x={42} y={306} w={300} s={12.5} b>You&apos;ve never smoked</T>}
      <T x={42} y={404} w={511} s={10.6}>{a.alcohol === "0" ? "Seven nights, and no alcohol" : `Your week. ${is(a.nights, { "1": "A drink on one night at most", "2": "A drink on two or three nights", "4": "A drink on four or more nights" })}`}</T>
    </Over>
  );
}

/** The evening sky: them in the middle, the people they could call, and what they're looking forward to. */
function Mind({ a }: P) {
  const cx = 298, cy = 214, n = a.people === "many" ? 5 : a.people === "few" ? 2 : 0;
  const waves = Number(is(a.mind, { go: "1", round: "3", up: "6" }, "1"));
  const spots: [number, number][] = [[142, 128], [430, 292], [206, 316], [398, 92], [86, 262]];
  const glow = (x: number, y: number, q: number, id: string) => <><Circle cx={x} cy={y} r={q * 4.5} fill={`url(#${id})`} /><Circle cx={x} cy={y} r={q} fill={id === "me" ? GOLD : WHITE} /></>;
  const far = a.forward === "far", any = a.forward === "soon" || far;
  return (
    <Over svg={<>
      <Defs>
        <RadialGradient id="me" cx="0.5" cy="0.5" r="0.5"><Stop offset="0" stopColor={GOLD} stopOpacity={0.6} /><Stop offset="1" stopColor={GOLD} stopOpacity={0} /></RadialGradient>
        <RadialGradient id="star" cx="0.5" cy="0.5" r="0.5"><Stop offset="0" stopColor={WHITE} stopOpacity={0.55} /><Stop offset="1" stopColor={WHITE} stopOpacity={0} /></RadialGradient>
      </Defs>
      {spots.slice(0, n).map(([x, y], i) => <Line key={i} x1={cx} y1={cy} x2={x} y2={y} stroke={WHITE} opacity={0.75} strokeWidth={0.9} />)}
      {n === 5 ? <Path d="M142 128L86 262L206 316M398 92L430 292" stroke={WHITE} opacity={0.35} strokeWidth={0.7} fill="none" /> : null}
      {Array.from({ length: waves }, (_, i) => <Circle key={i} cx={cx} cy={cy} r={20 + i * 8} stroke={GOLD} opacity={0.95 - i * 0.12} strokeWidth={1} fill="none" />)}
      {spots.map(([x, y], i) => i < n ? <G key={i}>{glow(x, y, 5.5, "star")}</G> : n ? null : <Circle key={i} cx={x} cy={y} r={5} stroke={WHITE} opacity={0.7} strokeWidth={0.9} strokeDasharray="2 2.4" fill="none" />)}
      {glow(cx, cy, 9, "me")}
      {any ? <Path d="M0 -16L2.6 -2.6L16 0L2.6 2.6L0 16L-2.6 2.6L-16 0L-2.6 -2.6Z" transform={`translate(502 ${far ? 330 : 214}) scale(${far ? 0.7 : 1.15})`} fill={GOLD} /> : null}
    </>}>
      <T x={42} y={34} w={250} s={12.5} b>{is(a.people, { many: "Three or more people you could call at 2am", few: "One or two people you could call at 2am", none: "One person is enough to start with" })}</T>
      <T x={cx} y={cy + 24 + waves * 8} w={170} a="center" s={10} c={GOLD}>{is(a.mind, { go: "You let a worry go", round: "A worry goes round for a while", up: "A worry keeps you up" })}</T>
      {any ? <T x={502} y={far ? 346 : 238} w={130} a="center" s={10} c={GOLD}>{far ? "Something good, further off" : "Something good, soon"}</T> : null}
    </Over>
  );
}

/** The string test: half their height as a gold line, round a waist seen from above. */
function Waist({ a }: P) {
  const cx = 442, cy = 186, rx = 96, ry = 66, k = String(a.string), tested = k === "room" || k === "just" || k === "no";
  const pt = (deg: number, q = 0) => { const v = (deg * Math.PI) / 180; return `${f(cx + (rx + q) * Math.sin(v))} ${f(cy + (ry + q) * Math.cos(v))}`; };
  const [from, to] = k === "no" ? [25, 335] : [3, 357];
  return (
    <Over svg={<>
      {[0, -14, -28, -42].map((q, i) => <Path key={q} d={`M${Array.from({ length: 61 }, (_, j) => pt(j * 6, q)).join("L")}Z`} stroke={WHITE} opacity={0.8 - i * 0.18} strokeWidth={0.9} fill="none" />)}
      <Path d={`M${Array.from({ length: 73 }, (_, i) => pt(from + ((to - from) * i) / 72, 14)).join("L")}`} stroke={GOLD} strokeWidth={3.6} strokeDasharray={tested ? undefined : "5 7"} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      {k === "room" ? <Path d={`M${pt(3, 14)}q20 14 42 2M${pt(357, 14)}q-22 18 -46 4`} stroke={GOLD} strokeWidth={3.6} fill="none" strokeLinecap="round" /> : null}
    </>}>
      <T x={cx} y={cy - 8} w={90} a="center" s={11}>Your waist</T>
      <T x={cx} y={294} w={240} a="center" s={14} c={GOLD} b>{is(k, { room: "The string goes round, with some left", just: "The string just meets", no: "The string doesn't meet" }, "Try it with a piece of string")}</T>
      <T x={cx} y={320} w={214} a="center" s={10}>{tested ? "The string is half your height. A waist smaller than that is a good sign for blood sugar." : "Cut it as long as you're tall, fold it in half, and see if it goes round your waist. It's better if it does."}</T>
    </Over>
  );
}

export const DRAWING: Record<AreaKey, (p: P) => ReactNode> = { energy: Sleep, food: Plate, heart: Stairs, strength: Muscle, habits: Habits, mind: Mind, sugar: Waist };
/** The photograph behind each drawing. Women see women and men see men. */
export const photoFor = (key: AreaKey, a: Answers, sex: "f" | "m") =>
  key === "food" ? `food-${is(a.plate, { veg: "veg", meat: "meat", fried: "fried" }, "carb")}` : key === "mind" || key === "sugar" ? key : `${key}-${sex}`;

/** A body made of points, with the places they told us about lit up. The points were made from BodyMap.tsx. */
export function Body({ a, width }: { a: Answers; width: number }) {
  const on = list(a.body), all = on.includes("all"), skin = on.includes("skin");
  return (
    <Svg width={width} height={(width * 372) / 246} viewBox="52 0 246 372">
      {Object.entries(body as unknown as Record<string, [number, number][]>).map(([id, pts]) => {
        const lit = all || on.includes(id) || (skin && (id === "edge" || id === "skin")), organ = id !== "edge" && id !== "skin";
        return <Path key={id} d={pts.map(([x, y]) => dot(x, y, lit ? 2 : organ ? 1.45 : id === "edge" ? 1.15 : 0.8)).join("")} fill={lit ? GOLD : organ ? MINT : THIN} opacity={lit ? 1 : organ ? 0.55 : 0.6} />;
      })}
    </Svg>
  );
}

import type { ReactNode } from "react";
import { Circle, Ellipse, G, Line, Path, Rect, Svg, Text, View } from "@react-pdf/renderer";
import { chestTight, list, type Answers, type AreaKey, type Label, type Report } from "@/lib/check";

/* The drawings in the emailed report. Each one is drawn from the person's own answers, so no two reports look the same.
   They show what was said and well known background, never a measurement. All are W by H points. */

export const W = 214, H = 208;
export const COLOUR: Record<Label, string> = { well: "#12A28F", eye: "#F6DFA4", look: "#FFC247" };

/** The colours of one band of a page. `hot` is the person, `cool` is what's good or usual. */
export type Tone = { bg: string; ink: string; soft: string; line: string; faint: string; hot: string; cool: string; dark: boolean };
export const TONES = {
  pine: { bg: "#0d3b36", ink: "#ffffff", soft: "#c9dad6", line: "#5d8580", faint: "#1c5049", hot: "#FFC247", cool: "#4FE3CB", dark: true },
  teal: { bg: "#0b5d55", ink: "#ffffff", soft: "#d3e6e2", line: "#6ba29b", faint: "#177168", hot: "#FFC247", cool: "#7FEFDC", dark: true },
  mist: { bg: "#edf2f1", ink: "#14211f", soft: "#46544f", line: "#a9bab5", faint: "#d8e2df", hot: "#E0940A", cool: "#12A28F", dark: false },
  mint: { bg: "#d3ece6", ink: "#14211f", soft: "#3c4f4a", line: "#8fb9b0", faint: "#bcdfd7", hot: "#D98A00", cool: "#0F8F7E", dark: false },
} satisfies Record<string, Tone>;

const f = (n: number) => n.toFixed(1);
export const polar = (cx: number, cy: number, deg: number, q: number): [number, number] => [cx + q * Math.sin((deg * Math.PI) / 180), cy - q * Math.cos((deg * Math.PI) / 180)];
/** An arc, clockwise from the top. */
export function arc(cx: number, cy: number, rad: number, from: number, to: number) {
  const [x0, y0] = polar(cx, cy, from, rad), [x1, y1] = polar(cx, cy, to, rad);
  return `M${f(x0)} ${f(y0)}A${rad} ${rad} 0 ${to - from > 180 ? 1 : 0} 1 ${f(x1)} ${f(y1)}`;
}
const slice = (cx: number, cy: number, rad: number, from: number, to: number) => `${arc(cx, cy, rad, from, to)}L${cx} ${cy}Z`;

type At = { x: number; y: number; w?: number; a?: "left" | "center" | "right"; s?: number; c: string; b?: boolean; children: ReactNode };
/** A label. x is the left, middle or right edge, depending on `a`. */
export function T({ x, y, w = 100, a = "left", s = 8.6, c, b, children }: At) {
  return <Text style={{ position: "absolute", top: y, left: a === "left" ? x : a === "center" ? x - w / 2 : x - w, width: w, textAlign: a, fontSize: s, lineHeight: 1.25, color: c, fontWeight: b ? 500 : 400 }}>{children}</Text>;
}
export function Art({ w = W, h = H, svg, children }: { w?: number; h?: number; svg: ReactNode; children?: ReactNode }) {
  return (
    <View style={{ width: w, height: h }}>
      <Svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ position: "absolute", top: 0, left: 0 }}>{svg}</Svg>
      {children}
    </View>
  );
}
type P = { a: Answers; r: Report; t: Tone };
const is = (v: unknown, m: Record<string, string>, d = "") => m[String(v)] ?? d;

/** A day as a ring: the hours asleep, next to what most adults need. */
function Sleep({ a, t }: P) {
  const cx = 107, cy = 80, rad = 62, deg = (h: number) => (h / 24) * 360;
  const h = Number(is(a.hours, { "4": "4.5", "5": "5.5", "7": "7.5", "9": "9.3" }, "7"));
  const cells = (n: number, x: number, y: number) => [0, 1, 2].map((i) => <Rect key={`${x}${i}`} x={x + 3 + i * 12.4} y={y + 3} width={10.4} height={10} rx={1.6} fill={i < n ? (n === 1 ? t.hot : t.cool) : t.faint} />);
  const am = Number(is(a.morning, { rested: "3", slow: "2", none: "1" }, "2")), pm = Number(is(a.three, { fine: "3", coffee: "2", fight: "1" }, "2"));
  return (
    <Art svg={<>
      <Circle cx={cx} cy={cy} r={rad} stroke={t.faint} strokeWidth={13} fill="none" />
      <Path d={arc(cx, cy, rad + 12, 0, deg(9))} stroke={t.cool} strokeWidth={2.2} fill="none" strokeLinecap="round" />
      <Path d={arc(cx, cy, rad + 12, deg(7), deg(9))} stroke={t.cool} strokeWidth={5} fill="none" strokeLinecap="round" />
      <Path d={arc(cx, cy, rad, 0, deg(h))} stroke={t.hot} strokeWidth={13} fill="none" strokeLinecap="round" />
      {Array.from({ length: 24 }, (_, i) => { const [x, y] = polar(cx, cy, deg(i), rad - 13); return <Circle key={i} cx={x} cy={y} r={i % 6 ? 0.8 : 1.6} fill={t.line} />; })}
      <Path d="M112 37a11 11 0 1 0 9 17a9.5 9.5 0 0 1 -9 -17Z" transform="translate(-9 0)" fill={t.hot} />
      <Rect x={48} y={174} width={42} height={16} rx={3} stroke={t.line} strokeWidth={1} fill="none" /><Rect x={91.5} y={179} width={2.4} height={6} fill={t.line} />
      <Rect x={122} y={174} width={42} height={16} rx={3} stroke={t.line} strokeWidth={1} fill="none" /><Rect x={165.5} y={179} width={2.4} height={6} fill={t.line} />
      {cells(am, 48, 174)}{cells(pm, 122, 174)}
    </>}>
      <T x={cx} y={67} w={90} a="center" s={17} c={t.ink}>{is(a.hours, { "4": "Under 5", "5": "5 to 6", "7": "7 to 8", "9": "9 or more" })}</T>
      <T x={cx} y={90} w={90} a="center" s={8.4} c={t.soft}>hours a night</T>
      <T x={172} y={127} w={42} s={7.8} c={t.cool}>7 to 9 suits most adults</T>
      <T x={70} y={193} w={80} a="center" s={8.2} c={t.soft}>First thing</T>
      <T x={144} y={193} w={80} a="center" s={8.2} c={t.soft}>At 3pm</T>
    </Art>
  );
}

const FOODS = { veg: "#4CAF6D", meat: "#C4694A", carb: "#F1D9A0", fried: "#E8962E" };
/** The last plate they told us about, beside one with more balance, and what was in the glass. */
function Plate({ a, t }: P) {
  const k = (String(a.plate) in FOODS ? a.plate : "carb") as keyof typeof FOODS;
  const cx = 78, cy = 84, rad = 56, x2 = 172, y2 = 148, r2 = 32;
  const drink = is(a.drink, { water: "#9ADCF2", tea: "#A8703F", sweet: "#F28C28" }, "#9ADCF2");
  return (
    <Art svg={<>
      <Circle cx={cx} cy={cy} r={72} fill="#ffffff" stroke={t.line} strokeWidth={0.8} />
      <Circle cx={cx} cy={cy} r={rad + 4} fill="#eef3f1" />
      <Path d={slice(cx, cy, rad, -20, 225)} fill={FOODS[k]} />
      <Path d={slice(cx, cy, rad, 231, 334)} fill="#d5dfdc" />
      {k === "carb" || k === "veg" ? Array.from({ length: 26 }, (_, i) => { const [x, y] = polar(cx, cy, -8 + ((i * 47) % 222), 13 + ((i * 17) % 38)); return <Ellipse key={i} cx={x} cy={y} rx={k === "veg" ? 3.6 : 2.6} ry={1.4} transform={`rotate(${i * 40} ${f(x)} ${f(y)})`} fill={k === "veg" ? "#2F8A50" : "#FFF6DF"} />; }) : null}
      <Path d="M178 34h26l-4 42h-18Z" fill="#ffffff" stroke={t.line} strokeWidth={1} />
      <Path d="M179.4 45h23.2l-3 29h-17.2Z" fill={drink} />
      <Circle cx={x2} cy={y2} r={r2 + 8} fill="#ffffff" stroke={t.cool} strokeWidth={1.6} />
      <Path d={slice(x2, y2, r2, 0, 178)} fill={FOODS.veg} />
      <Path d={slice(x2, y2, r2, 182, 268)} fill={FOODS.meat} />
      <Path d={slice(x2, y2, r2, 272, 358)} fill={FOODS.carb} />
    </>}>
      <T x={62} y={161} w={130} a="center" s={9} c={t.ink} b>Your last plate</T>
      <T x={62} y={173} w={118} a="center" s={8.2} c={t.soft}>{`Mostly ${is(k, { veg: "vegetables or beans", meat: "meat or fish", carb: "rice, bread or swallow", fried: "fried or packaged food" })}`}</T>
      <T x={191} y={81} w={54} a="center" s={8.2} c={t.soft}>{is(a.drink, { water: "Water", tea: "Tea or coffee", sweet: "Juice, malt or soft drink" })}</T>
      <T x={x2} y={192} w={84} a="center" s={8.2} c={t.ink}>More balance</T>
    </Art>
  );
}

/** Three flights of stairs, and how far they told us they get. */
function Stairs({ a, t }: P) {
  const n = 12, sx = 14, sy = 12.4, x0 = 8, y0 = 186;
  const done = a.stairs === "chat" || a.stairs === "breath" ? n : a.stairs === "rest" ? 6 : 0;
  const px = x0 + (done ? done * sx - 7 : 0) + (done ? 0 : 6), py = y0 - done * sy;
  const say = is(a.stairs, { chat: "You're here, still chatting", breath: "You're here, a bit breathless", rest: "You stop here for a rest", down: "You'd rather they came down" });
  const who = (x: number, y: number, c: string) => <G><Circle cx={x} cy={y - 24} r={5} fill={c} /><Path d={`M${x} ${y - 17}v10M${x} ${y - 7}l-4 7M${x} ${y - 7}l4 7M${x - 5} ${y - 11}l5 -4l5 4`} stroke={c} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" fill="none" /></G>;
  return (
    <Art svg={<>
      {Array.from({ length: n }, (_, i) => <Rect key={i} x={x0 + i * sx} y={y0 - (i + 1) * sy} width={sx + 0.3} height={(i + 1) * sy} fill={i < done ? t.cool : t.faint} opacity={i < done ? 0.35 + (i / n) * 0.65 : 1} />)}
      <Rect x={x0 + n * sx} y={y0 - n * sy} width={30} height={n * sy} fill={done === n ? t.cool : t.faint} />
      {[4, 8].map((i) => <Line key={i} x1={x0 + i * sx} y1={y0 - i * sy} x2={x0 + i * sx} y2={y0} stroke={t.bg} strokeWidth={1.6} />)}
      {who(x0 + n * sx + 16, y0 - n * sy, t.soft)}
      {who(px, py, t.hot)}
      {a.stairs === "breath" || a.stairs === "rest" ? <Path d={`M${f(px - 11)} ${f(py - 30)}q-4 -4 0 -8M${f(px - 17)} ${f(py - 28)}q-7 -7 0 -14`} stroke={t.hot} strokeWidth={1.5} strokeLinecap="round" fill="none" /> : null}
      <Line x1={0} y1={y0} x2={W} y2={y0} stroke={t.line} strokeWidth={1} />
    </>}>
      <T x={0} y={2} w={138} s={9.4} c={t.hot} b>{say}</T>
      <T x={0} y={16} w={112} s={8.2} c={t.soft}>{chestTight(a) ? "Leave the stairs alone until a doctor has seen you" : "Three flights, no lift, a friend at the top"}</T>
      {[1, 2, 3].map((i) => <T key={i} x={x0 + (i * 4 - 2) * sx} y={191} w={56} a="center" s={8.2} c={t.soft}>{`Floor ${i}`}</T>)}
    </Art>
  );
}

/** How muscle tends to change through life, used and unused, with their own age marked. */
function Muscle({ r, t }: P) {
  const x = (age: number) => 8 + ((age - 18) / 72) * 198;
  const keep = (age: number) => (age < 32 ? 62 - 15.4 * Math.sin(((age - 18) / 28) * Math.PI) : 46.6 + Math.pow((age - 32) / 58, 1.5) * 42);
  const lose = (age: number) => (age < 32 ? keep(age) : 46.6 + Math.pow((age - 32) / 58, 1.15) * 112);
  const pts = (g: (n: number) => number) => Array.from({ length: 37 }, (_, i) => 18 + i * 2).map((n) => `${f(x(n))} ${f(g(n))}`);
  const base = 172, me = Math.min(90, r.age), mx = x(me), left = mx > 120;
  return (
    <Art svg={<>
      <Path d={`M${pts(keep).join("L")}L${x(90)} ${base}L${x(18)} ${base}Z`} fill={t.cool} opacity={0.42} />
      <Path d={`M${pts(lose).join("L")}L${x(90)} ${base}L${x(18)} ${base}Z`} fill={t.cool} opacity={0.5} />
      <Path d={`M${pts(keep).join("L")}`} stroke={t.cool} strokeWidth={2.6} fill="none" strokeLinecap="round" />
      <Path d={`M${pts(lose).join("L")}`} stroke={t.ink} strokeWidth={1.4} strokeDasharray="4 3" fill="none" />
      <Line x1={mx} y1={26} x2={mx} y2={base} stroke={t.hot} strokeWidth={1.6} />
      <Circle cx={mx} cy={keep(me)} r={5.5} fill={t.hot} stroke={t.bg} strokeWidth={2} />
      <Line x1={0} y1={base} x2={W} y2={base} stroke={t.line} strokeWidth={1} />
    </>}>
      <T x={left ? mx + 3 : mx - 3} y={9} w={110} a={left ? "right" : "left"} s={9.4} c={t.hot} b>{`You, at ${r.age}`}</T>
      {me < 62 ? <T x={206} y={54} w={80} a="right" s={8.4} c={t.ink}>If you use it</T> : <T x={x(38)} y={30} w={70} a="center" s={8.4} c={t.ink}>If you use it</T>}
      <T x={x(me > 30 && me < 48 ? 58 : 38)} y={148} w={70} a="center" s={8.4} c={t.ink}>If you don&apos;t</T>
      {[20, 40, 60, 80].map((n) => <T key={n} x={x(n)} y={176} w={30} a="center" s={8.2} c={t.soft}>{n}</T>)}
      <T x={107} y={191} w={210} a="center" s={8.2} c={t.soft}>How muscle tends to change with age. A sketch, not a reading of yours.</T>
    </Art>
  );
}

const LUNG = "M-6 22C-14 6 -30 2 -38 22C-50 48 -56 82 -52 98C-49 108 -36 104 -24 98C-10 92 -6 88 -6 76Z";
/** Lungs that show smoke or clear air, and a week of nights with the drinking ones filled in. */
function Habits({ a, t }: P) {
  const smokes = a.smoke === "daily" || a.smoke === "some", line = smokes || a.smoke === "past";
  const nights = a.alcohol === "0" ? 0 : Number(is(a.nights, { "1": "1", "2": "3", "4": "5" }, "1"));
  const cx = line ? 58 : 107, scale = line ? 1 : 1.06, dots = a.smoke === "daily" ? 26 : a.smoke === "some" ? 11 : 0;
  const spots = Array.from({ length: dots }, (_, i) => { const s = i % 2 ? 1 : -1; return { x: cx + s * (16 + ((i * 7) % 24)), y: 40 + ((i * 13) % 56) }; });
  const steps: [string, string][] = [["20 minutes", "Your heart rate settles"], ["A few weeks", "Blood flows better"], ["1 year", "Added heart risk is about half"]];
  return (
    <Art svg={<>
      <G transform={`translate(${cx} ${line ? 4 : 0}) scale(${scale})`}>
        <Path d="M0 0V26M0 24L-12 40M0 24L12 40" stroke={t.line} strokeWidth={5} strokeLinecap="round" fill="none" />
        <Path d={LUNG} fill={t.cool} opacity={smokes ? 0.55 : 1} />
        <Path d={LUNG} transform="scale(-1 1)" fill={t.cool} opacity={smokes ? 0.55 : 1} />
      </G>
      {spots.map((s, i) => <Circle key={i} cx={s.x} cy={s.y} r={2 + (i % 3)} fill={t.dark ? "#0a2a26" : "#4b5a56"} opacity={0.75} />)}
      {line ? <><Line x1={128} y1={24} x2={128} y2={92} stroke={t.line} strokeWidth={1.2} />{[24, 58, 92].map((y, i) => <Circle key={y} cx={128} cy={y} r={4} fill={a.smoke === "past" || i === 0 ? t.hot : t.cool} />)}</> : null}
      {Array.from({ length: 7 }, (_, i) => {
        const x = 8 + i * 29, on = i < nights, maybe = a.nights === "2" && i === 2 || a.nights === "4" && i === 4;
        return <G key={i}><Path d={`M${x} 142h20l-3 13a7.4 7.4 0 0 1 -14 0Z`} fill={on ? t.hot : t.faint} opacity={maybe ? 0.45 : 1} /><Path d={`M${x + 10} 160v14M${x + 4} 175h12`} stroke={on ? t.hot : t.line} opacity={maybe ? 0.45 : 1} strokeWidth={1.6} strokeLinecap="round" /></G>;
      })}
    </>}>
      {line ? <>
        <T x={122} y={2} w={92} s={8.2} c={t.soft}>{a.smoke === "past" ? "Since you stopped" : "After your last one"}</T>
        {steps.map(([n, d], i) => <T key={n} x={138} y={18 + i * 34} w={76} s={8.2} c={t.soft}><Text style={{ color: t.ink, fontWeight: 500 }}>{n}{"\n"}</Text>{d}</T>)}
      </> : null}
      <T x={cx} y={line ? 116 : 113} w={150} a="center" s={8.6} c={t.ink}>{is(a.smoke, { never: "Never smoked", past: "You stopped", some: "You smoke sometimes", daily: "You smoke every day" })}</T>
      <T x={107} y={184} w={214} a="center" s={8.6} c={t.ink}>{a.alcohol === "0" ? "Seven nights, no alcohol" : is(a.nights, { "1": "A drink one night a week at most", "2": "A drink two or three nights a week", "4": "A drink four or more nights a week" })}</T>
    </Art>
  );
}

/** What a worry does at night, the people around them, and what they're looking forward to. */
function Mind({ a, t }: P) {
  const cx = 104, cy = 108, n = a.people === "many" ? 5 : a.people === "few" ? 2 : 0;
  const turns = Number(is(a.mind, { go: "0", round: "2.6", up: "5.2" }, "0"));
  const spin = Array.from({ length: Math.round(turns * 24) + 1 }, (_, i) => { const [x, y] = polar(cx, cy, i * 15, 3 + (i / Math.max(1, turns * 24)) * 19); return `${f(x)} ${f(y)}`; });
  const spots: [number, number][] = [[34, 66], [170, 134], [42, 152], [152, 172], [82, 34]];
  const star = is(a.forward, { soon: "1", far: "0.62", none: "0" }), sx = a.forward === "soon" ? 160 : 190, sy = a.forward === "soon" ? 54 : 26, k = Number(star);
  return (
    <Art svg={<>
      {[46, 72, 98].map((q) => <Circle key={q} cx={cx} cy={cy} r={q} stroke={t.faint} strokeWidth={1.2} fill="none" />)}
      {spots.map(([x, y], i) => i < n
        ? <G key={i}><Line x1={cx} y1={cy} x2={x} y2={y} stroke={t.cool} strokeWidth={1.8} /><Circle cx={x} cy={y} r={11} fill={t.cool} /><Circle cx={x} cy={y - 3} r={3.2} fill={t.bg} /><Path d={`M${x - 5.6} ${y + 6}a5.6 5.4 0 0 1 11.2 0Z`} fill={t.bg} /></G>
        : <Circle key={i} cx={x} cy={y} r={n ? 0 : 9} stroke={t.line} strokeWidth={1.2} strokeDasharray="2.5 2.5" fill="none" />)}
      <Circle cx={cx} cy={cy} r={29} fill={t.hot} />
      {turns ? <Path d={`M${spin.join("L")}`} stroke={t.dark ? t.bg : "#fff"} strokeWidth={1.7} fill="none" strokeLinecap="round" strokeLinejoin="round" /> : <Path d={`M${cx - 16} ${cy}q8 -9 16 0t16 0`} stroke={t.dark ? t.bg : "#fff"} strokeWidth={2.2} fill="none" strokeLinecap="round" />}
      {k ? <Path d="M0 -17L4.4 -5.4L17 -5L7 2.8L10.6 15L0 7.8L-10.6 15L-7 2.8L-17 -5L-4.4 -5.4Z" transform={`translate(${sx} ${sy}) scale(${k})`} fill={t.hot} /> : null}
    </>}>
      <T x={cx} y={140} w={80} a="center" s={8.4} c={t.ink} b>You</T>
      {k ? <T x={214} y={sy + 17} w={64} a="right" s={8} c={t.soft}>{a.forward === "soon" ? "Something good, soon" : "Something good, further off"}</T> : null}
      <T x={107} y={192} w={214} a="center" s={8.6} c={t.ink}>{is(a.people, { many: "Three or more people you could call at 2am", few: "One or two people you could call at 2am", none: "One person is enough to start with" })}</T>
      <T x={0} y={0} w={78} s={8} c={t.soft}>{is(a.mind, { go: "Worries let go", round: "Worries go round for a while", up: "Worries keep turning" })}</T>
    </Art>
  );
}

/** The string test: half their height, against their waist, seen from above. */
function Waist({ a, t }: P) {
  const cx = 107, cy = 82, rx = 82, ry = 56, k = String(a.string);
  const pt = (deg: number, q = 0) => { const v = (deg * Math.PI) / 180; return `${f(cx + (rx + q) * Math.sin(v))} ${f(cy + (ry + q) * Math.cos(v))}`; };
  const [from, to] = k === "no" ? [26, 334] : [4, 356];
  const run = Array.from({ length: 73 }, (_, i) => pt(from + ((to - from) * i) / 72, 9));
  const tested = k === "room" || k === "just" || k === "no";
  return (
    <Art svg={<>
      <Ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={t.cool} opacity={t.dark ? 0.32 : 0.36} />
      <Ellipse cx={cx} cy={cy - 2} rx={rx - 21} ry={ry - 18} fill={t.cool} opacity={0.45} />
      <Path d={`M${run.join("L")}`} stroke={t.hot} strokeWidth={3.4} strokeDasharray={tested ? undefined : "6 6"} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      {k === "room" ? <Path d={`M${pt(4, 9)}q14 10 30 4M${pt(356, 9)}q-16 12 -34 2`} stroke={t.hot} strokeWidth={3.4} fill="none" strokeLinecap="round" /> : null}
      {k === "no" ? <Path d={`M${cx - 30} 155h60M${cx - 30} 151v8M${cx + 30} 151v8`} stroke={t.soft} strokeWidth={1} fill="none" /> : null}
    </>}>
      <T x={cx} y={67} w={104} a="center" s={13} c={t.ink}>Your waist</T>
      <T x={cx} y={85} w={100} a="center" s={8.4} c={t.soft}>seen from above</T>
      <T x={cx} y={163} w={200} a="center" s={9.4} c={t.hot} b>{is(k, { room: "The string goes round, with some left", just: "The string just meets", no: "The string doesn't meet" }, "Try it with a piece of string")}</T>
      <T x={cx} y={177} w={196} a="center" s={8.3} c={t.soft}>{tested ? "The string is half your height. A waist smaller than that is a good sign for blood sugar." : "Cut it as long as you're tall, fold it in half and see if it goes round your waist. It's better if it does."}</T>
    </Art>
  );
}

export const DRAWING: Record<AreaKey, (p: P) => ReactNode> = { energy: Sleep, food: Plate, heart: Stairs, strength: Muscle, habits: Habits, mind: Mind, sugar: Waist };

/** A body with the places they told us about lit up. The outline and organs are those of the check: BodyMap.tsx. */
const ORGANS: Record<string, string> = {
  head: "M174 17c-7-5-15-2-17 4-8 1-11 9-8 15-4 6 0 14 7 15 3 6 12 7 18 3 6 4 15 3 18-3 7-1 11-9 7-15 3-6 0-14-8-15-2-6-10-9-17-4z",
  throat: "M170 84h10v22h-10z",
  lungs: "M165 130c-6-9-15-8-21 1-9 13-14 34-13 51 0 8 6 10 13 7l16-7c5-2 7-6 7-12zM185 130c6-9 15-8 21 1 9 13 14 34 13 51 0 8-6 10-13 7l-10-5c-7-3-11-7-11-14z",
  heart: "M176 156c6-7 17-3 17 7 0 11-11 17-17 23-6-6-15-12-15-23 0-10 10-14 15-7z",
  stomach: "M192 197c5 1 7 5 8 9 13-5 24 3 22 15-2 13-15 20-29 17-8-2-12-7-13-13 9 0 13-5 13-12z",
  liver: "M130 200c14-9 34-10 50-5 5 2 5 7 0 10-13 8-26 19-41 21-10 1-14-19-9-26z",
  kidneys: "M126 238c9-5 15 2 12 11-3 8 0 13-4 19-6 7-14 0-14-12 0-8 1-15 6-18zM224 246c-9-5-15 2-12 11 3 8 0 13 4 19 6 7 14 0 14-12 0-8-1-15-6-18z",
  bladder: "M175 312c13-3 23 5 21 17-2 11-11 17-21 17s-19-6-21-17c-2-12 8-20 21-17z",
};
const GUT = "M150 249h48a7 7 0 0 1 0 14h-44a7 7 0 0 0 0 14h40a7 7 0 0 1 0 14h-22";
const JOINTS = [[94, 142, 11], [256, 142, 11], [73, 224, 9], [277, 224, 9]];
const OUTLINE = "M175 4c26 0 40 19 40 44 0 20-9 36-21 43v12c2 9 14 13 32 18 27 7 40 20 45 46l24 128c3 15-3 23-12 25-10 2-17-4-20-17l-24-104 3 96c1 28 6 52 6 77H102c0-25 5-49 6-77l3-96-24 104c-3 13-10 19-20 17-9-2-15-10-12-25l24-128c5-26 18-39 45-46 18-5 30-9 32-18V91c-12-7-21-23-21-43 0-25 14-44 40-44z";
export function Body({ a, width }: { a: Answers; width: number }) {
  const on = list(a.body), all = on.includes("all"), skin = on.includes("skin");
  const off = "#1f6259", hot = "#FFC247", c = (id: string) => (on.includes(id) || all ? hot : off);
  return (
    <Svg width={width} height={(width * 372) / 246} viewBox="52 0 246 372">
      <Path d={OUTLINE} fill="#14504a" stroke={skin || all ? hot : "#2f7a70"} strokeWidth={skin || all ? 2.6 : 1} />
      {Object.entries(ORGANS).map(([id, d]) => <Path key={id} d={d} fill={c(id)} />)}
      <Path d={GUT} stroke={c("gut")} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      {JOINTS.map(([x, y, q]) => <Circle key={x} cx={x} cy={y} r={q} fill={c("joints")} />)}
    </Svg>
  );
}

/** What can be felt sits above the water. Most of what blood can show sits below it. */
export function Iceberg({ w, h, water }: { w: number; h: number; water: number }) {
  const m = w * 0.27;
  return (
    <Svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ position: "absolute", top: 0, left: 0 }}>
      <Rect x={0} y={0} width={w} height={h} fill="#cfe9e6" />
      <Path d={`M${m - 62} ${water + 4}L${m - 34} ${water - 38}L${m - 12} ${water - 46}L${m + 8} ${water - 76}L${m + 34} ${water - 40}L${m + 66} ${water + 4}Z`} fill="#ffffff" />
      <Path d={`M${m + 8} ${water - 76}L${m + 34} ${water - 40}L${m + 66} ${water + 4}L${m + 14} ${water + 4}L${m - 2} ${water - 34}Z`} fill="#e3f1ef" />
      <Rect x={0} y={water} width={w} height={h - water} fill="#0b4a44" />
      <Path d={`M${m - 74} ${water}L${m + 78} ${water}L${m + 122} ${water + 62}L${m + 96} ${water + 142}L${m + 40} ${water + 214}L${m - 6} ${water + 246}L${m - 58} ${water + 196}L${m - 112} ${water + 118}L${m - 104} ${water + 48}Z`} fill="#1d7a70" />
      <Path d={`M${m + 78} ${water}L${m + 122} ${water + 62}L${m + 96} ${water + 142}L${m + 40} ${water + 214}L${m - 6} ${water + 246}L${m + 22} ${water + 120}L${m + 10} ${water}Z`} fill="#176a61" />
      <Path d={`M0 ${water}${Array.from({ length: Math.ceil(w / 40) }, () => "q10 -5 20 0t20 0").join("")}`} stroke="#7FEFDC" strokeWidth={1.6} fill="none" />
    </Svg>
  );
}

import path from "node:path";
import { Document, Font, Image, Link, Page, Path, Circle, G, Svg, StyleSheet, Text, View, renderToBuffer } from "@react-pdf/renderer";
// Line heights are set on each Text: react-pdf fixes an inherited one at the parent's font size.
import { HURT_YOURSELF, LABELS, and, group, list, type Answers, type Area, type Label, type Report } from "@/lib/check";
import { ageStory, glance, readings, unseen, yearsWords, type AgeStory, type Glance, type Reading } from "@/lib/reading";
import { Body, COLOUR, DRAWING, PAGE_W, PIC_H, photoFor, polar } from "@/lib/server/reportArt";
import { site, talkHref } from "@/lib/site";

/* The report that is emailed after the Healthy Years Check. A4, in points: a cover, the score, the body age and why,
   a reading and a drawing of each area, the promise, then what happens next. Each area gets a page of its own,
   with a photograph and a line drawing over it. The words are in src/lib/reading.ts and the drawings in reportArt.tsx. */

const asset = (f: string) => path.join(process.cwd(), "src/assets/report", f);

Font.register({ family: "Host", fonts: [{ src: asset("HostGrotesk-Regular.ttf") }, { src: asset("HostGrotesk-Medium.ttf"), fontWeight: 500 }] });
// Host Grotesk has no ọ, ẹ or ṣ, so names that use them fall back to Noto Sans letter by letter.
Font.register({ family: "Noto", fonts: [{ src: asset("NotoSans-Fallback.ttf") }, { src: asset("NotoSans-Fallback.ttf"), fontWeight: 500 }] });
Font.registerHyphenationCallback((w) => [w]);

const INK = "#14211f", SOFT = "#46544f", PINE = "#0d3b36";
const PAGE_H = 841.89, STRIP = 44;
const GOLD = "#FFC247", PALE = "#dbe7e4", BODY = "#33413d", MIST = "#edf2f1";

const s = StyleSheet.create({
  page: { fontFamily: ["Host", "Noto"], color: INK, fontSize: 10.5, backgroundColor: "#fff" },
  side: { paddingHorizontal: 42 },
  foot: { position: "absolute", left: 42, right: 42, bottom: 28, lineHeight: 1.3, flexDirection: "row", justifyContent: "space-between", alignItems: "center", fontSize: 9.5, color: PINE },
  h2: { fontSize: 33, lineHeight: 1.12, letterSpacing: -1.1 },
  h3: { fontSize: 15, lineHeight: 1.2, letterSpacing: -0.3 },
});

/** The logo along the bottom of every page. `light` is for photographs and dark pages. */
function Foot({ light }: { light?: boolean }) {
  return (
    <View style={{ position: "absolute", left: 42, right: 42, bottom: 0, height: STRIP, paddingBottom: 12, flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
      {/* eslint-disable-next-line jsx-a11y/alt-text */}
      <Image src={asset(light ? "logo-light.png" : "logo.png")} style={{ height: 18 }} />
      <Link src={`https://${site.domain}`} style={{ color: light ? "#fff" : PINE, textDecoration: "none", fontSize: 9.4 }}>{site.domain}</Link>
    </View>
  );
}
function Photo({ name, h, top = 0 }: { name: string; h: number; top?: number }) {
  // eslint-disable-next-line jsx-a11y/alt-text
  return <Image src={asset(`${name}.jpg`)} style={{ position: "absolute", top, left: 0, width: PAGE_W, height: h, objectFit: "cover" }} />;
}

const KEY: [Label, string][] = [["well", "keep going"], ["eye", "worth some care"], ["look", "worth a proper check"]];


/** Body age as a dial. The dashed ring is their real age. Each area pushes out of it when it adds years, or dips inside when it takes them off. */
function AgeDial({ r, rows }: { r: Report; rows: Area[] }) {
  const w = PAGE_W - 72, h = 396, cx = w / 2, cy = h / 2, R = 96, step = 360 / rows.length, gap = 5;
  const most = Math.max(1, ...rows.map((x) => Math.abs(x.years)));
  const wedge = (from: number, to: number, r0: number, r1: number) => {
    const [a, b] = polar(cx, cy, from, r1), [c, d] = polar(cx, cy, to, r1), [e, f] = polar(cx, cy, to, r0), [g, k] = polar(cx, cy, from, r0);
    return `M${a.toFixed(1)} ${b.toFixed(1)}A${r1} ${r1} 0 0 1 ${c.toFixed(1)} ${d.toFixed(1)}L${e.toFixed(1)} ${f.toFixed(1)}A${r0} ${r0} 0 0 0 ${g.toFixed(1)} ${k.toFixed(1)}Z`;
  };
  return (
    <View style={{ width: w, height: h }}>
      <Svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ position: "absolute" }}>
        <Circle cx={cx} cy={cy} r={R + 58} fill="#f5f8f7" />
        <Circle cx={cx} cy={cy} r={R - 44} fill="#fff" />
        {rows.map((x, i) => {
          const from = i * step + gap / 2, to = (i + 1) * step - gap / 2, flat = Math.abs(x.years) < 0.05;
          const len = flat ? 0 : x.years > 0 ? 8 + (x.years / most) * 46 : 6 + (-x.years / most) * 34;
          const [mx, my] = polar(cx, cy, (from + to) / 2, R), [lx, ly] = polar(cx, cy, (from + to) / 2, R + 58), [kx, ky] = polar(cx, cy, (from + to) / 2, R + 68);
          return (
            <G key={x.key}>
              {flat ? <Circle cx={mx} cy={my} r={4} fill="#12A28F" /> : <Path d={x.years > 0 ? wedge(from, to, R + 1.5, R + len) : wedge(from, to, R - len, R - 1.5)} fill={x.years > 0 ? GOLD : "#12A28F"} />}
              <Path d={`M${lx.toFixed(1)} ${ly.toFixed(1)}L${kx.toFixed(1)} ${ky.toFixed(1)}`} stroke="#9fb0ab" strokeWidth={0.8} />
            </G>
          );
        })}
        <Circle cx={cx} cy={cy} r={R} stroke={INK} strokeWidth={1} strokeDasharray="2 3" fill="none" />
      </Svg>
      <View style={{ position: "absolute", top: cy - 38, left: cx - 48, width: 96, alignItems: "center" }}>
        <Text style={{ fontSize: 8.6, lineHeight: 1.2, color: SOFT }}>Body age</Text>
        <Text style={{ fontSize: 52, lineHeight: 1, letterSpacing: -2.4, color: PINE }}>{r.bodyAge}</Text>
        <Text style={{ fontSize: 8.6, lineHeight: 1.2, color: SOFT, marginTop: 1 }}>Real age {r.age}</Text>
      </View>
      {rows.map((x, i) => {
        const [lx, ly] = polar(cx, cy, (i + 0.5) * step, R + 74), right = lx > cx + 4, mid = Math.abs(lx - cx) < 20, flat = Math.abs(x.years) < 0.05;
        return (
          <View key={x.key} style={{ position: "absolute", width: 150, left: mid ? lx - 75 : right ? lx : lx - 150, top: mid ? ly - 4 : ly - 14, alignItems: mid ? "center" : right ? "flex-start" : "flex-end" }}>
            <Text style={{ fontSize: 11.4, lineHeight: 1.25, fontWeight: 500 }}>{x.name}</Text>
            <Text style={{ fontSize: 10.2, lineHeight: 1.3, color: flat ? SOFT : x.years > 0 ? "#a06a00" : "#0c7d6e" }}>{flat ? "No change" : `${yearsWords(x.years)} ${x.years > 0 ? "older" : "younger"}`}</Text>
          </View>
        );
      })}
    </View>
  );
}

/* The first three pages read like a dashboard: white cards on a pale page, one fact in each. */
const M = 36;
const TINT: Record<Label, string> = { well: "#dff3ef", eye: "#fbf1d6", look: "#ffe3a6" };

function Chip({ label, text }: { label: Label; text?: string }) {
  return (
    <View style={{ alignSelf: "flex-start", flexDirection: "row", alignItems: "center", backgroundColor: TINT[label], borderRadius: 9, paddingVertical: 2.5, paddingLeft: 6, paddingRight: 8 }}>
      <View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: label === "eye" ? "#e2b94a" : COLOUR[label], marginRight: 5 }} />
      <Text style={{ fontSize: 8.6, lineHeight: 1.3, color: INK }}>{text ?? LABELS[label]}</Text>
    </View>
  );
}
/** The seven areas as a wheel. Each piece reaches further out the better it looks; the dotted ring is an ordinary adult. */
function Wheel({ r, areas }: { r: Report; areas: Area[] }) {
  const w = PAGE_W - 72, h = 372, cx = w / 2, cy = h / 2, R0 = 50, span = 70, step = 360 / areas.length, gap = 5;
  const wedge = (from: number, to: number, r0: number, r1: number) => {
    const [a, b] = polar(cx, cy, from, r1), [c, d] = polar(cx, cy, to, r1), [e, f] = polar(cx, cy, to, r0), [g, k] = polar(cx, cy, from, r0);
    return `M${a.toFixed(1)} ${b.toFixed(1)}A${r1} ${r1} 0 0 1 ${c.toFixed(1)} ${d.toFixed(1)}L${e.toFixed(1)} ${f.toFixed(1)}A${r0} ${r0} 0 0 0 ${g.toFixed(1)} ${k.toFixed(1)}Z`;
  };
  return (
    <View style={{ width: w, height: h }}>
      <Svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ position: "absolute" }}>
        {areas.map((x, i) => {
          const from = i * step + gap / 2, to = (i + 1) * step - gap / 2, [lx, ly] = polar(cx, cy, (from + to) / 2, R0 + span + 3), [kx, ky] = polar(cx, cy, (from + to) / 2, R0 + span + 13);
          return (
            <G key={x.key}>
              <Path d={wedge(from, to, R0, R0 + span)} fill="#f0f4f3" />
              <Path d={wedge(from, to, R0, R0 + Math.max(10, (x.level / 100) * span))} fill={DOT[x.label]} />
              <Path d={`M${lx.toFixed(1)} ${ly.toFixed(1)}L${kx.toFixed(1)} ${ky.toFixed(1)}`} stroke="#9fb0ab" strokeWidth={0.8} />
            </G>
          );
        })}
        <Circle cx={cx} cy={cy} r={R0 + span * 0.6} stroke={INK} strokeWidth={1} strokeDasharray="2 3" fill="none" />
      </Svg>
      <View style={{ position: "absolute", top: cy - 30, left: cx - 48, width: 96, alignItems: "center" }}>
        <Text style={{ fontSize: 50, lineHeight: 1, letterSpacing: -2.4, color: PINE }}>{r.score}</Text>
        <Text style={{ fontSize: 8.6, lineHeight: 1.2, color: SOFT, marginTop: 1 }}>out of 100</Text>
      </View>
      {areas.map((x, i) => {
        const [lx, ly] = polar(cx, cy, (i + 0.5) * step, R0 + span + 19), right = lx > cx + 4, mid = Math.abs(lx - cx) < 20;
        return (
          <View key={x.key} style={{ position: "absolute", width: 150, left: mid ? lx - 75 : right ? lx : lx - 150, top: mid ? ly - 4 : ly - 14, alignItems: mid ? "center" : right ? "flex-start" : "flex-end" }}>
            <Text style={{ fontSize: 11.4, lineHeight: 1.25, fontWeight: 500 }}>{x.name}</Text>
            <Text style={{ fontSize: 10.2, lineHeight: 1.3, color: x.label === "well" ? "#0c7d6e" : "#a06a00" }}>{LABELS[x.label]}</Text>
          </View>
        );
      })}
    </View>
  );
}
const ORDER: Label[] = ["look", "eye", "well"];
const one = (x: string) => x.split(/(?<=[.!?])\s/)[0];
/** What to do before anything else. */
function first(r: Report, parts: Reading[]) {
  if (r.mode === "support") return "Tell someone you trust how you've been, or talk to a doctor or a counsellor this week. You don't have to carry this alone.";
  if (r.doctor) { const l = /chest/i.test(r.doctor) ? [] : group(r, "look").map((x) => x.title.toLowerCase()); return l.length ? `${r.doctor} Start with ${and(l.slice(0, 3))}.` : r.doctor; }
  const top = parts.find((x) => x.label !== "well");
  return top ? one(top.start) : "Keep doing what you're doing. Next, let's see whether the inside agrees.";
}

/** Their day as a clock, noon at the top and midnight at the bottom, with what they told us placed around it. */
const HOUR: Record<string, number> = { morning: 7, plate: 13, three: 15, stairs: 17.2, breath: 19.4, alcohol: 21.6, people: 2 };
const DOT: Record<Label, string> = { well: "#12A28F", eye: "#e2b94a", look: "#f0a400" };
function DayClock({ tiles, a }: { tiles: Glance[]; a: Answers }) {
  const w = PAGE_W - 72, h = 384, cx = w / 2, cy = h / 2, R = 108, at = (hr: number) => (hr - 12) * 15;
  const slept = { "4": 4.5, "5": 5.5, "7": 7.5, "9": 9 }[String(a.hours)] ?? 7, sleep = tiles.find((x) => x.id === "hours");
  const bow = (from: number, to: number) => { const [x0, y0] = polar(cx, cy, from, R), [x1, y1] = polar(cx, cy, to, R); return `M${x0.toFixed(1)} ${y0.toFixed(1)}A${R} ${R} 0 ${to - from > 180 ? 1 : 0} 1 ${x1.toFixed(1)} ${y1.toFixed(1)}`; };
  const round = tiles.filter((x) => x.id in HOUR);
  return (
    <View style={{ width: w, height: h }}>
      <Svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ position: "absolute" }}>
        <Path d={bow(at(6), at(18))} stroke="#fbf1d6" strokeWidth={20} fill="none" />
        <Path d={bow(at(18), at(30))} stroke={PALE} strokeWidth={20} fill="none" />
        <Path d={bow(at(23), at(23 + slept))} stroke={PINE} strokeWidth={20} strokeLinecap="round" fill="none" />
        {Array.from({ length: 24 }, (_, i) => { const [x0, y0] = polar(cx, cy, i * 15, R - 17), [x1, y1] = polar(cx, cy, i * 15, R - (i % 6 ? 13 : 20)); return <Path key={i} d={`M${x0.toFixed(1)} ${y0.toFixed(1)}L${x1.toFixed(1)} ${y1.toFixed(1)}`} stroke="#9fb0ab" strokeWidth={0.8} />; })}
        {round.map((x) => {
          const [dx, dy] = polar(cx, cy, at(HOUR[x.id]), R), [lx, ly] = polar(cx, cy, at(HOUR[x.id]), R + 24);
          return <G key={x.id}><Path d={`M${dx.toFixed(1)} ${dy.toFixed(1)}L${lx.toFixed(1)} ${ly.toFixed(1)}`} stroke="#9fb0ab" strokeWidth={0.8} /><Circle cx={dx} cy={dy} r={6.5} fill={x.label ? DOT[x.label] : "#9fb0ab"} stroke="#fff" strokeWidth={2} /></G>;
        })}
      </Svg>
      <Text style={{ position: "absolute", top: cy - R + 24, left: cx - 40, width: 80, textAlign: "center", fontSize: 7.8, color: SOFT }}>Noon</Text>
      <Text style={{ position: "absolute", top: cy + R - 34, left: cx - 40, width: 80, textAlign: "center", fontSize: 7.8, color: SOFT }}>Midnight</Text>
      <View style={{ position: "absolute", top: cy - 24, left: cx - 58, width: 116, alignItems: "center" }}>
        <Text style={{ fontSize: 8.6, lineHeight: 1.2, color: SOFT }}>Sleep most nights</Text>
        <Text style={{ fontSize: 19, lineHeight: 1.12, letterSpacing: -0.5, color: PINE, textAlign: "center", marginTop: 2 }}>{sleep?.value ?? ""}</Text>
        {sleep?.label ? <View style={{ width: 22, height: 4, borderRadius: 2, backgroundColor: DOT[sleep.label], marginTop: 5 }} /> : null}
      </View>
      {round.map((x) => {
        const [lx, ly] = polar(cx, cy, at(HOUR[x.id]), R + 30), right = lx > cx;
        return (
          <View key={x.id} style={{ position: "absolute", width: 160, left: right ? lx : lx - 160, top: ly - 13, alignItems: right ? "flex-start" : "flex-end" }}>
            <Text style={{ fontSize: 8.8, lineHeight: 1.25, color: SOFT }}>{x.title}</Text>
            <Text style={{ fontSize: x.value.length > 30 ? 9.6 : 11.6, lineHeight: 1.22, textAlign: right ? "left" : "right" }}>{x.value}</Text>
          </View>
        );
      })}
    </View>
  );
}


/** A page for one area: a photograph with their own drawing over it, then what it means, where to start and what we'd track. */
function AreaPage({ x, a, r, flip }: { x: Reading; a: Answers; r: Report; flip: boolean }) {
  const Draw = DRAWING[x.key];
  const line = (x.line || x.good).replace(/[.]?$/, ".");
  return (
    <Page size="A4" style={s.page}>
      <View style={{ position: "absolute", top: flip ? PAGE_H - PIC_H : 0, left: 0, width: PAGE_W, height: PIC_H }}>
        <Photo name={photoFor(x.key, a, r.sex)} h={PIC_H} />
        <View style={{ position: "absolute", top: flip && x.key === "habits" ? -24 : 0, left: 0, width: PAGE_W, height: PIC_H }}><Draw a={a} r={r} /></View>
      </View>
      <View style={{ position: "absolute", left: 42, right: 42, top: flip ? 30 : PIC_H + 22, height: PAGE_H - PIC_H - (flip ? 50 : 22 + STRIP), justifyContent: "space-between" }}>
        <View>
          <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
            <Text style={{ fontSize: 34, lineHeight: 1.1, letterSpacing: -1.2 }}>{x.name}</Text>
            <Chip label={x.label} />
          </View>
          <Text style={{ fontSize: line.length > 85 ? 13 : 15.5, lineHeight: 1.35, color: SOFT, marginTop: 6 }}>{line}</Text>
        </View>
        <Text style={{ fontSize: 14.5, lineHeight: 1.45, color: BODY, width: 440 }}>{one(x.means)}</Text>
        <View style={{ backgroundColor: PINE, borderRadius: 14, paddingVertical: 14, paddingHorizontal: 16, flexDirection: "row", alignItems: "center" }}>
          <View style={{ width: 34, height: 34, borderRadius: 17, backgroundColor: x.label === "well" ? "#12A28F" : GOLD, marginRight: 14, alignItems: "center", justifyContent: "center" }}><View style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: PINE }} /></View>
          <View style={{ flex: 1 }}>
            <Text style={{ fontSize: 8.4, lineHeight: 1.3, color: "#4FE3CB", textTransform: "uppercase", letterSpacing: 0.8 }}>{x.label === "well" ? "Keep going" : "Start here"}</Text>
            <Text style={{ fontSize: 13, lineHeight: 1.36, color: "#fff", marginTop: 2 }}>{/doctor|emergency/i.test(x.start) ? x.start : one(x.start)}</Text>
          </View>
        </View>
        <View>
          <Text style={{ fontSize: 9.4, lineHeight: 1.3, color: SOFT, marginBottom: 6 }}>{r.mode === "support" ? "What a doctor may check" : "Markers we may track with you"}</Text>
          <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 6 }}>
            {x.markers.map(([m]) => <Text key={m} style={{ fontSize: 11, lineHeight: 1.3, backgroundColor: MIST, borderRadius: 11, paddingVertical: 4, paddingHorizontal: 11 }}>{m}</Text>)}
          </View>
        </View>
      </View>
      <Foot light={flip} />
    </Page>
  );
}

const HIDDEN = ["Blood pressure", "Cholesterol and ApoB", "Blood sugar", "Your iron store", "How your kidneys filter", "How your liver copes"];
/** What can be felt is at the surface. Most of what a test can show is below it. */
function Below({ a }: { a: Answers }) {
  return (
    <Page size="A4" style={[s.page, { backgroundColor: PINE, color: "#fff" }]}>
      <Photo name="below" h={841} />
      <View style={{ position: "absolute", left: 42, top: 45, width: 470 }}>
        <Text style={s.h2}>What your answers can&apos;t show</Text>
        <Text style={{ fontSize: 13, lineHeight: 1.5, marginTop: 10, width: 380 }}>These sit deeper than how you feel. Only a test can show them.</Text>
      </View>
      <Svg width={14} height={350} viewBox="0 0 14 350" style={{ position: "absolute", left: 42, top: 262 }}>
        <Path d="M4 4V346" stroke="#fff" opacity={0.5} strokeWidth={0.9} />
        {HIDDEN.map((x, i) => <Circle key={x} cx={4} cy={18 + i * 58} r={3.6} fill={GOLD} />)}
      </Svg>
      {HIDDEN.map((x, i) => <Text key={x} style={{ position: "absolute", left: 66, top: 263 + i * 58, fontSize: 27, lineHeight: 1.2, letterSpacing: -0.8 }}>{x}</Text>)}
      <Text style={{ position: "absolute", left: 42, bottom: STRIP + 22, width: 511, fontSize: 14, lineHeight: 1.45 }}>{unseen(a).split(/(?<=[.!?])\s/).slice(2).join(" ")}</Text>
      <Foot light />
    </Page>
  );
}

/** The places and changes that sit outside the seven areas, on a body made of points. */
function BodyPage({ a, r }: { a: Answers; r: Report }) {
  const n = r.extra.length, size = n > 3 ? 11 : 12.4;
  return (
    <Page size="A4" style={[s.page, { backgroundColor: PINE, color: "#fff" }]}>
      <View style={{ position: "absolute", left: -34, top: 166 }}><Body a={a} width={404} /></View>
      <View style={{ position: "absolute", left: 42, top: 45, width: 511 }}>
        <Text style={s.h2}>You also told us</Text>
        <Text style={{ fontSize: 12.5, lineHeight: 1.5, color: PALE, marginTop: 9, width: 400 }}>Outside the seven areas, but they still matter.{list(a.body).some((x) => x !== "none") ? "" : " You said no part of your body is asking for care right now."}</Text>
      </View>
      <View style={{ position: "absolute", left: 384, top: 190, bottom: STRIP + 40, width: 176, justifyContent: "center" }}>
        {r.extra.map((x) => (
          <View key={x.title} style={{ marginBottom: 20 }}>
            <View style={{ width: 9, height: 9, borderRadius: 5, backgroundColor: COLOUR[x.label], marginBottom: 7 }} />
            <Text style={{ fontSize: size + 3.4, lineHeight: 1.25, letterSpacing: -0.3 }}>{x.title}</Text>
            <Text style={{ fontSize: size, lineHeight: 1.48, color: PALE, marginTop: 4 }}>{x.line.replace(/[.]?$/, ".")}</Text>
          </View>
        ))}
      </View>
      <Foot light />
    </Page>
  );
}

/** Their promise, ready to be made. The words are the "Myself" card in Pledge.tsx. */
function PromisePage({ r, date }: { r: Report; date: string }) {
  return (
    <Page size="A4" style={s.page}>
      <Photo name="promise" h={400} />
      <View style={{ position: "absolute", left: 42, right: 42, top: 426, width: 511, height: 352, justifyContent: "space-between" }}>
        <Text style={{ fontSize: 23, lineHeight: 1.36, letterSpacing: -0.5, color: PINE }}>I promise to look after my health while I feel well, to find out what&apos;s happening inside my body, and to act early. For me, and for everyone who wants me around.</Text>
        <View style={{ flexDirection: "row", alignItems: "flex-end", justifyContent: "space-between", borderBottomWidth: 0.9, borderBottomColor: "#9fb0ab", paddingBottom: 9 }}>
          <Text style={{ fontSize: 34, lineHeight: 1.1, letterSpacing: -1.2 }}>{r.name}</Text>
          <Text style={{ fontSize: 11, lineHeight: 1.3, color: SOFT }}>{date}</Text>
        </View>
        <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 28 }}>
          <Text style={{ width: 290, fontSize: 12, lineHeight: 1.5, color: BODY }}>Make it to yourself, or to someone you love. You get a card with both your names on it, to keep and to share.</Text>
          <Link src={`https://www.${site.domain}/loved-ones#promise`} style={{ backgroundColor: GOLD, color: INK, textDecoration: "none", borderRadius: 8, paddingVertical: 12, paddingHorizontal: 22, fontSize: 13, fontWeight: 500 }}>Make your promise</Link>
        </View>
      </View>
      <Foot />
    </Page>
  );
}

function ReportDoc({ r, a, date }: { r: Report; a: Answers; date: string }) {
  const p = r.sex;
  const age: AgeStory = ageStory(r), parts = readings(a, r);
  const rows = [...age.up, ...r.areas.filter((x) => !age.up.includes(x) && !age.down.includes(x)), ...[...age.down].reverse()];
  const notes = r.notes.length > 620 ? 8.2 : r.notes.length > 440 ? 9.2 : 10.4;
  const wait = r.doctor || "Take this page with you if you see a doctor, so they know what you told us.";
  const both = Boolean(site.concierge.whatsapp);
  const sorted = [...r.areas].sort((x, y) => ORDER.indexOf(x.label) - ORDER.indexOf(y.label) || y.years - x.years), well = r.areas.filter((x) => x.label === "well").length;
  const ranked = [...parts].sort((x, y) => ORDER.indexOf(x.label) - ORDER.indexOf(y.label) || y.years - x.years), moves = ranked.slice(0, 3), todo = first(r, ranked), tiles = glance(a);
  return (
    <Document title={`${r.name}, here's how you are today`} author="aurea" creator="aurea" producer="aurea" language="en">
      <Page size="A4" style={s.page}>
        {/* eslint-disable-next-line jsx-a11y/alt-text */}
        <Image src={asset(`cover-${p}.jpg`)} style={{ position: "absolute", top: 0, left: 0, width: PAGE_W, height: 236, objectFit: "cover", objectPosition: "50% 30%" }} />
        <View style={{ position: "absolute", top: 0, left: 0, width: PAGE_W, height: 236, backgroundColor: PINE, opacity: 0.3 }} />
        <View style={{ position: "absolute", left: M, right: M, top: 30, flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
          {/* eslint-disable-next-line jsx-a11y/alt-text */}
          <Image src={asset("logo-light.png")} style={{ height: 24 }} />
          <Text style={{ fontSize: 10.5, color: "#fff" }}>Healthy Years Report · {date}</Text>
        </View>
        <Text style={{ position: "absolute", left: M, top: 124, width: 440, color: "#fff", fontSize: r.name.length > 14 ? 30 : r.name.length > 8 ? 36 : 42, lineHeight: 1.04, letterSpacing: -1.5 }}>{r.name},{"\n"}this is you today.</Text>
        <View style={{ position: "absolute", left: M, top: 250 }}><Wheel r={r} areas={sorted} /></View>
        <Text style={{ position: "absolute", left: M, right: M, top: 624, textAlign: "center", fontSize: 9.4, lineHeight: 1.3, color: SOFT }}>Your Healthy Years Score. Fuller is better. The dotted ring is an ordinary adult.</Text>
        <View style={{ position: "absolute", left: 0, right: 0, top: 650, bottom: 0, backgroundColor: PINE, color: "#fff", paddingHorizontal: M, paddingTop: 22, flexDirection: "row", gap: 22 }}>
          <View style={{ width: 118 }}>
            <Text style={{ fontSize: 8.4, lineHeight: 1.3, color: "#4FE3CB", textTransform: "uppercase", letterSpacing: 0.8 }}>Body age</Text>
            <Text style={{ fontSize: 54, lineHeight: 1, letterSpacing: -2.4, marginTop: 4 }}>{r.bodyAge}</Text>
            <Text style={{ fontSize: 9.6, lineHeight: 1.3, color: PALE, marginTop: 2 }}>{r.bodyAge === r.age ? "The same as you" : `${Math.abs(r.bodyAge - r.age)} year${Math.abs(r.bodyAge - r.age) === 1 ? "" : "s"} ${r.bodyAge > r.age ? "older" : "younger"} than you`}</Text>
          </View>
          <View style={{ width: 110 }}>
            <Text style={{ fontSize: 8.4, lineHeight: 1.3, color: "#4FE3CB", textTransform: "uppercase", letterSpacing: 0.8 }}>Looking well</Text>
            <Text style={{ fontSize: 54, lineHeight: 1, letterSpacing: -2.4, marginTop: 4 }}>{well}<Text style={{ fontSize: 20, letterSpacing: -0.5, color: PALE }}> of 7</Text></Text>
            <View style={{ flexDirection: "row", gap: 4, marginTop: 5 }}>
              {sorted.map((x) => <View key={x.key} style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: DOT[x.label] }} />)}
            </View>
          </View>
          <View style={{ flex: 1, borderLeftWidth: 3, borderLeftColor: GOLD, paddingLeft: 14, height: 92, justifyContent: "center" }}>
            <Text style={{ fontSize: 8.4, lineHeight: 1.3, color: "#4FE3CB", textTransform: "uppercase", letterSpacing: 0.8 }}>Start here</Text>
            <Text style={{ fontSize: todo.length > 150 ? 10.4 : todo.length > 90 ? 12 : 14, lineHeight: 1.36, marginTop: 4 }}>{todo}</Text>
          </View>
        </View>
        <Text style={{ position: "absolute", left: M, width: 400, bottom: STRIP + 4, fontSize: 8.4, color: PALE }}>Based only on your answers. An estimate, not a diagnosis.</Text>
        <Foot light />
      </Page>

      <Page size="A4" style={s.page}>
        <View style={{ paddingHorizontal: M, paddingTop: 40, height: 506 }}>
          <Text style={[s.h2, { fontSize: age.title.length > 30 ? 26 : 30 }]}>{age.title}</Text>
          <AgeDial r={r} rows={rows} />
          <View style={{ flexDirection: "row", justifyContent: "center", gap: 22 }}>
            {([[GOLD, "Outside the ring adds years"], ["#12A28F", "Inside the ring takes years off"]] as const).map(([c, d]) => (
              <View key={d} style={{ flexDirection: "row", alignItems: "center" }}><View style={{ width: 9, height: 9, borderRadius: 2, backgroundColor: c, marginRight: 6 }} /><Text style={{ fontSize: 9.4, lineHeight: 1.3, color: SOFT }}>{d}</Text></View>
            ))}
            <Text style={{ fontSize: 9.4, lineHeight: 1.3, color: SOFT }}>The dotted ring is your real age, {r.age}</Text>
          </View>
        </View>
        <View style={{ flex: 1, backgroundColor: PINE, color: "#fff", paddingHorizontal: M, paddingTop: 16, paddingBottom: STRIP + 2, justifyContent: "space-between" }}>
          <Text style={{ fontSize: age.sum.length > 110 ? 11 : 13.5, lineHeight: 1.35, letterSpacing: -0.2 }}>{age.sum}</Text>
          <View>
            <View style={{ position: "absolute", left: 20, right: 20, top: 19, borderTopWidth: 1, borderTopColor: "#4FE3CB", borderStyle: "dashed" }} />
            <View style={{ flexDirection: "row", gap: 18 }}>
              {moves.map((x, i) => (
                <View key={x.key} style={{ flex: 1 }}>
                  <View style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: x.label === "well" ? "#12A28F" : GOLD, borderWidth: 3, borderColor: PINE, alignItems: "center", justifyContent: "center" }}>
                    <Text style={{ fontSize: 17, lineHeight: 1, color: INK, fontWeight: 500 }}>{i + 1}</Text>
                  </View>
                  <Text style={{ fontSize: 8.4, lineHeight: 1.3, color: "#4FE3CB", textTransform: "uppercase", letterSpacing: 0.8, marginTop: 8 }}>{x.label === "well" ? "Keep going" : i ? "Then" : "Start here"}</Text>
                  <Text style={{ fontSize: 13.5, lineHeight: 1.25, marginTop: 1, marginBottom: 4 }}>{x.name}</Text>
                  <Text style={{ fontSize: 10.4, lineHeight: 1.42, color: PALE }}>{one(x.start)}</Text>
                </View>
              ))}
            </View>
          </View>
          <Text style={{ fontSize: 9.2, lineHeight: 1.45, color: PALE }}>Body age is an estimate from your answers. It can move as they do.</Text>
        </View>
        <Foot light />
      </Page>

      <Page size="A4" style={s.page}>
        <View style={{ paddingHorizontal: M, paddingTop: 40 }}>
          <Text style={[s.h2, { fontSize: 30 }]}>Your days and nights, at a glance.</Text>
          <Text style={{ fontSize: 11, lineHeight: 1.45, color: SOFT, marginTop: 6 }}>Green is a good sign. Gold is worth some care. The dark band is your sleep.</Text>
          <DayClock tiles={tiles} a={a} />
          <View style={{ flexDirection: "row", gap: 8 }}>
            {tiles.filter((x) => !(x.id in HOUR) && x.id !== "hours").map((x) => (
              <View key={x.id} style={{ flex: 1, height: 66, borderRadius: 14, padding: 10, backgroundColor: x.label ? TINT[x.label] : MIST, justifyContent: "space-between" }}>
                <Text style={{ fontSize: 8.8, lineHeight: 1.3, color: SOFT }}>{x.title}</Text>
                <Text style={{ fontSize: x.value.length > 18 ? 10.4 : 12.6, lineHeight: 1.2, letterSpacing: -0.2 }}>{x.value}</Text>
                <View style={{ width: 22, height: 4, borderRadius: 2, backgroundColor: x.label ? DOT[x.label] : "#fff" }} />
              </View>
            ))}
          </View>
          <Text style={[s.h3, { marginTop: 14 }]}>What your answers can&apos;t show</Text>
          <View style={{ flexDirection: "row", gap: 6, marginTop: 8 }}>
            {HIDDEN.map((h) => (
              <View key={h} style={{ flex: 1, height: 58, borderRadius: 12, borderWidth: 1, borderColor: "#a9bab5", borderStyle: "dashed", padding: 8, justifyContent: "space-between" }}>
                <Text style={{ fontSize: 9, lineHeight: 1.22 }}>{h}</Text>
                <Text style={{ fontSize: 7.6, lineHeight: 1.2, color: SOFT }}>Not measured yet</Text>
              </View>
            ))}
          </View>
        </View>
        <View style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 118, backgroundColor: MIST, paddingHorizontal: M, paddingTop: 16 }}>
          <Text style={{ fontSize: 13.5, lineHeight: 1.3, letterSpacing: -0.2 }}>You scored {r.score}. An ordinary adult scores about 60.{r.heavy && r.score === 69 ? " We hold it at 69 when something needs attention first." : ""}</Text>
          <View style={{ flexDirection: "row", gap: 18, marginTop: 9 }}>
            {KEY.map(([k, d]) => (
              <View key={k} style={{ flexDirection: "row", alignItems: "center" }}>
                <View style={{ width: 9, height: 9, borderRadius: 5, backgroundColor: DOT[k], marginRight: 6 }} />
                <Text style={{ fontSize: 9.6, lineHeight: 1.3 }}>{LABELS[k]}: <Text style={{ color: SOFT }}>{d}</Text></Text>
              </View>
            ))}
          </View>
        </View>
        <Foot />
      </Page>

      {parts.map((x, i) => <AreaPage key={x.key} x={x} a={a} r={r} flip={i % 2 === 1} />)}
      <Below a={a} />

      {r.extra.length ? <BodyPage a={a} r={r} /> : null}
      {/* Nothing is asked of someone who is low. */}
      {r.mode === "support" || Number(a.interest ?? 0) + Number(a.low ?? 0) >= 3 ? null : <PromisePage r={r} date={date} />}

      <Page size="A4" style={s.page}>
        <View style={{ height: PAGE_H, paddingBottom: STRIP }}>
        <View style={{ flexGrow: 1, color: "#fff", overflow: "hidden" }}>
          {/* eslint-disable-next-line jsx-a11y/alt-text */}
          <Image src={asset(r.mode === "support" ? `face-${p}.jpg` : `next-${p}.jpg`)} style={{ position: "absolute", top: 0, left: 0, width: PAGE_W, height: "100%", objectFit: "cover", objectPosition: r.mode === "support" ? "50% 0%" : "50% 100%" }} />
          {r.mode === "support" ? <View style={{ position: "absolute", top: 0, left: 0, width: PAGE_W, height: "100%", backgroundColor: PINE, opacity: 0.55 }} /> : null}
          <View style={{ position: "absolute", left: 42, right: 42, bottom: 30 }}>
            {r.mode === "support" ? (
              <>
                <Text style={{ fontSize: 31, lineHeight: 1.1, letterSpacing: -1, width: 420 }}>You don&apos;t have to carry this alone.</Text>
                <Text style={{ fontSize: 12, lineHeight: 1.5, color: "#dbe7e4", marginTop: 12, width: 420 }}>A doctor or a counsellor can help, and so can a free support line near you.</Text>
                <Link src="https://findahelpline.com" style={{ alignSelf: "flex-start", marginTop: 16, backgroundColor: "#ffc247", color: INK, textDecoration: "none", borderRadius: 7, paddingVertical: 9, paddingHorizontal: 15, fontSize: 11.5, fontWeight: 500 }}>Find a support line</Link>
                <Text style={{ fontSize: 10, lineHeight: 1.5, color: "#dbe7e4", marginTop: 14, width: 420 }}>{HURT_YOURSELF}</Text>
              </>
            ) : (
              <>
                <Text style={{ fontSize: 31, lineHeight: 1.1, letterSpacing: -1, width: 420 }}>Now let&apos;s see what&apos;s happening inside.</Text>
                <View style={{ flexDirection: "row", gap: 30, alignItems: "flex-end", marginTop: 12 }}>
                  <Text style={{ flex: 1, fontSize: 11.5, lineHeight: 1.5, color: "#dbe7e4" }}>We check more than 150 biomarkers, and our team makes a plan with you.</Text>
                  <View style={{ alignItems: "center" }}>
                    <Link src={talkHref()} style={{ backgroundColor: "#ffc247", color: INK, textDecoration: "none", borderRadius: 7, paddingVertical: 9, paddingHorizontal: 15, fontSize: 11.5, fontWeight: 500 }}>Talk to us to find out more</Link>
                    <Text style={{ fontSize: 9.8, marginTop: 5 }}>{both ? "On WhatsApp or by email" : site.concierge.email}</Text>
                  </View>
                </View>
              </>
            )}
          </View>
        </View>
        <View style={[s.side, { flexDirection: "row", gap: 32, paddingTop: 22, backgroundColor: MIST }]}>
          <View style={{ flex: 1 }}>
            <Text style={s.h3}>While you wait</Text>
            <Text style={{ marginTop: 7, color: "#33413d", fontSize: 10.4, lineHeight: 1.5 }}>{wait}</Text>
            <Text style={{ marginTop: 7, color: "#33413d", fontSize: 10.4, lineHeight: 1.5 }}>If you have chest pain, faint, or find it hard to breathe, get medical help straight away.</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={s.h3}>For your team, or any doctor</Text>
            <Text style={{ marginTop: 7, color: "#33413d", fontSize: notes, lineHeight: 1.45 }}>{r.notes}</Text>
          </View>
        </View>
        <Text style={{ paddingHorizontal: 42, paddingTop: 16, paddingBottom: 12, backgroundColor: MIST, fontSize: 8.8, lineHeight: 1.5, color: SOFT }}>This report is based only on your answers. We haven&apos;t examined you or measured anything, so it isn&apos;t a medical diagnosis and doesn&apos;t replace seeing a doctor. If you feel unwell or something here worries you, see a doctor. In an emergency, call your local emergency number.</Text>
        </View>
        <Foot />
      </Page>
    </Document>
  );
}

export function reportPdf(r: Report, a: Answers, now = new Date()) {
  const date = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "Africa/Lagos" }).format(now);
  return renderToBuffer(<ReportDoc r={r} a={a} date={date} />);
}

import path from "node:path";
import { Document, Font, Image, Link, Page, Path, Circle, G, Svg, StyleSheet, Text, View, renderToBuffer } from "@react-pdf/renderer";
// Line heights are set on each Text: react-pdf fixes an inherited one at the parent's font size.
import { HURT_YOURSELF, LABELS, list, tally, type Answers, type Area, type Label, type Report } from "@/lib/check";
import { ageStory, readings, unseen, yearsWords, type AgeStory, type Reading } from "@/lib/reading";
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

const RANK: Label[] = ["well", "eye", "look"];
const GAP = 26, SEG = (360 - GAP) / 7;

/** One piece per area, drawn as the ring of the aurea logo. */
function Arcs({ r, cx, cy, rad, width }: { r: Report; cx: number; cy: number; rad: number; width: number }) {
  const areas = [...r.areas].sort((a, b) => RANK.indexOf(a.label) - RANK.indexOf(b.label));
  const pad = (width / rad) * 34.5;
  return (
    <>
      {areas.map((x, i) => {
        const [x0, y0] = polar(cx, cy, GAP / 2 + i * SEG + pad, rad), [x1, y1] = polar(cx, cy, GAP / 2 + (i + 1) * SEG - pad, rad);
        return <Path key={x.key} d={`M${x0.toFixed(1)} ${y0.toFixed(1)}A${rad} ${rad} 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)}`} stroke={COLOUR[x.label]} strokeWidth={width} strokeLinecap="round" fill="none" />;
      })}
      <Circle cx={cx} cy={cy - rad} r={width * 0.68} fill="#4FE3CB" />
    </>
  );
}

function Ring({ r }: { r: Report }) {
  const cx = 255.6, cy = 172, rad = 138, w = PAGE_W - 84;
  const areas = [...r.areas].sort((a, b) => RANK.indexOf(a.label) - RANK.indexOf(b.label));
  return (
    <View style={{ width: w, height: 352 }}>
      <Svg width={w} height={352} viewBox={`0 0 ${w} 352`} style={{ position: "absolute" }}>
        {Array.from({ length: 120 }, (_, i) => { const [x0, y0] = polar(cx, cy, i * 3, rad - 20), [x1, y1] = polar(cx, cy, i * 3, rad - 14); return <Path key={i} d={`M${x0.toFixed(1)} ${y0.toFixed(1)}L${x1.toFixed(1)} ${y1.toFixed(1)}`} stroke="#b9c8c4" strokeWidth={0.8} />; })}
        <Arcs r={r} cx={cx} cy={cy} rad={rad} width={9} />
      </Svg>
      {areas.map((x, i) => {
        const [lx, ly] = polar(cx, cy, GAP / 2 + (i + 0.5) * SEG, rad + 17);
        const mid = Math.abs(lx - cx) < 17, right = lx > cx;
        return <Text key={x.key} style={{ position: "absolute", top: ly - (mid ? 0 : 8), width: 118, left: mid ? lx - 59 : right ? lx : lx - 118, textAlign: mid ? "center" : right ? "left" : "right", fontSize: 11, lineHeight: 1.3 }}>{x.name}</Text>;
      })}
      <View style={{ position: "absolute", top: cy - 62, left: cx - 110, width: 220, alignItems: "center" }}>
        <Text style={{ fontSize: 104, lineHeight: 1, letterSpacing: -5, color: PINE }}>{r.score}</Text>
        <Text style={{ color: SOFT, fontSize: 11, marginTop: 6, lineHeight: 1.35, textAlign: "center" }}>Healthy Years Score, out of 100</Text>
      </View>
    </View>
  );
}

const KEY: [Label, string][] = [
  ["well", "What you told us is a good sign. Keep doing what you're doing."],
  ["eye", "Nothing urgent, but it's worth some care now, before it grows."],
  ["look", "This deserves a proper check, so you know what's behind it."],
];

function scoreWords(r: Report) {
  const where = r.score >= 75 ? "well above that" : r.score >= 63 ? "a little above that" : r.score >= 57 ? "about there" : r.score >= 45 ? "a little below that" : "below that";
  return `An ordinary adult would score about 60, and you're ${where}. The score brings together seven parts of your health. The parts that can change your healthy years the most count for more, so smoking, strength and your heart move it further than a single meal does.${r.heavy && r.score === 69 ? " When something needs attention first, we don't let the score go above 69." : ""}`;
}

/** Nought to a hundred, with this person and an ordinary adult on it. */
function ScoreLine({ r }: { r: Report }) {
  const w = PAGE_W - 84, at = (n: number) => 6 + (n / 100) * (w - 12);
  return (
    <View style={{ width: w, height: 62 }}>
      <Svg width={w} height={62} viewBox={`0 0 ${w} 62`} style={{ position: "absolute" }}>
        <Path d={`M${at(0)} 31H${at(100)}`} stroke="#a9bab5" strokeWidth={1.2} strokeLinecap="round" />
        <Path d={`M${at(0)} 31H${at(r.score)}`} stroke={PINE} strokeWidth={3.4} strokeLinecap="round" />
        <Path d={`M${at(60)} 24v14`} stroke={INK} strokeWidth={1.2} />
        <Circle cx={at(r.score)} cy={31} r={8} fill={GOLD} stroke="#fff" strokeWidth={2.4} />
      </Svg>
      <Text style={{ position: "absolute", top: 2, left: Math.min(w - 90, Math.max(0, at(r.score) - 45)), width: 90, textAlign: r.score > 90 ? "right" : r.score < 9 ? "left" : "center", fontSize: 12.5, lineHeight: 1.2, fontWeight: 500 }}>You, {r.score}</Text>
      <Text style={{ position: "absolute", top: 45, left: at(60) - 70, width: 140, textAlign: "center", fontSize: 9.8, lineHeight: 1.2, color: SOFT }}>An ordinary adult, 60</Text>
      <Text style={{ position: "absolute", top: 45, left: 2, fontSize: 9.8, lineHeight: 1.2, color: SOFT }}>0</Text>
      <Text style={{ position: "absolute", top: 45, right: 0, fontSize: 9.8, lineHeight: 1.2, color: SOFT }}>100</Text>
    </View>
  );
}

/** Real age on the left, body age on the right, and one step between them for each area. */
function AgeSteps({ r, rows, height }: { r: Report; rows: Area[]; height: number }) {
  const left = 236, full = PAGE_W - 84, w = full - left, one = height / 7;
  const ends = rows.reduce<number[]>((s, x) => [...s, s[s.length - 1] + x.years], [r.age]);
  const lo = Math.min(...ends), hi = Math.max(...ends), span = Math.max(2, hi - lo);
  const at = (n: number) => left + 6 + ((n - lo) / span) * (w - 76), y = (i: number) => one * i + one / 2;
  return (
    <View style={{ height }}>
      <Svg width={full} height={height} viewBox={`0 0 ${full} ${height}`} style={{ position: "absolute" }}>
        {rows.map((x, i) => <Path key={x.key} d={`M0 ${one * i + 0.4}H${full}`} stroke="#dbe4e1" strokeWidth={0.8} />)}
        <Path d={`M${at(r.age)} 0V${height}`} stroke="#9fb0ab" strokeWidth={0.8} strokeDasharray="1.5 3" />
        {ends.slice(1, -1).map((n, i) => <Path key={i} d={`M${at(n)} ${y(i)}V${y(i + 1)}`} stroke="#9fb0ab" strokeWidth={0.9} />)}
        {rows.map((x, i) => {
          const a = at(ends[i]), b = at(ends[i + 1]), c = x.years > 0 ? GOLD : "#12A28F";
          return <G key={x.key}><Path d={`M${a} ${y(i)}H${b}`} stroke={c} strokeWidth={5} strokeLinecap="round" /><Circle cx={b} cy={y(i)} r={5} fill={c} stroke="#fff" strokeWidth={1.6} /></G>;
        })}
      </Svg>
      {rows.map((x, i) => {
        const line = (x.line || x.good).replace(/[.]?$/, ".");
        return (
          <View key={x.key}>
            <View style={{ position: "absolute", left: 0, top: one * i, height: one, width: left - 20, justifyContent: "center" }}>
              <Text style={{ fontSize: 11.8, lineHeight: 1.25 }}>{x.name}</Text>
              <Text style={{ fontSize: line.length > 80 ? 8 : 9, lineHeight: 1.28, color: SOFT }}>{line}</Text>
            </View>
            <Text style={{ position: "absolute", left: Math.max(at(ends[i]), at(ends[i + 1])) + 11, top: y(i) - 6.5, width: 70, fontSize: 10.4, lineHeight: 1.25 }}>{Math.abs(x.years) < 0.05 ? "No change" : `${x.years > 0 ? "+" : "-"}${yearsWords(x.years)}`}</Text>
          </View>
        );
      })}
    </View>
  );
}
function Ages({ r }: { r: Report }) {
  const num = { fontSize: 92, lineHeight: 1, letterSpacing: -4 } as const, cap = { fontSize: 11.5, lineHeight: 1.3, color: SOFT, marginTop: 4 } as const;
  return (
    <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", height: 122 }}>
      <View><Text style={[num, { color: "#8fa39d" }]}>{r.age}</Text><Text style={cap}>Your real age</Text></View>
      <Svg width={200} height={60} viewBox="0 0 200 60">
        {Array.from({ length: 25 }, (_, i) => <Circle key={i} cx={6 + i * 7.6} cy={30} r={0.9 + i * 0.12} fill={i > 21 ? GOLD : "#9fb0ab"} />)}
      </Svg>
      <View style={{ alignItems: "flex-end" }}><Text style={[num, { color: PINE }]}>{r.bodyAge}</Text><Text style={cap}>Your body age</Text></View>
    </View>
  );
}

const body = { fontSize: 11, lineHeight: 1.52, color: BODY } as const;

/** A page for one area: a photograph with their own drawing over it, then what it means, where to start and what we'd track. */
function AreaPage({ x, a, r, flip }: { x: Reading; a: Answers; r: Report; flip: boolean }) {
  const side = x.start.length + x.told.join(". ").length, n = Math.max(x.means.length, side * 1.45), size = n > 480 ? 10.2 : n > 400 ? 10.8 : n > 300 ? 11.8 : 13, small = size - 0.8;
  const Draw = DRAWING[x.key], text = { fontSize: size, lineHeight: 1.5, color: BODY } as const;
  const head = { fontSize: 11.4, lineHeight: 1.3, fontWeight: 500, color: INK, marginBottom: 4 } as const;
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
            <Text style={{ fontSize: 28, lineHeight: 1.12, letterSpacing: -0.9 }}>{x.name}</Text>
            <View style={{ flexDirection: "row", alignItems: "center" }}>
              <View style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: COLOUR[x.label], marginRight: 7 }} />
              <Text style={{ fontSize: 11, lineHeight: 1.3 }}>{LABELS[x.label]}</Text>
            </View>
          </View>
          <Text style={{ fontSize: line.length > 85 ? 11.6 : 13, lineHeight: 1.35, color: SOFT, marginTop: 4 }}>{line}</Text>
        </View>
        <View style={{ flexDirection: "row", gap: 30 }}>
          <View style={{ width: 280 }}><Text style={head}>What it means</Text><Text style={text}>{x.means}</Text></View>
          <View style={{ flex: 1 }}>
            <Text style={head}>A good place to start</Text>
            <Text style={[text, { fontSize: small }]}>{x.start}</Text>
            <Text style={[head, { marginTop: 9 }]}>What you told us</Text>
            <Text style={{ fontSize: small - 0.7, lineHeight: 1.42, color: SOFT }}>{x.told.map((q) => `${q}.`).join(" ")}</Text>
          </View>
        </View>
        <View style={{ borderTopWidth: 0.8, borderTopColor: "#c4d0cc", paddingTop: 8 }}>
          <Text style={{ fontSize: 9.4, lineHeight: 1.3, color: SOFT, marginBottom: 4 }}>{r.mode === "support" ? "What a doctor may check" : "Markers we may track with you"}</Text>
          <View style={{ flexDirection: "row", gap: 18 }}>
            {x.markers.map(([m, d]) => (
              <View key={m} style={{ flex: 1 }}>
                <Text style={{ fontSize: x.markers.length > 3 ? 11.4 : 13, lineHeight: 1.25, letterSpacing: -0.2 }}>{m}</Text>
                <Text style={{ fontSize: x.markers.length > 3 ? 8.2 : 8.9, lineHeight: 1.4, color: SOFT, marginTop: 2 }}>{d}</Text>
              </View>
            ))}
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
        <Text style={{ fontSize: 13, lineHeight: 1.5, marginTop: 10, width: 380 }}>You can feel tiredness, an ache, a bad night or a flight of stairs. Those sit near the surface. These sit deeper, and only a test can show them.</Text>
      </View>
      <Svg width={14} height={350} viewBox="0 0 14 350" style={{ position: "absolute", left: 42, top: 262 }}>
        <Path d="M4 4V346" stroke="#fff" opacity={0.5} strokeWidth={0.9} />
        {HIDDEN.map((x, i) => <Circle key={x} cx={4} cy={18 + i * 58} r={3.6} fill={GOLD} />)}
      </Svg>
      {HIDDEN.map((x, i) => <Text key={x} style={{ position: "absolute", left: 66, top: 263 + i * 58, fontSize: 27, lineHeight: 1.2, letterSpacing: -0.8 }}>{x}</Text>)}
      <Text style={{ position: "absolute", left: 42, bottom: STRIP + 22, width: 511, fontSize: 11.8, lineHeight: 1.55 }}>{unseen(a)}</Text>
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
        <Text style={{ fontSize: 12.5, lineHeight: 1.5, color: PALE, marginTop: 9, width: 400 }}>These sit outside the seven areas, so they don&apos;t change your score. They still matter.{list(a.body).some((x) => x !== "none") ? "" : " You said no part of your body is asking for care right now."}</Text>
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
  return (
    <Document title={`${r.name}, here's how you are today`} author="aurea" creator="aurea" producer="aurea" language="en">
      <Page size="A4" style={[s.page, { color: "#fff", backgroundColor: PINE }]}>
        <Photo name={`cover-${p}`} h={841} />
        <View style={{ position: "absolute", left: 42, right: 42, top: 40, flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
          {/* eslint-disable-next-line jsx-a11y/alt-text */}
          <Image src={asset("logo-light.png")} style={{ height: 28 }} />
          <Text style={{ fontSize: 11 }}>{date}</Text>
        </View>
        <Svg width={PAGE_W} height={640} viewBox={`0 0 ${PAGE_W} 640`} style={{ position: "absolute", top: 0, left: 0 }}><Arcs r={r} cx={297.6} cy={338} rad={236} width={5} /></Svg>
        <View style={{ position: "absolute", left: 42, right: 42, bottom: 44 }}>
          <Text style={{ fontSize: r.name.length > 14 ? 40 : r.name.length > 8 ? 50 : 58, lineHeight: 1.02, letterSpacing: -2 }}>{r.name},{"\n"}this is you today.</Text>
          <Text style={{ fontSize: 13, lineHeight: 1.5, color: PALE, marginTop: 16, width: 400 }}>Your Healthy Years Report. Each piece of the ring is a part of your health, and what you told us about it.</Text>
        </View>
      </Page>

      <Page size="A4" style={s.page}>
        <View style={[s.side, { paddingTop: 45, height: 506 }]}>
          <Text style={[s.h2, { width: 470 }]}>{tally(r)}</Text>
          <View style={{ position: "absolute", left: 42, bottom: 0 }}><Ring r={r} /></View>
        </View>
        <View style={[s.side, { flex: 1, backgroundColor: MIST, paddingTop: 18, paddingBottom: STRIP + 2, justifyContent: "space-between" }]}>
          <ScoreLine r={r} />
          <View style={{ flexDirection: "row", gap: 32 }}>
            <View style={{ flex: 1 }}>
              <Text style={s.h3}>What {r.score} means</Text>
              <Text style={[body, { marginTop: 6 }]}>{scoreWords(r)}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={s.h3}>What the colours mean</Text>
              {KEY.map(([k, d]) => (
                <View key={k} style={{ flexDirection: "row", marginTop: 6 }}>
                  <View style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: COLOUR[k], marginRight: 9, marginTop: 3 }} />
                  <Text style={[body, { flex: 1 }]}><Text style={{ color: INK, fontWeight: 500 }}>{LABELS[k]}. </Text>{d}</Text>
                </View>
              ))}
            </View>
          </View>
          <Text style={{ fontSize: 9.4, lineHeight: 1.4, color: SOFT }}>This comes only from what you told us. The score and body age are estimates, and this isn&apos;t a diagnosis.</Text>
        </View>
        <Foot />
      </Page>

      <Page size="A4" style={s.page}>
        <View style={[s.side, { paddingTop: 45, height: 612 }]}>
          <Text style={[s.h2, age.title.length > 30 ? { fontSize: 28, lineHeight: 1.32 } : {}]}>{age.title}</Text>
          <Ages r={r} />
          <Text style={{ fontSize: 11, lineHeight: 1.5, color: BODY, marginTop: 8, marginBottom: 12 }}>{age.intro}</Text>
          <AgeSteps r={r} rows={rows} height={338} />
        </View>
        <View style={[s.side, { flex: 1, backgroundColor: MIST, paddingTop: 17, paddingBottom: STRIP, justifyContent: "space-between" }]}>
          <Text style={{ fontSize: age.sum.length > 110 ? 12 : 15, lineHeight: 1.35, letterSpacing: -0.2 }}>{age.sum}</Text>
          <View style={{ flexDirection: "row", gap: 32 }}>
            <View style={{ flex: 1 }}>
              <Text style={s.h3}>Should you worry?</Text>
              <Text style={[body, { marginTop: 4, fontSize: 10.5, lineHeight: 1.46 }]}>{age.worry}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={s.h3}>What could change it</Text>
              <Text style={[body, { marginTop: 4, fontSize: 10.5, lineHeight: 1.46 }]}>{age.next} It&apos;s still an estimate. Two people can give the same answers and have very different results inside, which is why we measure.</Text>
            </View>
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
                  <Text style={{ flex: 1, fontSize: 11.5, lineHeight: 1.5, color: "#dbe7e4" }}>We check more than 150 biomarkers to help find what&apos;s behind how you&apos;re feeling. Our team of scientists, specialists and medical experts then makes a plan with you, and stays with you all year.</Text>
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

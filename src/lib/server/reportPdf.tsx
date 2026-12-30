import path from "node:path";
import { Document, Font, Image, Link, Page, Path, Circle, Rect, Svg, StyleSheet, Text, View, renderToBuffer } from "@react-pdf/renderer";
// Line heights are set on each Text: react-pdf fixes an inherited one at the parent's font size.
import { LABELS, list, tally, type Answers, type Area, type Label, type Report } from "@/lib/check";
import { ageStory, readings, unseen, yearsWords, type AgeStory, type Reading } from "@/lib/reading";
import { Body, COLOUR, DRAWING, Iceberg, TONES, W, polar, type Tone } from "@/lib/server/reportArt";
import { site, talkHref } from "@/lib/site";

/* The report that is emailed after the Healthy Years Check. A4, in points: a cover, the score, the body age and why,
   a reading and a drawing of each area, the promise, then what happens next. Pages are built from bands of colour that
   fill them edge to edge. The words are in src/lib/reading.ts and the drawings in reportArt.tsx. */

const asset = (f: string) => path.join(process.cwd(), "src/assets/report", f);

Font.register({ family: "Host", fonts: [{ src: asset("HostGrotesk-Regular.ttf") }, { src: asset("HostGrotesk-Medium.ttf"), fontWeight: 500 }] });
// Host Grotesk has no ọ, ẹ or ṣ, so names that use them fall back to Noto Sans letter by letter.
Font.register({ family: "Noto", fonts: [{ src: asset("NotoSans-Fallback.ttf") }, { src: asset("NotoSans-Fallback.ttf"), fontWeight: 500 }] });
Font.registerHyphenationCallback((w) => [w]);

const INK = "#14211f", SOFT = "#46544f", PINE = "#0d3b36";
const PAGE_W = 595.28, PAGE_H = 841.89, STRIP = 34;

const s = StyleSheet.create({
  page: { fontFamily: ["Host", "Noto"], color: INK, fontSize: 10.5, backgroundColor: "#fff" },
  side: { paddingHorizontal: 42 },
  foot: { position: "absolute", left: 42, right: 42, bottom: 28, lineHeight: 1.3, flexDirection: "row", justifyContent: "space-between", alignItems: "center", fontSize: 9.5, color: PINE },
  h2: { fontSize: 28, lineHeight: 1.15, letterSpacing: -0.8 },
  h3: { fontSize: 15, lineHeight: 1.2, letterSpacing: -0.3 },
});

/** The logo along the bottom of every page, on the colour of the band above it. */
function Foot({ t }: { t: Tone }) {
  return (
    <View style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: STRIP + 1, paddingHorizontal: 42, paddingBottom: 8, flexDirection: "row", justifyContent: "space-between", alignItems: "center", backgroundColor: t.bg }}>
      {/* eslint-disable-next-line jsx-a11y/alt-text */}
      <Image src={asset(t.dark ? "logo-light.png" : "logo.png")} style={{ height: 17 }} />
      <Link src={`https://${site.domain}`} style={{ color: t.ink, textDecoration: "none", fontSize: 9 }}>{site.domain}</Link>
    </View>
  );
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
  const cx = 256, cy = 142, rad = 96;
  const areas = [...r.areas].sort((a, b) => RANK.indexOf(a.label) - RANK.indexOf(b.label));
  return (
    <View style={{ width: 512, height: 282, alignSelf: "center" }}>
      <Svg width={512} height={282} viewBox="0 0 512 282" style={{ position: "absolute" }}><Arcs r={r} cx={cx} cy={cy} rad={rad} width={10} /></Svg>
      {areas.map((x, i) => {
        const [lx, ly] = polar(cx, cy, GAP / 2 + (i + 0.5) * SEG, rad + 20);
        const mid = Math.abs(lx - cx) < 17, right = lx > cx;
        return <Text key={x.key} style={{ position: "absolute", top: ly - (mid ? 2 : 8), width: 140, left: mid ? lx - 70 : right ? lx : lx - 140, textAlign: mid ? "center" : right ? "left" : "right", fontSize: 10.8 }}>{x.name}</Text>;
      })}
      <View style={{ position: "absolute", top: 95, left: cx - 70, width: 140, alignItems: "center" }}>
        <Text style={{ fontSize: 56, lineHeight: 1, letterSpacing: -2, color: PINE }}>{r.score}</Text>
        <Text style={{ color: SOFT, fontSize: 10, marginTop: 8, lineHeight: 1.35, textAlign: "center" }}>Healthy Years Score{"\n"}out of 100</Text>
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
function ScoreLine({ r, t }: { r: Report; t: Tone }) {
  const w = PAGE_W - 84, at = (n: number) => 6 + (n / 100) * (w - 12);
  return (
    <View style={{ width: w, height: 86 }}>
      <Svg width={w} height={86} viewBox={`0 0 ${w} 86`} style={{ position: "absolute" }}>
        {Array.from({ length: 51 }, (_, i) => { const on = i * 2 <= r.score; return <Rect key={i} x={at(i * 2) - 2.6} y={on ? 34 : 38} width={5.2} height={on ? 24 : 16} rx={2.6} fill={on ? t.hot : t.faint} />; })}
        <Path d={`M${at(60)} 60v8`} stroke={t.ink} strokeWidth={1.2} />
      </Svg>
      <Text style={{ position: "absolute", top: 7, left: Math.min(w - 90, Math.max(0, at(r.score) - 45)), width: 90, textAlign: r.score > 90 ? "right" : r.score < 9 ? "left" : "center", fontSize: 14, lineHeight: 1.2, color: t.hot, fontWeight: 500 }}>You, {r.score}</Text>
      <Text style={{ position: "absolute", top: 71, left: at(60) - 70, width: 140, textAlign: "center", fontSize: 9.4, lineHeight: 1.2, color: t.soft }}>An ordinary adult, 60</Text>
      <Text style={{ position: "absolute", top: 62, left: 2, fontSize: 9.4, lineHeight: 1.2, color: t.soft }}>0</Text>
      <Text style={{ position: "absolute", top: 62, right: 0, fontSize: 9.4, lineHeight: 1.2, color: t.soft }}>100</Text>
    </View>
  );
}

/** From their real age to their body age, one step for each area. */
function AgeSteps({ r, rows, height }: { r: Report; rows: Area[]; height: number }) {
  const left = 214, w = PAGE_W - 84 - left, one = height / 9;
  const ends = rows.reduce<number[]>((s, x) => [...s, s[s.length - 1] + x.years], [r.age]);
  const lo = Math.min(...ends, r.bodyAge), hi = Math.max(...ends, r.bodyAge), span = Math.max(2, hi - lo);
  const at = (n: number) => 30 + ((n - lo) / span) * (w - 104);
  const y = (i: number) => one * i + one / 2;
  const pill = (n: number, i: number, bg: string, c: string) => (
    <View style={{ position: "absolute", left: left + at(n) - 23, top: y(i) - 13, width: 46, height: 26, borderRadius: 13, backgroundColor: bg, justifyContent: "center" }}>
      <Text style={{ fontSize: 14, lineHeight: 1, textAlign: "center", color: c }}>{n}</Text>
    </View>
  );
  return (
    <View style={{ height }}>
      <Svg width={PAGE_W - 84} height={height} viewBox={`0 0 ${PAGE_W - 84} ${height}`} style={{ position: "absolute" }}>
        {Array.from({ length: 8 }, (_, i) => <Path key={i} d={`M0 ${one * (i + 1)}H${PAGE_W - 84}`} stroke="#e3eae8" strokeWidth={0.8} />)}
        <Path d={`M${left + at(r.age)} 0V${height}`} stroke="#9fb0ab" strokeWidth={0.8} strokeDasharray="2 3" />
        {ends.map((n, i) => <Path key={i} d={`M${left + at(n)} ${y(i)}V${y(i + 1)}`} stroke="#7d918b" strokeWidth={1} />)}
        {Math.abs(ends[7] - r.bodyAge) > 0.6 ? <Path d={`M${left + at(ends[7])} ${y(8)}H${left + at(r.bodyAge)}`} stroke="#7d918b" strokeWidth={1} strokeDasharray="3 3" /> : null}
        {rows.map((x, i) => {
          const a = at(ends[i]), b = at(ends[i + 1]);
          return <Rect key={x.key} x={left + Math.min(a, b) - 1} y={y(i + 1) - 7} width={Math.abs(b - a) + 2} height={14} rx={1.5} fill={x.years > 0 ? "#FFC247" : "#12A28F"} />;
        })}
      </Svg>
      <Text style={{ position: "absolute", top: y(0) - 8, fontSize: 13, lineHeight: 1.2 }}>Your real age</Text>
      {pill(r.age, 0, "#dbe7e4", INK)}
      {rows.map((x, i) => {
        const line = (x.line || x.good).replace(/[.]?$/, "."), end = Math.max(at(ends[i]), at(ends[i + 1]));
        return (
          <View key={x.key}>
            <View style={{ position: "absolute", left: 0, top: y(i + 1) - one / 2, height: one, width: left - 14, justifyContent: "center" }}>
              <Text style={{ fontSize: 10.8, lineHeight: 1.25 }}>{x.name}</Text>
              <Text style={{ fontSize: line.length > 62 ? 7.8 : 8.6, lineHeight: 1.28, color: SOFT }}>{line}</Text>
            </View>
            <Text style={{ position: "absolute", left: left + end + 7, top: y(i + 1) - 6, width: 70, fontSize: 9.6, lineHeight: 1.25 }}>{Math.abs(x.years) < 0.05 ? "No change" : `${x.years > 0 ? "+" : "-"}${yearsWords(x.years)}`}</Text>
          </View>
        );
      })}
      <Text style={{ position: "absolute", top: y(8) - 8, fontSize: 13, lineHeight: 1.2 }}>Your body age</Text>
      {pill(r.bodyAge, 8, PINE, "#fff")}
    </View>
  );
}

const body = { fontSize: 10.5, lineHeight: 1.52, color: "#33413d" } as const;

/** Half a page for one area: what they said, a drawing of it, what it means, where to start and what we'd track. */
function AreaBand({ x, a, r, t, height }: { x: Reading; a: Answers; r: Report; t: Tone; height: number }) {
  const long = x.means.length + x.start.length, size = long > 640 ? 9 : long > 540 ? 9.5 : long > 430 ? 10 : 10.8;
  const Draw = DRAWING[x.key], text = { fontSize: size, lineHeight: 1.47, color: t.ink } as const;
  const head = { fontSize: 9.8, lineHeight: 1.3, color: t.dark ? t.cool : "#0b5d55", fontWeight: 500, marginBottom: 3 } as const;
  return (
    <View wrap={false} style={{ height, backgroundColor: t.bg, paddingHorizontal: 42, paddingTop: 26, paddingBottom: 14, justifyContent: "space-between" }}>
      <View>
        <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
          <Text style={{ fontSize: 23, lineHeight: 1.15, letterSpacing: -0.6, color: t.ink }}>{x.name}</Text>
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <View style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: COLOUR[x.label], borderWidth: 1, borderColor: t.dark ? COLOUR[x.label] : "#8a9a95", marginRight: 6 }} />
            <Text style={{ fontSize: 10.4, lineHeight: 1.3, color: t.ink }}>{LABELS[x.label]}</Text>
          </View>
        </View>
        <Text style={{ fontSize: 9.4, lineHeight: 1.42, color: t.soft, marginTop: 6 }}>{x.told.map((s) => `${s}.`).join(" ")}</Text>
      </View>
      <View style={{ flexDirection: "row", gap: 24, alignItems: "center" }}>
        <Draw a={a} r={r} t={t} />
        <View style={{ width: PAGE_W - 84 - W - 24 }}>
          <Text style={head}>What it means</Text>
          <Text style={text}>{x.means}</Text>
          <Text style={[head, { marginTop: 8 }]}>A good place to start</Text>
          <Text style={text}>{x.start}</Text>
        </View>
      </View>
      <View style={{ borderTopWidth: 0.8, borderTopColor: t.line, paddingTop: 7 }}>
        <Text style={{ fontSize: 8.8, lineHeight: 1.3, color: t.soft, marginBottom: 4 }}>{r.mode === "support" ? "What a doctor may check" : "Markers we may track with you"}</Text>
        <View style={{ flexDirection: "row", gap: 16 }}>
          {x.markers.map(([n, d]) => (
            <View key={n} style={{ flex: 1 }}>
              <Text style={{ fontSize: 10.2, lineHeight: 1.3, color: t.ink, fontWeight: 500 }}>{n}</Text>
              <Text style={{ fontSize: x.markers.length > 3 ? 7.9 : 8.6, lineHeight: 1.38, color: t.soft, marginTop: 1 }}>{d}</Text>
            </View>
          ))}
        </View>
      </View>
    </View>
  );
}

const HIDDEN = ["Blood pressure", "ApoB and cholesterol", "HbA1c and insulin", "Ferritin, your iron store", "How your kidneys filter", "How your liver copes"];
function Below({ a, height }: { a: Answers; height: number }) {
  const water = 138, white = { color: "#fff" } as const;
  return (
    <View wrap={false} style={{ height, overflow: "hidden" }}>
      <Iceberg w={PAGE_W} h={height} water={water} />
      <Text style={{ position: "absolute", left: 42, top: 24, fontSize: 23, lineHeight: 1.15, letterSpacing: -0.6 }}>What your answers can&apos;t show</Text>
      <View style={{ position: "absolute", left: 300, top: 74, width: 253 }}>
        <Text style={{ fontSize: 10.4, lineHeight: 1.3, fontWeight: 500 }}>What you can feel</Text>
        <Text style={{ fontSize: 10, lineHeight: 1.45, color: SOFT, marginTop: 2 }}>Tiredness, aches, a bad night, a flight of stairs.</Text>
      </View>
      <View style={{ position: "absolute", left: 60, top: water + 24, width: 200 }}>
        {HIDDEN.map((x) => <Text key={x} style={[white, { fontSize: 10.2, lineHeight: 1.3, textAlign: "center", marginBottom: 14 }]}>{x}</Text>)}
      </View>
      <View style={{ position: "absolute", left: 300, top: water + 24, width: 253 }}>
        <Text style={{ fontSize: 10.4, lineHeight: 1.3, fontWeight: 500, color: "#7FEFDC" }}>What only a test can show</Text>
        <Text style={{ fontSize: 12, lineHeight: 1.55, color: "#fff", marginTop: 5 }}>{unseen(a)}</Text>
      </View>
    </View>
  );
}

/** The places and changes that sit outside the seven areas, on a drawing of the body. */
function BodyPage({ a, r }: { a: Answers; r: Report }) {
  const t = TONES.pine, n = r.extra.length, size = n > 7 ? 9.6 : n > 4 ? 10.6 : n > 2 ? 12 : 14.5;
  return (
    <Page size="A4" style={[s.page, { backgroundColor: t.bg, color: t.ink }]}>
      <Svg width={PAGE_W} height={800} viewBox={`0 0 ${PAGE_W} 800`} style={{ position: "absolute", top: 0, left: 0 }}>
        {[150, 230, 310, 390, 470].map((q) => <Circle key={q} cx={195} cy={455} r={q} stroke="#124640" strokeWidth={14} fill="none" />)}
      </Svg>
      <View style={{ position: "absolute", left: 22, top: 196 }}><Body a={a} width={346} /></View>
      <View style={{ position: "absolute", left: 42, top: 45, width: 511 }}>
        <Text style={s.h2}>You also told us.</Text>
        <Text style={{ fontSize: 11.5, lineHeight: 1.5, color: t.soft, marginTop: 8, width: 300 }}>These sit outside the seven areas, so they don&apos;t change your score. They still matter.{list(a.body).some((x) => x !== "none") ? "" : " You said no part of your body is asking for care right now."}</Text>
      </View>
      <View style={{ position: "absolute", left: 386, top: 118, bottom: STRIP + 16, width: 172, justifyContent: "center" }}>
        {r.extra.map((x) => (
          <View key={x.title} style={{ marginBottom: n > 7 ? 9 : 17, borderLeftWidth: 2, borderLeftColor: COLOUR[x.label], paddingLeft: 10 }}>
            <Text style={{ fontSize: size + 0.6, lineHeight: 1.3, fontWeight: 500 }}>{x.title}</Text>
            <Text style={{ fontSize: size - 0.8, lineHeight: 1.45, color: t.soft, marginTop: 2 }}>{x.line.replace(/[.]?$/, ".")}</Text>
          </View>
        ))}
      </View>
      <Foot t={t} />
    </Page>
  );
}

/** One promise card, as the site draws it: see Pledge.tsx. */
function PromiseCard({ photo, title, words, name, date, w, x, y, turn }: { photo: string; title: string; words: string; name: string; date: string; w: number; x: number; y: number; turn: number }) {
  const k = w / 1080;
  return (
    <View style={{ position: "absolute", left: x, top: y, width: w + 6, height: 1350 * k + 6, padding: 3, backgroundColor: "#ffffff", transform: `rotate(${turn}deg)` }}>
      <View style={{ position: "absolute", left: 3, top: 3, width: w, height: 1350 * k, backgroundColor: PINE }}>
      {/* eslint-disable-next-line jsx-a11y/alt-text */}
      <Image src={asset(`promise-${photo}.jpg`)} style={{ width: w, height: 640 * k, objectFit: "cover" }} />
      <View style={{ position: "absolute", left: 80 * k, top: 700 * k, width: 920 * k }}>
        <Text style={{ fontSize: 60 * k, lineHeight: 1.15, color: "#fff", fontWeight: 500 }}>{title}</Text>
        <Text style={{ fontSize: 40 * k, lineHeight: 1.38, color: "#dbe7e4", marginTop: 14 * k }}>{words}</Text>
      </View>
      <View style={{ position: "absolute", left: 80 * k, bottom: 56 * k, width: 920 * k }}>
        <Text style={{ fontSize: 40 * k, lineHeight: 1.2, color: "#FFC247", fontWeight: 500 }}>{name}</Text>
        <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginTop: 10 * k }}>
          {/* eslint-disable-next-line jsx-a11y/alt-text */}
          <Image src={asset("logo-light.png")} style={{ height: 50 * k }} />
          <Text style={{ fontSize: 26 * k, lineHeight: 1.2, color: "#bfd0cc" }}>{date}</Text>
        </View>
      </View>
      </View>
    </View>
  );
}
const SELF = "I promise to look after my health while I feel well, to find out what's happening inside my body, and to act early. For me, and for everyone who wants me around.";
const MUM = "Mum, you've looked after me all my life. I promise to look after your health now, to catch things early, and to give us many more good years together.";
const CHILD = "Your health matters to me, wherever life takes you. I promise to help you look after it, so you can enjoy every year ahead of you.";

function PromisePage({ r, date }: { r: Report; date: string }) {
  const kid = r.sex === "m" ? "son" : "daughter", card = { name: r.name, date };
  return (
    <Page size="A4" style={[s.page, { backgroundColor: "#d3ece6" }]}>
      <Svg width={PAGE_W} height={700} viewBox={`0 0 ${PAGE_W} 700`} style={{ position: "absolute", top: 0, left: 0 }}>
        {[190, 270, 350, 430, 510].map((q) => <Circle key={q} cx={297.6} cy={430} r={q} stroke="#bcdfd7" strokeWidth={14} fill="none" />)}
      </Svg>
      <View style={{ position: "absolute", left: 42, top: 45, width: 511 }}>
        <Text style={[s.h2, { fontSize: 34, letterSpacing: -1.1 }]}>Now make a promise.</Text>
        <Text style={{ fontSize: 12.5, lineHeight: 1.5, color: "#33413d", marginTop: 10, width: 440 }}>You&apos;ve seen where you are today. Put your name to more healthy years, for yourself or for someone you love. It takes a minute, and you get a card to keep and share.</Text>
      </View>
      <PromiseCard {...card} photo="mum" title="My promise to Mum" words={MUM} w={262} x={22} y={226} turn={-7} />
      <PromiseCard {...card} photo={kid} title={`My promise to my ${kid}`} words={CHILD} w={262} x={305} y={226} turn={7} />
      <PromiseCard {...card} photo="self" title="My promise to myself" words={SELF} w={322} x={133.6} y={202} turn={0} />
      <View style={{ position: "absolute", left: 0, right: 0, top: 640, bottom: STRIP, backgroundColor: PINE, alignItems: "center", justifyContent: "center" }}>
        <Text style={{ fontSize: 17, lineHeight: 1.3, letterSpacing: -0.3, color: "#fff", marginBottom: 14 }}>Who will you make yours to?</Text>
        <Link src={`https://www.${site.domain}/loved-ones#promise`} style={{ backgroundColor: "#ffc247", color: INK, textDecoration: "none", borderRadius: 8, paddingVertical: 12, paddingHorizontal: 26, fontSize: 13.5, fontWeight: 500 }}>Make your promise</Link>
        <Text style={{ fontSize: 9.6, lineHeight: 1.4, color: "#c9dad6", marginTop: 10 }}>Or go to {site.domain}/loved-ones</Text>
      </View>
      <Foot t={TONES.pine} />
    </Page>
  );
}

/** The colours of each pair of areas. The seventh area shares its page with what answers can't show. */
const ICE: Tone = { ...TONES.pine, bg: "#0b4a44" };
const BANDS: [Tone, Tone][] = [[TONES.pine, TONES.mist], [TONES.teal, TONES.mint], [TONES.pine, TONES.mist], [TONES.mint, ICE]];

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
        <View style={{ height: 841 }}>
          <View style={{ position: "absolute", left: 42, right: 42, top: 40, flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
            {/* eslint-disable-next-line jsx-a11y/alt-text */}
            <Image src={asset("logo-light.png")} style={{ height: 28 }} />
            <Text style={{ fontSize: 11, color: "#dbe7e4" }}>{date}</Text>
          </View>
          {/* eslint-disable-next-line jsx-a11y/alt-text */}
          <Image src={asset(`face-${p}.jpg`)} style={{ position: "absolute", left: 297.6 - 186, top: 342 - 186, width: 372, height: 372, borderRadius: 186, objectFit: "cover" }} />
          <Svg width={595} height={600} viewBox="0 0 595 600" style={{ position: "absolute", top: 42, left: 0 }}><Arcs r={r} cx={297.6} cy={300} rad={212} width={11} /></Svg>
          <View style={{ position: "absolute", left: 42, right: 42, bottom: 46 }}>
            <Text style={{ fontSize: r.name.length > 14 ? 33 : r.name.length > 8 ? 40 : 44, lineHeight: 1.08, letterSpacing: -1.4 }}>{r.name}, this is you today.</Text>
            <Text style={{ fontSize: 12.5, lineHeight: 1.5, color: "#dbe7e4", marginTop: 14, width: 390 }}>Your Healthy Years Report. Each piece of the ring is a part of your health, and what you told us about it.</Text>
          </View>
        </View>
      </Page>

      <Page size="A4" style={s.page}>
        <View style={[s.side, { paddingTop: 45, height: 412 }]}>
          <Text style={[s.h2, { width: 430 }]}>{tally(r)}</Text>
          <View style={{ position: "absolute", left: 0, right: 0, bottom: 8 }}><Ring r={r} /></View>
        </View>
        <View style={[s.side, { flex: 1, backgroundColor: PINE, color: "#fff", paddingTop: 22, paddingBottom: STRIP + 12, justifyContent: "space-between" }]}>
          <ScoreLine r={r} t={TONES.pine} />
          <View style={{ flexDirection: "row", gap: 32 }}>
            <View style={{ flex: 1 }}>
              <Text style={s.h3}>What {r.score} means</Text>
              <Text style={[body, { fontSize: 11.4, marginTop: 7, color: "#dbe7e4" }]}>{scoreWords(r)}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={s.h3}>What the colours mean</Text>
              {KEY.map(([k, d]) => (
                <View key={k} style={{ flexDirection: "row", marginTop: 8 }}>
                  <View style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: COLOUR[k], marginRight: 9, marginTop: 3 }} />
                  <Text style={[body, { fontSize: 11.4, flex: 1, color: "#dbe7e4" }]}><Text style={{ color: "#fff", fontWeight: 500 }}>{LABELS[k]}. </Text>{d}</Text>
                </View>
              ))}
            </View>
          </View>
          <Text style={{ fontSize: 9.2, lineHeight: 1.4, color: "#c9dad6" }}>This comes only from what you told us. The score and body age are estimates, and this isn&apos;t a diagnosis.</Text>
        </View>
        <Foot t={TONES.pine} />
      </Page>

      <Page size="A4" style={s.page}>
        <View style={[s.side, { paddingTop: 45, height: 600 }]}>
          <Text style={s.h2}>{age.title}</Text>
          <Text style={{ fontSize: 11, lineHeight: 1.5, color: "#33413d", marginTop: 9, marginBottom: 12 }}>{age.intro}</Text>
          <AgeSteps r={r} rows={rows} height={434} />
        </View>
        <View style={[s.side, { flex: 1, backgroundColor: "#d3ece6", paddingTop: 20, paddingBottom: STRIP + 8, justifyContent: "space-between" }]}>
          <Text style={{ fontSize: 13.5, lineHeight: 1.4, letterSpacing: -0.2 }}>{age.sum}</Text>
          <View style={{ flexDirection: "row", gap: 32 }}>
            <View style={{ flex: 1 }}>
              <Text style={s.h3}>Should you worry?</Text>
              <Text style={[body, { marginTop: 5, fontSize: 10 }]}>{age.worry}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={s.h3}>What could change it</Text>
              <Text style={[body, { marginTop: 5, fontSize: 10 }]}>{age.next} It&apos;s still an estimate. Two people can give the same answers and have very different results inside, which is why we measure.</Text>
            </View>
          </View>
        </View>
        <Foot t={TONES.mint} />
      </Page>

      {BANDS.map(([top, low], n) => {
        const h = (PAGE_H - STRIP) / 2, [x, y] = parts.slice(n * 2, n * 2 + 2);
        return (
          <Page key={n} size="A4" style={s.page}>
            <AreaBand x={x} a={a} r={r} t={top} height={h} />
            {y ? <AreaBand x={y} a={a} r={r} t={low} height={h} /> : <Below a={a} height={h} />}
            <Foot t={y ? low : ICE} />
          </Page>
        );
      })}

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
        <View style={[s.side, { flexDirection: "row", gap: 32, paddingTop: 22, backgroundColor: "#edf2f1" }]}>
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
        <Text style={{ paddingHorizontal: 42, paddingTop: 16, paddingBottom: 12, backgroundColor: "#edf2f1", fontSize: 8.8, lineHeight: 1.5, color: SOFT }}>This report is based only on your answers. We haven&apos;t examined you or measured anything, so it isn&apos;t a medical diagnosis and doesn&apos;t replace seeing a doctor. If you feel unwell or something here worries you, see a doctor. In an emergency, call your local emergency number.</Text>
        </View>
        <Foot t={TONES.mist} />
      </Page>
    </Document>
  );
}

export function reportPdf(r: Report, a: Answers, now = new Date()) {
  const date = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "Africa/Lagos" }).format(now);
  return renderToBuffer(<ReportDoc r={r} a={a} date={date} />);
}

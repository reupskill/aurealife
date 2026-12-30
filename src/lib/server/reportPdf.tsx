import path from "node:path";
import { Document, Font, Image, Link, Page, Path, Circle, Svg, StyleSheet, Text, View, renderToBuffer } from "@react-pdf/renderer";
// Line heights are set on each Text: react-pdf fixes an inherited one at the parent's font size.
import { LABELS, tally, type Answers, type Area, type Label, type Report } from "@/lib/check";
import { WIDEST, ageStory, readings, unseen, yearsWords, type Reading } from "@/lib/reading";
import { site, talkHref } from "@/lib/site";

/* The report that is emailed after the Healthy Years Check. A4, in points: a cover, the score, the body age and why,
   a reading of each area, then what happens next. The words are in src/lib/reading.ts. */

const asset = (f: string) => path.join(process.cwd(), "src/assets/report", f);

Font.register({ family: "Host", fonts: [{ src: asset("HostGrotesk-Regular.ttf") }, { src: asset("HostGrotesk-Medium.ttf"), fontWeight: 500 }] });
// Host Grotesk has no ọ, ẹ or ṣ, so names that use them fall back to Noto Sans letter by letter.
Font.register({ family: "Noto", fonts: [{ src: asset("NotoSans-Fallback.ttf") }, { src: asset("NotoSans-Fallback.ttf"), fontWeight: 500 }] });
Font.registerHyphenationCallback((w) => [w]);

const INK = "#14211f", SOFT = "#46544f", PINE = "#0d3b36";
const COLOUR: Record<Label, string> = { well: "#12A28F", eye: "#F6DFA4", look: "#FFC247" };

const s = StyleSheet.create({
  page: { fontFamily: ["Host", "Noto"], color: INK, fontSize: 10.5, backgroundColor: "#fff" },
  side: { paddingHorizontal: 42 },
  foot: { position: "absolute", left: 42, right: 42, bottom: 28, lineHeight: 1.3, flexDirection: "row", justifyContent: "space-between", alignItems: "center", fontSize: 9.5, color: PINE },
  h3: { fontSize: 15, lineHeight: 1.2, letterSpacing: -0.3 },
});

function Foot() {
  return (
    <View style={s.foot}>
      {/* eslint-disable-next-line jsx-a11y/alt-text */}
      <Image src={asset("logo.png")} style={{ height: 22 }} />
      <Link src={`https://${site.domain}`} style={{ color: PINE, textDecoration: "none" }}>{site.domain}</Link>
    </View>
  );
}

const RANK: Label[] = ["well", "eye", "look"];
const polar = (cx: number, cy: number, deg: number, q: number) => [cx + q * Math.sin((deg * Math.PI) / 180), cy - q * Math.cos((deg * Math.PI) / 180)];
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

/** One bar per area: years taken off go left, years added go right. */
function AgeBars({ rows }: { rows: Area[] }) {
  const mid = 96, scale = 158 / WIDEST;
  return (
    <View>
      <View style={{ position: "absolute", left: 226 + mid, top: 0, bottom: 0, width: 0.8, backgroundColor: "#9fb0ab" }} />
      {rows.map((x) => {
        const w = Math.max(3, Math.abs(x.years) * scale), older = x.years > 0;
        const none = Math.abs(x.years) < 0.05;
        return (
          <View key={x.key} wrap={false} style={{ flexDirection: "row", borderTopWidth: 0.7, borderTopColor: "#dfe6e4", paddingVertical: 9.5 }}>
            <View style={{ width: 226, paddingRight: 16 }}>
              <Text style={{ fontSize: 11.5, lineHeight: 1.3 }}>{x.name}</Text>
              <Text style={{ fontSize: 9.4, lineHeight: 1.4, color: SOFT, marginTop: 2 }}>{(x.line || x.good).replace(/[.]?$/, ".")}</Text>
            </View>
            <View style={{ width: 285, height: 24, justifyContent: "center" }}>
              {none ? null : <View style={{ position: "absolute", top: 8, height: 8, borderRadius: 4, width: w, left: older ? mid + 3 : mid - 3 - w, backgroundColor: older ? "#FFC247" : "#12A28F" }} />}
              <Text style={{ position: "absolute", top: 5.5, fontSize: 9.4, width: 74, left: none ? mid + 8 : older ? mid + w + 9 : mid - w - 83, textAlign: older || none ? "left" : "right", color: INK }}>{none ? "No change" : `${older ? "+" : "-"}${yearsWords(x.years)}`}</Text>
            </View>
          </View>
        );
      })}
    </View>
  );
}

const small = { fontSize: 9.9, color: PINE, fontWeight: 500, marginBottom: 5, lineHeight: 1.3 } as const;
const body = { fontSize: 10.5, lineHeight: 1.52, color: "#33413d" } as const;

/** Where this person sits on the line, with a tick for an ordinary adult. */
function Scale({ x }: { x: Reading }) {
  const w = 170, at = (n: number) => (n / 100) * w;
  return (
    <View style={{ width: w, height: 30 }}>
      <View style={{ position: "absolute", top: 7, width: w, height: 5, borderRadius: 3, backgroundColor: "#e6ecea" }} />
      <View style={{ position: "absolute", top: 7, width: at(x.level), height: 5, borderRadius: 3, backgroundColor: COLOUR[x.label] }} />
      <View style={{ position: "absolute", top: 3, left: at(60), width: 1, height: 13, backgroundColor: INK }} />
      <Text style={{ position: "absolute", top: 18, left: at(60) - 45, width: 90, textAlign: "center", fontSize: 7.8, color: SOFT }}>Ordinary adult</Text>
    </View>
  );
}

function AreaReading({ x, support }: { x: Reading; support: boolean }) {
  return (
    <View wrap={false} style={{ borderTopWidth: 0.7, borderTopColor: "#cfd9d6", paddingTop: 15, paddingBottom: 18 }}>
      <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start" }}>
        <View>
          <Text style={{ fontSize: 20, lineHeight: 1.15, letterSpacing: -0.5 }}>{x.name}</Text>
          <View style={{ flexDirection: "row", alignItems: "center", marginTop: 6 }}>
            <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: COLOUR[x.label], marginRight: 6 }} />
            <Text style={{ fontSize: 10.2, color: SOFT }}>{LABELS[x.label]}</Text>
          </View>
        </View>
        <Scale x={x} />
      </View>
      <View style={{ flexDirection: "row", gap: 28, marginTop: 14 }}>
        <View style={{ flex: 1.18 }}>
          <Text style={small}>What it means</Text>
          <Text style={body}>{x.means}</Text>
          <Text style={[small, { marginTop: 11 }]}>A good place to start</Text>
          <Text style={body}>{x.start}</Text>
        </View>
        <View style={{ flex: 1 }}>
          <Text style={small}>What you told us</Text>
          {x.told.map((t) => <Text key={t} style={[body, { fontSize: 10.1, lineHeight: 1.42, marginBottom: 2.5 }]}>{t}.</Text>)}
          <Text style={[small, { marginTop: 9 }]}>{support ? "What a doctor may check" : "Markers we may track with you"}</Text>
          {x.markers.map(([n, t]) => (
            <Text key={n} style={[body, { fontSize: 10.1, lineHeight: 1.42, marginBottom: 4.5 }]}><Text style={{ color: INK, fontWeight: 500 }}>{n}. </Text>{t}</Text>
          ))}
        </View>
      </View>
    </View>
  );
}

function ReportDoc({ r, a, date }: { r: Report; a: Answers; date: string }) {
  const p = r.sex;
  const age = ageStory(r), parts = readings(a, r);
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
        <View style={[s.side, { paddingTop: 45 }]}><Text style={{ fontSize: 28, lineHeight: 1.15, letterSpacing: -0.8, width: 430 }}>{tally(r)}</Text></View>
        <View style={{ marginTop: 34 }}><Ring r={r} /></View>
        <View style={[s.side, { flexDirection: "row", gap: 36, marginTop: 40 }]}>
          <View style={{ flex: 1 }}>
            <Text style={s.h3}>What {r.score} means</Text>
            <Text style={[body, { marginTop: 7 }]}>{scoreWords(r)}</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={s.h3}>What the colours mean</Text>
            {KEY.map(([k, t]) => (
              <View key={k} style={{ flexDirection: "row", marginTop: 8 }}>
                <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: COLOUR[k], marginRight: 9, marginTop: 4 }} />
                <Text style={[body, { flex: 1 }]}><Text style={{ color: INK, fontWeight: 500 }}>{LABELS[k]}. </Text>{t}</Text>
              </View>
            ))}
          </View>
        </View>
        <Text style={{ position: "absolute", left: 42, right: 42, bottom: 72, fontSize: 9.5, color: SOFT }}>This comes only from what you told us. The score and body age are estimates, and this isn&apos;t a diagnosis.</Text>
        <Foot />
      </Page>

      <Page size="A4" style={s.page}>
        <View style={[s.side, { paddingTop: 45 }]}>
          <Text style={{ fontSize: 28, lineHeight: 1.15, letterSpacing: -0.8 }}>{age.title}</Text>
          <Text style={{ fontSize: 11.5, lineHeight: 1.55, color: "#33413d", marginTop: 12, width: 450 }}>{age.intro}</Text>
          <View style={{ flexDirection: "row", marginTop: 24, marginBottom: 7 }}>
            <Text style={{ width: 226, fontSize: 9.4, color: SOFT }}>What you told us</Text>
            <Text style={{ width: 90, fontSize: 9.4, color: SOFT, textAlign: "right" }}>Younger</Text>
            <Text style={{ width: 90, fontSize: 9.4, color: SOFT, marginLeft: 13 }}>Older</Text>
          </View>
          <AgeBars rows={rows} />
          <View style={{ borderTopWidth: 0.7, borderTopColor: "#dfe6e4", paddingTop: 13 }}>
            <Text style={{ fontSize: 13.5, lineHeight: 1.45, letterSpacing: -0.2 }}>{age.sum}</Text>
          </View>
          <View style={{ flexDirection: "row", gap: 36, marginTop: 22 }}>
            <View style={{ flex: 1 }}>
              <Text style={s.h3}>Should you worry?</Text>
              <Text style={[body, { marginTop: 7 }]}>{age.worry}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={s.h3}>What could change it</Text>
              <Text style={[body, { marginTop: 7 }]}>{age.next} It&apos;s still an estimate. Two people can give the same answers and have very different results inside, which is why we measure.</Text>
            </View>
          </View>
        </View>
        <Foot />
      </Page>

      {[0, 2, 4, 6].map((n) => (
      <Page key={n} size="A4" style={[s.page, { paddingTop: n ? 45 : 40, paddingBottom: 54 }]}>
        <View style={s.side}>
          {n === 0 ? <Text style={{ fontSize: 28, lineHeight: 1.15, letterSpacing: -0.8, marginBottom: 16 }}>Your health, one part at a time.</Text> : null}
          {parts.slice(n, n + 2).map((x) => <AreaReading key={x.key} x={x} support={r.mode === "support"} />)}
          {n === 6 ? (<>
          {r.extra.length ? (
            <View wrap={false} style={{ borderTopWidth: 0.7, borderTopColor: "#cfd9d6", paddingTop: 16 }}>
              <Text style={{ fontSize: 20, lineHeight: 1.15, letterSpacing: -0.5 }}>You also told us</Text>
              {r.extra.map((x) => (
                <View key={x.title} style={{ marginTop: 11 }}>
                  <Text style={small}>{x.title}</Text>
                  <Text style={body}>{x.line.replace(/[.]?$/, ".")}</Text>
                </View>
              ))}
            </View>
          ) : null}
          {r.extra.length < 3 ? (
            <View wrap={false} style={{ borderTopWidth: 0.7, borderTopColor: "#cfd9d6", paddingTop: 16, marginTop: r.extra.length ? 22 : 0 }}>
              <Text style={{ fontSize: 20, lineHeight: 1.15, letterSpacing: -0.5 }}>What your answers can&apos;t show</Text>
              <Text style={[body, { marginTop: 9, width: 450 }]}>{unseen(a)}</Text>
            </View>
          ) : null}
          </>) : null}
        </View>
        <View fixed style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 60 }}><Foot /></View>
      </Page>
      ))}

      <Page size="A4" style={s.page}>
        <View style={{ height: 440, color: "#fff" }}>
          {/* eslint-disable-next-line jsx-a11y/alt-text */}
          <Image src={asset(r.mode === "support" ? `face-${p}.jpg` : `next-${p}.jpg`)} style={{ position: "absolute", top: 0, left: 0, width: 595.28, height: 440, objectFit: "cover", objectPosition: r.mode === "support" ? "50% 0%" : "50% 100%" }} />
          {r.mode === "support" ? <View style={{ position: "absolute", top: 0, left: 0, width: 595.28, height: 440, backgroundColor: PINE, opacity: 0.55 }} /> : null}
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
        <View style={[s.side, { flexDirection: "row", gap: 36, marginTop: 28 }]}>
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
        <Text style={{ position: "absolute", left: 42, right: 42, bottom: 68, fontSize: 8.8, lineHeight: 1.5, color: SOFT }}>This report is based only on your answers. We haven&apos;t examined you or measured anything, so it isn&apos;t a medical diagnosis and doesn&apos;t replace seeing a doctor. If you feel unwell or something here worries you, see a doctor. In an emergency, call your local emergency number.</Text>
        <Foot />
      </Page>
    </Document>
  );
}

export function reportPdf(r: Report, a: Answers, now = new Date()) {
  const date = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "Africa/Lagos" }).format(now);
  return renderToBuffer(<ReportDoc r={r} a={a} date={date} />);
}

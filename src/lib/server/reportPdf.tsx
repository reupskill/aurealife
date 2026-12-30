import path from "node:path";
import { Document, Font, Image, Link, Page, Path, Circle, Svg, StyleSheet, Text, View, renderToBuffer } from "@react-pdf/renderer";
// Line heights are set on each Text: react-pdf fixes an inherited one at the parent's font size.
import { group, paragraph, tally, type Label, type Report } from "@/lib/check";
import { site, talkHref } from "@/lib/site";

/* The three-page report that is emailed after the Healthy Years Check. A4, in points.
   Photographs already carry their shading and the logo (src/assets/report). */

const asset = (f: string) => path.join(process.cwd(), "src/assets/report", f);

Font.register({ family: "Host", fonts: [{ src: asset("HostGrotesk-Regular.ttf") }, { src: asset("HostGrotesk-Medium.ttf"), fontWeight: 500 }] });
// Host Grotesk has no ọ, ẹ or ṣ, so names that use them fall back to Noto Sans letter by letter.
Font.register({ family: "Noto", fonts: [{ src: asset("NotoSans-Fallback.ttf") }, { src: asset("NotoSans-Fallback.ttf"), fontWeight: 500 }] });
Font.registerHyphenationCallback((w) => [w]);

const INK = "#14211f", SOFT = "#46544f", PINE = "#0d3b36";
const COLOUR: Record<Label, string> = { well: "#12A28F", eye: "#F6DFA4", look: "#FFC247" };

const s = StyleSheet.create({
  page: { fontFamily: ["Host", "Noto"], color: INK, fontSize: 10.5, backgroundColor: "#fff" },
  full: { position: "absolute", top: 0, left: 0, width: 595.28, height: 841, objectFit: "cover" },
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

/** One piece per area, drawn as the ring of the aurea logo. */
function Ring({ r }: { r: Report }) {
  const cx = 256, cy = 142, rad = 96, gap = 26, seg = (360 - gap) / 7;
  const areas = [...r.areas].sort((a, b) => ["well", "eye", "look"].indexOf(a.label) - ["well", "eye", "look"].indexOf(b.label));
  const at = (deg: number, q: number) => [cx + q * Math.sin((deg * Math.PI) / 180), cy - q * Math.cos((deg * Math.PI) / 180)];
  return (
    <View style={{ width: 512, height: 282, alignSelf: "center" }}>
      <Svg width={512} height={282} viewBox="0 0 512 282" style={{ position: "absolute" }}>
        {areas.map((x, i) => {
          const [x0, y0] = at(gap / 2 + i * seg + 3.6, rad), [x1, y1] = at(gap / 2 + (i + 1) * seg - 3.6, rad);
          return <Path key={x.key} d={`M${x0.toFixed(1)} ${y0.toFixed(1)}A${rad} ${rad} 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)}`} stroke={COLOUR[x.label]} strokeWidth={10} strokeLinecap="round" fill="none" />;
        })}
        <Circle cx={cx} cy={cy - rad - 2} r={6.8} fill="#4FE3CB" />
      </Svg>
      {areas.map((x, i) => {
        const [lx, ly] = at(gap / 2 + (i + 0.5) * seg, rad + 20);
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

const GROUPS: [Label, string][] = [["well", "Looking well"], ["eye", "Keep an eye on"], ["look", "Look closer"]];

function ReportDoc({ r, date }: { r: Report; date: string }) {
  const p = r.sex;
  const lists = GROUPS.map(([k, t]) => ({ k, t, text: paragraph(group(r, k)) })).filter((g) => g.text);
  const longest = Math.max(...lists.map((g) => g.text.length));
  const size = longest > 560 ? 8.4 : longest > 380 ? 9.4 : 10.6;
  const small = r.notes.length > 620 ? 8.2 : r.notes.length > 440 ? 9.2 : 10.4;
  const wait = r.doctor || "Take this page with you if you see a doctor, so they know what you told us.";
  const both = Boolean(site.concierge.whatsapp);
  return (
    <Document title={`${r.name}, here's how you are today`} author="aurea" creator="aurea" producer="aurea" language="en">
      <Page size="A4" style={[s.page, { color: "#fff", backgroundColor: PINE }]}>
        <View style={{ height: 841 }}>
        {/* eslint-disable-next-line jsx-a11y/alt-text */}
        <Image src={asset(`cover-${p}.jpg`)} style={s.full} />
        <View style={{ position: "absolute", left: 42, right: 42, bottom: 42 }}>
          <Text style={{ fontSize: r.name.length > 14 ? 36 : 43, lineHeight: 1.08, letterSpacing: -1.4, width: 430 }}>{r.name}, here&apos;s how you are today.</Text>
          <View style={{ flexDirection: "row", justifyContent: "space-between", marginTop: 22, fontSize: 11, color: "#dbe7e4" }}>
            <Text>{date}</Text><Text>{site.domain}</Text>
          </View>
        </View>
        </View>
      </Page>

      <Page size="A4" style={s.page}>
        <View style={[s.side, { paddingTop: 45 }]}><Text style={{ fontSize: 28, lineHeight: 1.15, letterSpacing: -0.8, width: 430 }}>{tally(r)}</Text></View>
        <View style={{ marginTop: 34 }}><Ring r={r} /></View>
        <Text style={{ textAlign: "center", color: SOFT, fontSize: 11, marginTop: 10 }}>Your body seems about {r.bodyAge}. You&apos;re {r.age}.</Text>
        <View style={[s.side, { flexDirection: "row", gap: 26, marginTop: 38 }]}>
          {lists.map((g) => (
            <View key={g.k} style={{ flex: 1 }}>
              <View style={{ width: 26, height: 5, borderRadius: 3, backgroundColor: COLOUR[g.k], marginBottom: 11 }} />
              <Text style={s.h3}>{g.t}</Text>
              <Text style={{ marginTop: 6, color: SOFT, fontSize: size, lineHeight: 1.5 }}>{g.text}</Text>
            </View>
          ))}
        </View>
        <Text style={{ position: "absolute", left: 42, right: 42, bottom: 72, fontSize: 9.5, color: SOFT }}>This comes only from what you told us. The score and body age are estimates, and this isn&apos;t a diagnosis.</Text>
        <Foot />
      </Page>

      <Page size="A4" style={s.page}>
        <View style={{ height: 440, color: "#fff" }}>
          {/* eslint-disable-next-line jsx-a11y/alt-text */}
          <Image src={asset(r.mode === "support" ? `cover-${p}.jpg` : `next-${p}.jpg`)} style={{ position: "absolute", top: 0, left: 0, width: 595.28, height: 440, objectFit: "cover", objectPosition: r.mode === "support" ? "50% 0%" : "50% 100%" }} />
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
            <Text style={{ marginTop: 7, color: "#33413d", fontSize: small, lineHeight: 1.45 }}>{r.notes}</Text>
          </View>
        </View>
        <Text style={{ position: "absolute", left: 42, right: 42, bottom: 68, fontSize: 8.8, lineHeight: 1.5, color: SOFT }}>This report is based only on your answers. We haven&apos;t examined you or measured anything, so it isn&apos;t a medical diagnosis and doesn&apos;t replace seeing a doctor. If you feel unwell or something here worries you, see a doctor. In an emergency, call your local emergency number.</Text>
        <Foot />
      </Page>
    </Document>
  );
}

export function reportPdf(r: Report, now = new Date()) {
  const date = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "Africa/Lagos" }).format(now);
  return renderToBuffer(<ReportDoc r={r} date={date} />);
}

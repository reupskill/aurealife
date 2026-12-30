"use client";
/* A promise to look after your own health or someone else's, drawn as a picture to keep and share.
   The picture is made on the visitor's own device. Names are never sent, saved or counted, and ph-no-capture keeps them
   out of session replay. */
import { useEffect, useRef, useState } from "react";

type Kind = { label: string; photo: string; at: [number, number]; who: string; call?: string; hint?: string; body: (to: string) => string };

/** Starts a line with their name when there is one: "Mum, you've…" or "You've…". */
const say = (to: string, line: string) => (to ? `${to}, ${line}` : line[0].toUpperCase() + line.slice(1));

const parent = (to: string) => say(to, "you've looked after me all my life. I promise to look after your health now, to catch things early, and to give us many more good years together.");
const spouse = (to: string) => say(to, "I want all the years with you, and I want them to be healthy ones. I promise to look after us both, and not to wait until something is wrong.");
const child = (to: string) => say(to, "your health matters to me, wherever life takes you. I promise to help you look after it, so you can enjoy every year ahead of you.");
const sibling = (to: string) => say(to, "we grew up together, and I want us to grow old together too. I promise to look out for your health, and to act early when something changes.");
const friend = (to: string) => say(to, "you look out for everybody. I promise to look out for you, so we're still laughing together many years from now.");

/** `call` is what you call them; `who` is how the title names them. */
const KINDS: Kind[] = [
  { label: "Mum", photo: "pink-couple", at: [0.5, 0.3], who: "Mum", call: "Mum", hint: "Mummy, Maami", body: parent },
  { label: "Dad", photo: "pink-couple", at: [0.5, 0.3], who: "Dad", call: "Dad", hint: "Daddy, Popsy", body: parent },
  { label: "Wife", photo: "couple-gift", at: [0.5, 0.4], who: "my wife", body: spouse },
  { label: "Husband", photo: "sofa", at: [0.5, 0.35], who: "my husband", body: spouse },
  { label: "Partner", photo: "home-cooking", at: [0.5, 0.2], who: "my partner", body: spouse },
  { label: "Son", photo: "dad-son", at: [0.5, 0.38], who: "my son", body: child },
  { label: "Daughter", photo: "mum-daughter", at: [0.5, 0.22], who: "my daughter", body: child },
  { label: "Sister", photo: "two-women", at: [0.5, 0.25], who: "my sister", body: sibling },
  { label: "Brother", photo: "brothers", at: [0.5, 0.1], who: "my brother", body: sibling },
  { label: "Friend", photo: "two-women", at: [0.5, 0.25], who: "my friend", body: friend },
  { label: "Someone else", photo: "garden-family", at: [0.5, 0.3], who: "you", body: (to) => say(to, "you matter to me, and so does your health. I promise to help you look after it, so you have many more good years ahead.") },
  { label: "Myself", photo: "garden-family", at: [0.5, 0.3], who: "", body: () => "I promise to look after my health while I feel well, to find out what's happening inside my body, and to act early. For me, and for everyone who wants me around." },
];

const W = 1080, H = 1350, PIC = 640, M = 80;

function lines(c: CanvasRenderingContext2D, text: string, width: number) {
  const out: string[] = [];
  let line = "";
  for (const word of text.split(/\s+/)) {
    const next = line ? `${line} ${word}` : word;
    if (line && c.measureText(next).width > width) { out.push(line); line = word; } else line = next;
  }
  return [...out, line];
}

async function draw(kind: Kind, title: string, body: string, from: string, date: string): Promise<Blob | null> {
  const canvas = document.createElement("canvas");
  canvas.width = W; canvas.height = H;
  const c = canvas.getContext("2d");
  if (!c) return null;
  const family = getComputedStyle(document.body).fontFamily;
  const font = (size: number, weight = 400) => { c.font = `${weight} ${size}px ${family}`; };
  await Promise.all([400, 500].map((w) => document.fonts.load(`${w} 40px ${family}`, title + body + from))).catch(() => {});
  c.fillStyle = "#0d3b36"; c.fillRect(0, 0, W, H);
  try {
    // Fetched rather than linked, so the browser lets us save the finished picture.
    const pic = await createImageBitmap(await (await fetch(`/photos/${kind.photo}-2000.webp`)).blob());
    const s = Math.max(W / pic.width, PIC / pic.height), w = W / s, h = PIC / s;
    c.drawImage(pic, (pic.width - w) * kind.at[0], (pic.height - h) * kind.at[1], w, h, 0, 0, W, PIC);
  } catch { /* Without the photograph the card is plain, and still says everything. */ }
  c.textBaseline = "alphabetic";
  c.fillStyle = "#fff";
  let size = 62;
  do font(size, 500); while (c.measureText(title).width > W - 2 * M && (size -= 2) > 30);
  c.fillText(title, M, PIC + 104);
  c.fillStyle = "#dbe7e4"; font(42);
  lines(c, body, W - 2 * M).forEach((l, i) => c.fillText(l, M, PIC + 186 + i * 58));
  c.fillStyle = "#ffc247"; font(40, 500);
  if (from) c.fillText(from, M, H - 176);
  c.fillStyle = "#bfd0cc"; font(26);
  c.fillText(date, M, H - 132);
  // The logo, from Logo.tsx.
  c.save();
  c.translate(M, H - 92); c.scale(1.2, 1.2);
  c.strokeStyle = "#fff"; c.lineWidth = 3; c.lineCap = c.lineJoin = "round";
  c.stroke(new Path2D("M28 6.14 A16 16 0 1 1 12 6.14")); c.stroke(new Path2D("M12.5 27.5 L20 14 L27.5 27.5"));
  c.fillStyle = "#4fe3cb"; c.beginPath(); c.arc(20, 4.2, 2.8, 0, 7); c.fill();
  c.restore();
  c.fillStyle = "#fff"; font(36, 500); c.fillText("aurea", M + 60, H - 56);
  c.textAlign = "right"; c.fillStyle = "#bfd0cc"; font(26); c.fillText("aurealife.co", W - M, H - 58);
  return new Promise((done) => canvas.toBlob(done, "image/jpeg", 0.92));
}

export function Pledge() {
  const [k, setK] = useState(0);
  const [to, setTo] = useState("");
  const [from, setFrom] = useState("");
  const [src, setSrc] = useState("");
  const [note, setNote] = useState("");
  const file = useRef<File | null>(null);
  const kind = KINDS[k];
  const name = kind.who ? to.trim() : "";
  const named = !name ? kind.who : kind.who.startsWith("my ") ? `${kind.who}, ${name}` : name;
  const title = `My promise to ${named || "myself"}`;
  const body = kind.body(kind.call ? name || kind.call : kind.who === "you" ? name : name.split(" ")[0]);
  const by = from.trim();

  useEffect(() => {
    let live = true, url = "";
    file.current = null;
    // A short wait, so the picture isn't redrawn on every letter.
    const wait = setTimeout(async () => {
      const blob = await draw(kind, title, body, by, new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })).catch(() => null);
      if (!live || !blob) return;
      file.current = new File([blob], "my-aurea-promise.jpg", { type: "image/jpeg" });
      url = URL.createObjectURL(blob);
      setSrc(url);
    }, 250);
    return () => { live = false; clearTimeout(wait); if (url) setTimeout(() => URL.revokeObjectURL(url), 2000); };
  }, [kind, title, body, by]);

  function save() {
    if (!file.current) return;
    const a = document.createElement("a");
    a.href = URL.createObjectURL(file.current);
    a.download = file.current.name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 10000);
    setNote("Look in your downloads. If it isn't there, press and hold the picture to save it.");
  }
  async function share() {
    const data = file.current ? { files: [file.current] } : null;
    if (!data || !navigator.canShare?.(data)) return save();
    try { await navigator.share(data); } catch (e) { if ((e as Error).name !== "AbortError") save(); }
  }

  return (
    <section id="promise" className="wrap sec pledge" aria-labelledby="pledge-h">
      <div className="stack">
        <h2 id="pledge-h" className="d2">Make a promise for more healthy years</h2>
        <p className="lede">Put your name to it, then share it with them, or with everyone.</p>
        <p id="pledge-who">Who is it for?</p>
        <div role="group" aria-labelledby="pledge-who" className="picks-row">
          {KINDS.map((x, i) => <button key={x.label} type="button" aria-pressed={i === k} onClick={() => { setK(i); setTo(""); setNote(""); }}>{x.label}</button>)}
        </div>
        <div className={kind.who ? "gift-names" : "gift-names gift-one"}>
          <label>Your name<input className="field" autoComplete="off" value={from} maxLength={32} onChange={(e) => { setFrom(e.target.value); setNote(""); }} /></label>
          {kind.who ? <label>Their name<input className="field" autoComplete="off" value={to} maxLength={32} placeholder={kind.hint} onChange={(e) => { setTo(e.target.value); setNote(""); }} /></label> : null}
        </div>
        <div className="acts">
          <button type="button" className="btn btn-ink" data-track="pledge_share" disabled={!src} onClick={share}>Share my promise</button>
          <button type="button" className="btn btn-line" data-track="pledge_download" disabled={!src} onClick={save}>Download</button>
        </div>
        <p className="fine" role="status">{note || "Names stay on your device. We don't save them."}</p>
      </div>
      <div className="pledge-pic ph-no-capture">
        {/* eslint-disable-next-line @next/next/no-img-element -- drawn in the browser */}
        {src ? <img src={src} width={W} height={H} alt={`${title}. ${body} ${by}`} /> : null}
      </div>
    </section>
  );
}

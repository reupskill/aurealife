"use client";
/* Aurea as a gift. Written for the person who pays, about the person they love. */
import { useState } from "react";
import { Shared } from "@/components/AppPanels";
import { CurrencyPicker } from "@/components/CurrencyPicker";
import { JoinSection } from "@/components/JoinSection";
import { Logo } from "@/components/Logo";
import { Photo } from "@/components/Photo";
import { Questions } from "@/components/Questions";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteNav } from "@/components/SiteNav";
import { usePricing } from "@/lib/canvas";

const WHO = [
  { photo: "pink-couple", alt: "An older man kissing his wife on the forehead", position: "50% 32%", t: "Your parents", d: "“I'm fine” is all you ever hear on the phone.", big: true },
  { photo: "couple-gift", alt: "A man handing a woman a small gift beside a piano", position: "50% 30%", t: "Your other half", d: "You planned a long life together." },
  { photo: "away-call", alt: "A young professional on a video call outdoors", position: "45% 30%", t: "Your child abroad", d: "You can't cook for them from here." },
  { photo: "two-women", alt: "A young woman hugging an older woman, both smiling", position: "50% 25%", t: "The one who looks after everybody", d: "Except herself." },
  { photo: "sofa", alt: "A young man and woman laughing together on a sofa", position: "50% 40%", t: "Someone starting a new chapter", d: "A birthday, a wedding, a retirement.", big: true },
];

const LASTS: [string, string, number][] = [
  ["Flowers", "About a week", 6],
  ["A nice dinner", "One evening", 3],
  ["Perfume", "A few months", 34],
  ["A year of Aurea", "All year, and long after", 100],
];

const NOTES: Record<string, string> = {
  "For a parent": "You've spent years looking after me. Now it's my turn. I want you here, and well, for everything that's coming.",
  "For a partner": "I want all the years with you, and I want them to be good ones. Let's start here.",
  "For a child": "You're far from home, but never far from my mind. Let someone look after you for me.",
  "For a birthday": "Happy birthday. I could have bought you something for today. I wanted to give you something for all the years after it.",
  "For a friend": "You're always the one looking out for the rest of us. This year, someone's looking out for you.",
};

function NoteCard() {
  const [kind, setKind] = useState("For a parent");
  const [to, setTo] = useState("");
  const [from, setFrom] = useState("");
  const [text, setText] = useState(NOTES["For a parent"]);
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText([to && `Dear ${to},`, text, from && `With love, ${from}`].filter(Boolean).join("\n\n"));
      setCopied(true);
    } catch {}
  };
  return (
    <section className="wrap sec gift-note" aria-labelledby="note-h">
      <div className="stack">
        <h2 id="note-h" className="d2">Say why you chose it</h2>
        <div role="group" aria-label="Who is it for?" className="picks-row">
          {Object.keys(NOTES).map((k) => <button key={k} type="button" aria-pressed={k === kind} onClick={() => { setKind(k); setText(NOTES[k]); setCopied(false); }}>{k}</button>)}
        </div>
        <div className="gift-names">
          <label>Their name<input className="field" value={to} maxLength={40} onChange={(e) => { setTo(e.target.value); setCopied(false); }} /></label>
          <label>Your name<input className="field" value={from} maxLength={40} onChange={(e) => { setFrom(e.target.value); setCopied(false); }} /></label>
        </div>
        <label className="gift-words">Your message<textarea className="field" rows={4} maxLength={280} value={text} onChange={(e) => { setText(e.target.value); setCopied(false); }} /></label>
        <div className="acts">
          <button type="button" className="btn btn-ink" onClick={copy}>{copied ? "Copied" : "Copy the message"}</button>
          <span className="fine">It stays on this page. We don&apos;t save it.</span>
        </div>
      </div>
      <div className="gift-card" aria-label="How your message looks">
        <span className="logo"><Logo /></span>
        <div>
          {to ? <p>Dear {to},</p> : null}
          <p className="d3">{text}</p>
          {from ? <p>With love, {from}</p> : null}
        </div>
        <p className="gift-line">More healthy years.</p>
      </div>
    </section>
  );
}

export function LovedOnesView() {
  const { price, perDay, currencies } = usePricing();
  return (
    <>
      <header id="top" className="hero hero-page hero-half">
        <Photo name="group-hug" alt="A family of different ages holding each other close" priority position="50% 42%" />
        <SiteNav over joinHref="#join" />
        <div className="wrap hero-in">
          <div className="hero-copy">
            <h1 className="d1">Give someone you love more good years</h1>
            <p className="lede">A gift for all the birthdays after this one.</p>
            <a href="#join" className="btn">Give a year of Aurea</a>
          </div>
        </div>
      </header>
      <main>
        <section className="wrap sec" aria-labelledby="who-h">
          <div className="head">
            <h2 id="who-h" className="d2">Who came to mind first?</h2>
          </div>
          <ul className="gift-who">
            {WHO.map((w) => (
              <li key={w.t} className={w.big ? "bn-photo gift-big" : "bn-photo"}>
                <Photo name={w.photo} alt={w.alt} position={w.position} sizes="(max-width: 860px) 100vw, 50vw" />
                <div className="bn-copy"><h3 className="d3">{w.t}</h3><p className="body">{w.d}</p></div>
              </li>
            ))}
          </ul>
        </section>

        <section className="kit see" aria-labelledby="see-h">
          <div className="kit-img">
            <Photo name="video-call" alt="A woman smiling at a video call in her kitchen" sizes="(max-width: 860px) 100vw, 50vw" position="60% 30%" />
            {Shared}
          </div>
          <div className="kit-copy">
            <h2 id="see-h" className="d2">See what&apos;s happening in your parents&apos; health, before it becomes a problem</h2>
            <p className="lede">Follow their results and their plan from wherever you are. When something starts to change, you can act early, with our team beside you.</p>
            <p className="body">They say yes to sharing first.</p>
          </div>
        </section>

        <section className="lasting" aria-labelledby="lasts-h">
          <div className="wrap sec split split-even">
            <div className="stack">
              <h2 id="lasts-h" className="d2">Most gifts are for the day. This one is for everything after it.</h2>
              <p className="lede">Good health is what lets them enjoy everything else you&apos;ll ever give them.</p>
            </div>
            <ul className="lasts">
              {LASTS.map(([t, d, w]) => <li key={t}><p><strong>{t}</strong><span>{d}</span></p><i style={{ width: `${w}%` }} /></li>)}
            </ul>
          </div>
        </section>

        <section className="kit" aria-labelledby="gift-how-h">
          <div className="kit-img"><Photo name="breakfast" alt="A family having breakfast together" sizes="(max-width: 860px) 100vw, 60vw" position="45% 50%" /></div>
          <div className="kit-copy">
            <h2 id="gift-how-h" className="d2">You start it. We look after them.</h2>
            <p className="lede">Tell us who it&apos;s for. If they say yes, our team takes it from there.</p>
            <div>
              <p className="price">{price} <small>for the whole year</small></p>
              <p className="body">Paid once. About {perDay} a day.</p>
            </div>
            <CurrencyPicker currencies={currencies} />
          </div>
        </section>

        <NoteCard />

        <JoinSection source="loved-ones" relation="someone I love" />

        <Questions
          id="gift-faq"
          title="Before you give it"
          photo="hug"
          alt="A daughter hugging her smiling mother at a family gathering"
          items={[
            ["I live abroad. Can I buy it for someone at home?", "Yes. The price is shown in naira, dollars and pounds, so you'll know what to expect. We'll confirm that we can look after them where they live before you pay."],
            ["What if they don't like doctors, or don't want to know?", "That's very common, and it's usually worry rather than stubbornness. It helps to give Aurea as something for the years ahead, not because you think something is wrong.\nWe'll take it at their pace, explain everything in plain words, and never use fear to push them."],
            ["Will I see their results?", "Yes, once they say yes to sharing. Then you can see what's happening and act early if something starts to change. They can share everything or just their plan, and change their mind whenever they like."],
            ["Can I keep it as a surprise?", "Yes. Ask for the place in your own name, choose who it's for, and tell us it's a surprise when we write to you. We won't contact them until you say so."],
            ["What if you find something serious?", "We'll tell them first, privately and plainly, explain how soon to see a doctor, and give them a clear summary to take along. If they've chosen to share with you, you'll be able to help."],
            ["Can I give it to more than one person?", "Yes. Many families start with both parents. Write to hello@aurealife.co and we'll arrange their places together."],
          ]}
        />
      </main>
      <SiteFooter joinHref="#join" />
    </>
  );
}

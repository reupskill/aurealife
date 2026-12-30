"use client";
/* Aurea as a gift. Written for the person who pays, about the person they love. */
import { Shared } from "@/components/AppPanels";
import { CurrencyPicker } from "@/components/CurrencyPicker";
import { JoinSection } from "@/components/JoinSection";
import { Photo } from "@/components/Photo";
import { Pledge } from "@/components/Pledge";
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

        <Pledge />

        <JoinSection source="loved-ones" relation="someone I love" />

        <Questions
          id="gift-faq"
          title="Before you give it"
          photo="garden-family"
          alt="A family of four taking a photo together in a garden"
          items={[
            ["How does this help me look after them?", "You see what's happening in their health, instead of guessing from a phone call. When something starts to change, you can act on it early with them and our team, before it becomes a problem."],
            ["What do they get for the year?", "A world-class team of scientists, specialists and medical experts looking after them. We get a full picture of their health from one blood draw, make a plan around their habits and lifestyle, and check their biomarkers again to see what's changed.\nThey can ask the team anything, any day of the year."],
            ["What will they have to do?", "Have a ten-minute chat with us and give one blood sample, wherever is convenient for them or at one of our labs. You, or someone they trust, can help."],
            ["I live abroad. Can I arrange it from here?", "Yes. You start it and pay for it from where you are, in naira, dollars or pounds. We'll confirm that we can look after them where they live before you pay."],
            ["Will I see their results?", "Yes, once they agree to share them with you. You can follow their results and their plan through the year, and they can change what they share whenever they like."],
            ["They always say they're fine. How do I bring it up?", "Tell them it's about the years you still want together, not because you think something is wrong. The promise card above is a good way to start.\nWe'll go at their pace and explain everything in plain words."],
            ["What if you find something serious?", "Someone from our team tells them personally, explains what it means and helps them know what to do next. If they're sharing with you, you'll know too, so they don't have to face it alone."],
            ["Can I give it to more than one person, or keep it a surprise?", "Yes to both. You can start with both parents, for example. For a surprise, ask for the place in your own name, and we won't contact them until you say so."],
          ]}
        />
      </main>
      <SiteFooter joinHref="#join" />
    </>
  );
}

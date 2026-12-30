/* Every answer on the site, in the groups Faq.tsx shows.
   Written for Nigerians at home and abroad, and for people in their twenties and thirties: each group starts from what
   that reader is really asking. Say it the way you'd say it to a friend, and answer in the first sentence.
   Keep to what is decided: no promises about timing, places, cities, refunds or treatment that the team hasn't agreed. */
import type { ReactNode } from "react";
import { ABROAD, NAIRA } from "@/lib/canvas";
import { site } from "@/lib/site";

const { price, perDay } = NAIRA;

const How = (
  <ul>
    <li><strong>We talk for ten minutes.</strong> Your family, your habits and what&apos;s been on your mind.</li>
    <li><strong>We take one blood draw.</strong></li>
    <li><strong>We explain what we find,</strong> in plain words, after our clinical team has read it.</li>
    <li><strong>You get a plan.</strong> Two or three changes that would help you most.</li>
    <li><strong>We stay with you.</strong> You can ask us things all year, and we check that the plan is working.</li>
  </ul>
);

const MemberGets = (
  <>
  <p>A year of being looked after, with one aim: more healthy years.</p>
  <ul>
    <li><strong>A world-class team</strong> of scientists, specialists and medical experts, all working on your health</li>
    <li><strong>A full picture of your health</strong> from one blood draw, chosen for you from {site.markerCount} biomarkers</li>
    <li><strong>What it means for you</strong>, in plain words, so health problems can be caught early</li>
    <li><strong>A plan that fits your life</strong>, built around your habits and lifestyle</li>
    <li><strong>Your biomarkers checked again</strong>, so you can see what&apos;s changing</li>
    <li><strong>A team to ask</strong>, any day of the year</li>
  </ul>
  </>
);

const EarlyPlace = (
  <>
    <p>Yes. After you join, your own care manager can hold an early place for you with ₦50,000, so you start in {site.earlyWait}. It comes off your {price} membership, so it isn&apos;t an extra cost.</p>
    <p>If we don&apos;t open your place in time, you get it all back. <a className="link" href="/priority">See how it works</a></p>
  </>
);

/** From the waitlist to the first plan. How people pay isn't described, because the team hasn't settled it. */
const Onboarding = (
  <>
    <p>You&apos;re on the waitlist, and we write to you when your place opens. From there:</p>
    <ul>
      <li><strong>You pay once for the year.</strong> We confirm where your blood can be drawn before you do.</li>
      <li><strong>We get to know you.</strong> A ten-minute chat about your family, your habits and what you want from the years ahead.</li>
      <li><strong>We book your blood draw.</strong> You pick a time that suits you, and we tell you how to get ready.</li>
      <li><strong>We take your sample.</strong> One draw, and your part is done.</li>
      <li><strong>Our team studies it.</strong> Scientists, specialists and medical experts look at your biomarkers together.</li>
      <li><strong>We go through your results and your plan with you.</strong> Then we stay with you for the year.</li>
    </ul>
  </>
);

const Work = (
  <>
    <p>Yes, for one person or the whole team, as part of a pay package or a yearly perk. You&apos;ll never see anyone&apos;s results.</p>
    <p>Write to <a className="link" href="mailto:hello@aurealife.co">hello@aurealife.co</a> with the size of your team.</p>
  </>
);

const TheySayFine = (
  <>
    <p>Don&apos;t start with sickness. Tell them you want them around for a long time, and that this is a gift from you.</p>
    <p>You can also send them the free <a className="link" href="/health-check">Healthy Years Check</a>. It feels like a chat, and it often gets them talking.</p>
  </>
);

const Condition = "Often, yes, alongside the doctor treating you. We won't change your treatment, and nobody should stop a medicine because of something they read here.";

export const FAQ: [string, [string, ReactNode][]][] = [
  ["New here", [
    ["What is Aurea, in plain words?", "A yearly health membership that finds health problems early.\nWe look closely at what's going on inside your body, explain it in plain words, and give you a plan with people to help you follow it."],
    ["How does it work?", How],
    ["Is it a hospital, an HMO or an app?", "None of them. A hospital treats you when you're sick. An HMO helps pay for that treatment. Aurea comes before both, so you find things early.\nYou'll see your results and your plan on your phone, but there are real people behind them."],
    ["How is it different from a full body check-up?", "A check-up usually ends with a printout. With Aurea, doctors and specialists read everything together, tell you what it means for you, and stay with you for the year to see if things are getting better."],
    ["What do I get for the year?", MemberGets],
    ["Who is behind it?", "Doctors, scientists, nutrition experts and specialists working from several countries. The company is Aurea Life Science Limited.\nJoining the waitlist is free, so you can ask us anything before you pay for anything."],
    ["What doesn't Aurea do?", "We don't handle emergencies, treat illness or sell medicines. If you feel seriously unwell, go to a hospital first. Don't wait for us."],
  ]],
  ["I'm in my 20s or 30s", [
    ["I feel fine. Why would I do this now?", "Because now is when it's easiest to change things. Many problems grow quietly for years before you feel them.\nAnd if all is well, you'll know what healthy looks like for you, and can compare with it later."],
    ["I already track my steps, sleep and calories. Isn't that enough?", "It's a great start. Your watch sees what you do. It can't see what your body is doing with it. Aurea shows you that part, and you can connect your watch so we read both together."],
    ["I'm always tired. Can Aurea help me find out why?", "Yes. Tiredness can come from sleep, food, stress, hormones and more, so we look at them together instead of guessing.\nThat's why our team is so diverse. Scientists, specialists and medical experts look at it from every side to get to the bottom of it, then build your plan around what they find."],
    ["Is it worth the money at my age?", "If you need treatment for something now, spend on that first. But if you're already paying for a gym, supplements or a test here and there, Aurea tells you what your body really needs, so you can stop guessing."],
    ["Honestly, I'd rather not know. What if you find something?", "Many people feel that way. But things found early are often small, and that's when you can do the most about them.\nIf it's something bigger, a person will talk you through it. You won't be left alone with a scary number."],
    ["Will I have to give up the food I love?", "No. Your plan works around what you already eat and how you already live. You start with two or three changes, not a new life."],
  ]],
  ["I live abroad", [
    ["Can I join if I don't live in Nigeria?", "You can join the waitlist from anywhere. Where you live decides where we can do your blood draw, so we'll confirm that we can look after you there before you pay."],
    ["Can I pay for someone in Nigeria from here?", `Yes. A year is ${price}, which is about ${ABROAD.USD} or ${ABROAD.GBP}. Tell us who it's for, and if they say yes, our team takes it from there.`],
    ["I have the NHS, or insurance. Why would I need Aurea?", "Keep it. It's there for when you're unwell. Aurea looks before there's anything to complain about, and gives you a clear picture you can take to your own doctor."],
    ["Can I share my results with my doctor here?", "Yes. They're your results, so you can share them with anyone you like."],
    ["How will I know how my parents are doing?", "You'll see it for yourself. Once they agree to share, you can follow their results and their plan from where you are, and step in early if something starts to change."],
  ]],
  ["It's for my parents", [
    ["How does Aurea help me look after them?", "You get to see what's happening in their health, wherever you are, instead of guessing from a phone call.\nWhen something starts to change, you know early and can act on it with them and our team, before it becomes a problem."],
    ["Can I arrange it for them?", <><p>Yes, wherever you are. You start it and pay for it, they say yes, and we look after them from there.</p><p><a className="link" href="/loved-ones">See Aurea for loved ones</a></p></>],
    ["They always say they're fine. How do I bring it up?", TheySayFine],
    ["What will they have to do?", "Very little: a ten-minute conversation and one blood draw. You, or someone they trust, can help them with it."],
    ["They already have a health condition. Can they join?", Condition],
    ["Will I see their results?", "Yes, once they say yes to sharing. They can say it when they join, so you see what's happening from the start. They can change it whenever they like."],
    ["What if you find something urgent?", "We'll tell them directly, explain what it means and how soon to see a doctor. If they've said we can, we'll tell you too."],
  ]],
  ["Price", [
    ["How much is it, and what does it cover?", <><p><strong>{price} for the whole year.</strong> About {perDay} a day.</p><p>That covers your reading, your plan, your team, and a second look where something needs checking again.</p></>],
    ["Can I pay in instalments?", "Not for now. It's one payment for the whole year, and we show the daily cost so it's easy to weigh up."],
    ["Why is it yearly?", "Because one result only tells you about one day. Over a year, we can see what's changed in your body and shape your plan around it."],
    ["Is there anything I'd pay extra for?", "Treatment, medicines and hospital care aren't included. If you need them, that's with your own doctor or hospital, and we'll help you go prepared."],
    ["I already have an HMO. Do I still need this?", "Yes. Your HMO helps with the bill when you're sick. Aurea is there to help you not get sick in the first place. Keep both."],
    ["What if I change my mind?", "Talk to us. We'll go through your options clearly before you pay for anything."],
    ["Can my company pay for it?", Work],
  ]],
  ["My results", [
    ["Will I understand them?", "Yes. We tell you what each one means, whether it matters, and what to do next. If something can safely be ignored, we'll say so."],
    ["What if you find something serious?", "A person tells you, not a notification. They'll explain what it might mean, how soon to see a doctor and what to ask.\nMost findings aren't emergencies. They're early signs."],
    ["Who can see my health information?", <><p>You, the clinical team looking after you, and anyone you choose. Not your family or your employer, unless you share it.</p><p><a className="link" href="/privacy">Read our Privacy Notice</a></p></>],
    ["Can a result be wrong?", "Any single result can be off. Food, a bad night or a cold can move it, so we check again before we call anything a problem."],
    ["Couldn't I just do the tests myself?", "You could, and you'd get a page of numbers. The hard part is knowing which ones you need, what they mean together, and what to do on Monday morning."],
    ["Does Aurea replace my doctor?", "No. Your doctor treats you when something is wrong. We watch for what's coming, and you can take what we find to them."],
  ]],
  ["Joining", [
    ["Does the waitlist cost anything?", "No. It's free and we don't ask for a card."],
    ["What happens after I join?", Onboarding],
    ["Why can't I start today?", "We only take on as many people as our team can look after properly, so new members join on a rolling basis."],
    ["How long will I wait?", `Expect ${site.freeWait}. ${site.waitlistCount[0].toUpperCase() + site.waitlistCount.slice(1)} people have joined, and we open a place when our team is free to look after you.`],
    ...(site.earlyPlace ? [["Can I start sooner?", EarlyPlace] as [string, ReactNode]] : []),
    ["Where will my blood be drawn?", "We'll agree a place and time with you once your place opens, and confirm it before you pay."],
    ["Who can join?", "Any adult. If you're pregnant, or being treated for something serious, tell us first so we can say if it's right for you now."],
  ]],
];

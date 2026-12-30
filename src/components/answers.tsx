/* Every answer on the site, in the groups Faq.tsx shows. Prices here are always in naira.
   Keep to what is decided: no promises about timing, refunds, places or treatment that the team hasn't agreed. */
import type { ReactNode } from "react";
import { NAIRA } from "@/lib/canvas";
import { site } from "@/lib/site";

const { price, perDay, visit } = NAIRA;

const WhatIsAurea = "A yearly health membership that finds problems early and helps you act on them.\nWe choose your biomarkers, a team of doctors and specialists reads them together, and you get one clear plan with people to help you follow it.";

const FeelHealthy = "Yes, and it's the best time. High blood pressure, blood sugar and early kidney trouble usually have no symptoms.\nIf something is drifting, you catch it early. If all is well, you have your own healthy numbers to compare with later.";

const EarlyPlace = (
  <>
    <p>Yes. After you join, your own care manager can hold an early place for you with ₦50,000, so you start in {site.earlyWait}. It comes off your {price} membership, so it isn&apos;t an extra cost.</p>
    <p>If we don&apos;t open your place in time, you get it all back. <a className="link" href="/priority">See how it works</a></p>
  </>
);

const CheckupAnswer = (
  <ul>
    <li><strong>A check-up</strong> asks if something is wrong today.</li>
    <li><strong>A tracker</strong> counts steps, sleep and heart rate.</li>
    <li><strong>Aurea</strong> asks where you&apos;re heading, with {site.markerCount} biomarkers to choose from and doctors, nutrition experts and specialists to act on the answer.</li>
  </ul>
);

const MemberGets = (
  <ul>
    <li><strong>Your full reading</strong>, chosen from {site.markerCount} biomarkers</li>
    <li><strong>Your team</strong> of doctors, nutrition experts and specialists</li>
    <li><strong>One plan</strong> for food, movement, sleep and stress</li>
    <li><strong>One-to-one time</strong> with a nutritionist</li>
    <li><strong>A second look</strong> where something needs checking again</li>
    <li><strong>Someone to ask</strong>, all year</li>
  </ul>
);

const WorthIt = (
  <>
    <p><strong>{price} for the whole year, paid once.</strong> About {perDay} a day.</p>
    <p>One private consultation at a leading Lagos hospital costs about {visit}, before any tests. See one specialist a month and you&apos;ve spent {price} on visits alone.</p>
    <p>Aurea brings doctors, nutrition experts, specialists, your reading, your plan and a year of support into that same amount.</p>
  </>
);

const GiftAnswer = <p>Yes, for a parent, a partner, a friend, or a birthday, wedding or retirement. Joining is always their choice, and you&apos;ll only see what they share with you.</p>;

const WorkAnswer = (
  <>
    <p>Yes, as part of a pay package or as a yearly perk, for one person or the whole team. You&apos;ll never see anyone&apos;s results.</p>
    <p>Write to <a className="link" href="mailto:hello@aurealife.co">hello@aurealife.co</a> with the size of your team.</p>
  </>
);

export const FAQ: [string, [string, ReactNode][]][] = [
  ["The basics", [
    ["What exactly is Aurea?", WhatIsAurea],
    ["I feel healthy. Is Aurea worth it for me?", FeelHealthy],
    ["How is this different from my yearly check-up or my tracker?", CheckupAnswer],
    ["Couldn't I just order the tests myself?", "You could, and you'd get a page of numbers. We choose the right ones, explain them, give you a plan and check that it worked."],
    ["What do I get as a member?", MemberGets],
    ["Does Aurea replace my doctor?", "No. Your doctor treats you when something is wrong. We watch for what's coming.\nIf you ever feel seriously unwell, go to a hospital first. Don't wait for us."],
    ["Who is it for?", "Adults at any stage, from learning your normal in your twenties to staying strong in your seventies.\nIf you're pregnant, or being treated for something serious, tell us first."],
    ["I already have a health condition. Can I still join?", "Often, yes, alongside the doctor who treats you. We won't change your treatment, and you should never stop a medicine because of something you read here."],
  ]],
  ["Your results", [
    ["What if you find something serious?", "A person tells you, in plain words: what it might mean, how soon to see a doctor, and what to ask.\nMost findings aren't emergencies. They're early signs, and those are the ones you can do the most about."],
    ["Won't this just make me worry?", "Numbers with no explanation are worrying. Knowing what matters, and what to do next, usually isn't. We'll say so when something can safely be ignored."],
    ["Can a result be wrong?", "Any single result can be off. Food, sleep or a cold can move a number, so we check again before we call anything a problem."],
    ["Do I get every biomarker you track?", "No, and more isn't always better. We choose yours by your age, sex, family history, goals and membership, and tell you why."],
    ["Will I need to change my whole life?", "No. You start with the two or three changes that would help you most."],
    ["Who sees my health information?", "You, the clinical team looking after you, and anyone you choose. Not your family or your employer, unless you share it."],
  ]],
  ["Price", [
    ["How much is it, and why is it worth it?", WorthIt],
    ["Why do you compare it with seeing specialists?", `Because that's the real alternative. To cover your heart, kidneys and hormones, you'd book several visits at about ${visit} each, and pay for tests on top.`],
    ["Why is it yearly?", "One reading is a photograph. Your health is a film. A year is long enough to change something and see whether it worked."],
    ["Can I pay monthly?", `It's one payment for the year. We show the daily cost, about ${perDay}, so it's easy to weigh up.`],
    ["Does it cover treatment, medicines or hospital care?", "No. If you need treatment, that's with your own doctor or hospital, and we'll help you arrive prepared."],
    ["Do I still need health insurance?", "Yes, keep it. Insurance helps when you need treatment. Aurea works on the years before that."],
    ["Does it cost anything to join the waitlist?", "No. It's free, we don't ask for a card, and you'll see everything it covers before you decide."],
    ["What if I change my mind?", "Talk to us. We'll go through your options clearly before you pay for anything."],
  ]],
  ["Family and work", [
    ["Can I give Aurea as a gift?", <>{GiftAnswer}<p><a className="link" href="/loved-ones">See Aurea for loved ones</a></p></>],
    ["I live abroad. Can I arrange it for my parents?", "Yes, from wherever you are. We'll confirm that we can look after them where they live before you pay."],
    ["Can my children join?", "Aurea is for adults. For a child, a children's doctor is the right place to start."],
    ["Can my company offer Aurea as part of pay and perks?", WorkAnswer],
  ]],
  ["Joining", [
    ["Why can't I just sign up today?", "We only take on as many people as our team can look after properly, so new members join on a rolling basis."],
    ["How long will I wait?", `Expect ${site.freeWait}. ${site.waitlistCount[0].toUpperCase() + site.waitlistCount.slice(1)} people have joined, and we only open a place when our doctors and specialists are free to look after you.`],
    ...(site.earlyPlace ? [["Can I start sooner?", EarlyPlace] as [string, ReactNode]] : []),
    ["What happens after I join the waitlist?", "You'll get an email to confirm your address. If you joined through the Healthy Years Check, you're already in.\nAfter that, we only write when there's something useful to say."],
    ["What will I need to do in the first few weeks?", "Very little. A ten-minute conversation, and a kit with a short guide in plain words."],
  ]],
];

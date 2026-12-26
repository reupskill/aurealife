/* Every answer on the site, in the groups Faq.tsx shows. Prices here are always in naira.
   Keep to what is decided: no promises about timing, refunds, places or treatment that the team hasn't agreed. */
import type { ReactNode } from "react";
import { NAIRA } from "@/lib/canvas";
import { site } from "@/lib/site";

const { price, perDay, visit } = NAIRA;

const WhatIsAurea = (
  <>
    <p>Aurea is a yearly health membership that looks for trouble long before you&apos;d feel it, and helps you do something about it.</p>
    <p>We start with you: your age, your family history, how you live and what you want from the years ahead. From more than 150 biomarkers, we choose the ones that matter for you. Our team of doctors, scientists and specialists reads them together, because your heart, hormones, kidneys and sleep all affect each other.</p>
    <p>You get a clear explanation of what&apos;s going well, what&apos;s drifting and what needs attention now. Then you get a short plan, people to help you follow it, and another look to see whether it&apos;s working.</p>
  </>
);

const FeelHealthy = (
  <>
    <p>Yes, and this is the best time to start. High blood pressure, rising blood sugar, high cholesterol and early kidney trouble usually have no symptoms. Feeling well tells you how today is going. It can&apos;t tell you what&apos;s building.</p>
    <p>There are two good outcomes. If something is drifting, you find out while small changes can still make a real difference. If all is well, you have a record of your own healthy numbers. Years from now, that&apos;s what will show a change that a standard range would miss.</p>
  </>
);

const CheckupAnswer = (
  <>
    <p>They answer different questions, and they&apos;re good company for each other.</p>
    <ul>
      <li><strong>A check-up</strong> asks whether something is wrong today. It&apos;s usually a short standard list, compared with a general range, and it ends when you collect the report.</li>
      <li><strong>A tracker</strong> counts what your body does: steps, sleep, heart rate. It can&apos;t see your cholesterol, your hormones or your kidneys.</li>
      <li><strong>Aurea</strong> asks where you&apos;re heading. We choose your biomarkers from {site.markerCount}, read them alongside your history and your tracker, and compare you with your own past. Then a full team turns that into a plan, and stays with you while you follow it.</li>
    </ul>
  </>
);

const MemberGets = (
  <>
    <p>A full team of experts working on your health for a year, and everything they need to do it well:</p>
    <ul>
      <li><strong>Your full reading</strong>, with biomarkers chosen for you from {site.markerCount}.</li>
      <li><strong>A team behind every result</strong>: doctors, scientists and specialists in the heart, kidneys, hormones, genetics, food and movement.</li>
      <li><strong>One plan</strong> for food, movement, sleep and stress, built from your own results.</li>
      <li><strong>Time one to one</strong> with a nutritionist, to make the plan fit your life.</li>
      <li><strong>A second look</strong> if something needs checking again, at no extra cost.</li>
      <li><strong>Support all year</strong>: someone to ask when a question comes up, and a plan that changes when your life does.</li>
      <li><strong>Everything in one place</strong>: your results, your old reports and your watch or ring, private to you.</li>
    </ul>
  </>
);

const WorthIt = (
  <>
    <p><strong>{price} for the whole year, paid once.</strong> That works out at about {perDay} a day.</p>
    <p>To put that in context, one private consultation at a leading Lagos hospital costs about {visit}, before any tests. See one specialist a month and you&apos;d spend {price} on visits alone, then still have to piece their advice together yourself.</p>
    <p>With Aurea, the same amount covers your reading, a whole team reading them together, your plan, a second look where it&apos;s needed and support all year. And finding a problem early usually means simpler choices than finding it late.</p>
  </>
);

const GiftAnswer = (
  <>
    <p>Yes, for anyone you&apos;d like to have around for a long time. People think of their parents first, but it suits a partner&apos;s birthday, a wedding, a new parent, a retirement, or a friend who looks after everyone except themselves.</p>
    <p>Reserve a place in their name and we&apos;ll take care of the welcome. Joining is always their choice, and their results belong to them. You&apos;ll only see what they decide to share with you.</p>
  </>
);

const WorkAnswer = (
  <>
    <p>Yes. You can build Aurea into a pay package or offer it as a yearly perk: for new joiners, for senior hires, as a reward for long service, or for the whole team. It&apos;s a benefit people use for themselves, and one they&apos;ll talk about at home.</p>
    <p>One yearly price for each person keeps it easy to budget. You&apos;ll know who has taken part, and never see anyone&apos;s results.</p>
    <p>Write to <a className="link" href="mailto:hello@aurealife.co">hello@aurealife.co</a> with the size of your team, and we&apos;ll suggest a way to set it up.</p>
  </>
);

export const FAQ: [string, [string, ReactNode][]][] = [
  ["The basics", [
    ["What exactly is Aurea?", WhatIsAurea],
    ["I feel healthy. Is Aurea worth it for me?", FeelHealthy],
    ["How is this different from my yearly check-up or my tracker?", CheckupAnswer],
    ["Couldn't I just order the tests myself?", "You could, and you'd get a page of numbers. The hard part is knowing which ones to look at, what they mean next to each other, and what to do on Monday morning.\nThat's the part we do. A team chooses, reads, explains, plans and checks again."],
    ["What do I get as a member?", MemberGets],
    ["Does Aurea replace my doctor?", "No. Your doctor treats you when something is wrong. Aurea watches for what's coming, and gives you both something better to work with.\nIf you ever feel seriously unwell, go to a hospital first. Don't wait for us."],
    ["Who is it for?", "Adults at any stage. In your twenties and thirties, it's about learning your own normal. In your forties and fifties, it's about catching what's starting. Later on, it's about staying strong and independent.\nIf you're pregnant, or being treated for something serious, tell us first so we can say honestly whether now is the right time."],
    ["I already have a health condition. Can I still join?", "Often, yes. We'd look at the whole of your health around it, and work alongside the doctor who treats you. We won't change your treatment, and you should never stop a medicine because of something you read here."],
  ]],
  ["Your results", [
    ["What if you find something serious?", "You'll hear it from a person, in plain words, before anything else. We'll explain what it might mean, how soon to see a doctor and what to ask, and give you a clear summary to take with you.\nMost findings aren't emergencies. They're early signs, and those are the ones you can do the most about."],
    ["Won't this just make me worry?", "It's a fair question. A list of numbers with no explanation is worrying. Knowing what matters, what doesn't and what to do next usually isn't.\nWe don't use red alarms for small things, and we'll say so when something can safely be ignored."],
    ["Can a result be wrong?", "Any single result can be off. Food, sleep, a cold or a hard workout can all move a number. That's why we don't draw big conclusions from one unexpected result: we look at it with the others, and check again before we call it a problem."],
    ["Do I get every biomarker you track?", "No, and more isn't always better. Checking everything on everyone turns up odd numbers that mean nothing, and worry that helps nobody.\nWe track more than 150, and choose yours by your age, sex, family history, goals and membership. We'll tell you why each one was chosen."],
    ["Will I need to change my whole life?", "No. Big plans rarely last past the second week. Yours will start with the two or three changes that would help you most, built around the food you like and the week you really have."],
    ["Who sees my health information?", "You, the clinical team looking after you, and anyone you choose to let in. Your family won't see your results unless you share them, and neither will your employer, even if they paid. You can change your mind at any time."],
  ]],
  ["Price", [
    ["How much is it, and why is it worth it?", WorthIt],
    ["Why do you compare it with seeing specialists?", `Because that's the real alternative. One private consultation at a leading Lagos hospital costs about ${visit}, and each specialist looks at one part of you. To cover your heart, kidneys and hormones you'd book several, more than once, and pay for tests on top.\nWith Aurea, one yearly price brings those kinds of experts to the same set of results.`],
    ["Why is it yearly?", "Because one reading is a photograph, and your health is a film. A number can sit inside the normal range and still have been climbing for three years.\nA year gives us time to find your starting point, help you change something, and see whether it worked."],
    ["Can I pay monthly?", `Membership is one payment for the year. Most of the work happens at the start, when we get to know you, take your reading and build your plan. We show the daily cost, about ${perDay}, so it's easy to weigh up.`],
    ["Does it cover treatment, medicines or hospital care?", "No. Aurea finds, explains, plans and follows up. If you need treatment, that's with your own doctor or hospital, and we'll help you arrive prepared."],
    ["Do I still need health insurance?", "Yes, keep it. Insurance or an HMO helps when you need treatment. Aurea works on the years before that, and isn't a replacement for cover."],
    ["Does it cost anything to ask for a place?", "No. It's free, we don't ask for a card, and you'll see the price and everything it covers before you decide."],
    ["What if I change my mind?", "Talk to us. We'd rather you were sure, so we'll go through your options clearly before you pay for anything."],
  ]],
  ["Family and work", [
    ["Can I give Aurea as a gift?", <>{GiftAnswer}<p><a className="link" href="/loved-ones">See Aurea for loved ones</a></p></>],
    ["I live abroad. Can I arrange it for my parents?", "Yes, and you can do it from wherever you are. We'll confirm that we can look after them where they live before you pay, and they choose what to share with you."],
    ["Can my children join?", "Aurea is for adults. If something about your child's health worries you, a children's doctor is the right place to start."],
    ["Can my company offer Aurea as part of pay and perks?", WorkAnswer],
  ]],
  ["Joining", [
    ["Why can't I just sign up today?", "Because good care takes time, and we only take on as many people as our team can look after properly. New members join on a rolling basis, in small groups, so nobody gets rushed."],
    ["How long will I wait?", "It depends on how many places our team can open, and where you live. We won't guess. As soon as there's room for you, we'll write with the price, what it covers and what happens next."],
    ["What happens after I ask for a place?", "You'll get an email to confirm your address. After that, we'll only write when there's something useful to say, and you can leave the list whenever you like."],
    ["What will I need to do in the first few weeks?", "Very little. A conversation of about ten minutes about your life, your family history and what you want from the years ahead. Your kit comes with a short guide in plain words, and we'll be there if anything isn't clear."],
  ]],
];

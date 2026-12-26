/* Answers used on more than one page, so they always say the same thing. Prices here are always in naira. */
import { NAIRA } from "@/lib/canvas";
import { site } from "@/lib/site";

const { price, perDay, visit } = NAIRA;

export const WhatIsAurea = (
  <>
    <p>Aurea is a yearly health membership that looks for trouble long before you&apos;d feel it, and helps you do something about it.</p>
    <p>We start with you: your age, your family history, how you live and what you want from the years ahead. From more than 150 health markers, we choose the ones that matter for you. Our team of doctors, scientists and specialists reads them together, because your heart, hormones, kidneys and sleep all affect each other.</p>
    <p>You get a clear explanation of what&apos;s going well, what&apos;s drifting and what needs attention now. Then you get a short plan, people to help you follow it, and another look to see whether it&apos;s working.</p>
  </>
);

export const FeelHealthy = (
  <>
    <p>Yes, and this is the best time to start. High blood pressure, rising blood sugar, high cholesterol and early kidney trouble usually have no symptoms. Feeling well tells you how today is going. It can&apos;t tell you what&apos;s building.</p>
    <p>There are two good outcomes. If something is drifting, you find out while small changes can still make a real difference. If all is well, you have a record of your own healthy numbers. Years from now, that&apos;s what will show a change that a standard range would miss.</p>
  </>
);

export const CheckupAnswer = (
  <>
    <p>They answer different questions, and they&apos;re good company for each other.</p>
    <ul>
      <li><strong>A check-up</strong> asks whether something is wrong today. It&apos;s usually a short standard list, compared with a general range, and it ends when you collect the report.</li>
      <li><strong>A tracker</strong> counts what your body does: steps, sleep, heart rate. It can&apos;t see your cholesterol, your hormones or your kidneys.</li>
      <li><strong>Aurea</strong> asks where you&apos;re heading. We choose your markers from {site.markerCount}, read them alongside your history and your tracker, and compare you with your own past. Then a full team turns that into a plan, and stays with you while you follow it.</li>
    </ul>
  </>
);

export const MemberGets = (
  <>
    <p>A full team of experts working on your health for a year, and everything they need to do it well:</p>
    <ul>
      <li><strong>Your full reading</strong>, with markers chosen for you from {site.markerCount}.</li>
      <li><strong>A team behind every result</strong>: doctors, scientists and specialists in the heart, kidneys, hormones, genetics, food and movement.</li>
      <li><strong>One plan</strong> for food, movement, sleep and stress, built from your own results.</li>
      <li><strong>Time one to one</strong> with a nutritionist, to make the plan fit your life.</li>
      <li><strong>A second look</strong> if something needs checking again, at no extra cost.</li>
      <li><strong>The Aurea app</strong>, with your results, your old reports, your watch or ring, and answers when you have a question.</li>
    </ul>
  </>
);

export const WorthIt = (
  <>
    <p><strong>{price} for the whole year, paid once.</strong> That works out at about {perDay} a day.</p>
    <p>To put that in context, one private consultation at a leading Lagos hospital costs about {visit}, before any tests. See one specialist a month and you&apos;d spend {price} on visits alone, then still have to piece their advice together yourself.</p>
    <p>With Aurea, the same amount covers your markers, a whole team reading them together, your plan, a second look where it&apos;s needed and support all year. And finding a problem early usually means simpler choices than finding it late.</p>
  </>
);

export const GiftAnswer = (
  <>
    <p>Yes, for anyone you&apos;d like to have around for a long time. People think of their parents first, but it suits a partner&apos;s birthday, a wedding, a new parent, a retirement, or a friend who looks after everyone except themselves.</p>
    <p>Reserve a place in their name and we&apos;ll take care of the welcome. Joining is always their choice, and their results belong to them. You&apos;ll only see what they decide to share with you.</p>
  </>
);

export const WorkAnswer = (
  <>
    <p>Yes. You can build Aurea into a pay package or offer it as a yearly perk: for new joiners, for senior hires, as a reward for long service, or for the whole team. It&apos;s a benefit people use for themselves, and one they&apos;ll talk about at home.</p>
    <p>One yearly price for each person keeps it easy to budget. You&apos;ll know who has taken part, and never see anyone&apos;s results.</p>
    <p>Write to <a className="link" href="mailto:hello@aurealife.co">hello@aurealife.co</a> with the size of your team, and we&apos;ll suggest a way to set it up.</p>
  </>
);

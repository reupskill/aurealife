import { STEPS, ageFrom, and, chestTight, list, stopsForBreath, yearsAt, type Answers, type Area, type AreaKey, type Label, type Report } from "@/lib/check";

/**
 * The long form of the report, used in the emailed PDF: what each area means, what we'd track, where to start, and
 * how the body age was worked out.
 *
 * Aurea's own wording, NOT yet signed off by the clinical team. Rules: explain, never diagnose; say "can", not "will";
 * every marker named here is in biomarkers.ts; nothing suggests exercise to someone with a tight chest.
 */
export type Reading = Area & {
  /** The answers this reading came from. */
  told: string[];
  means: string;
  start: string;
  /** Name, then what it would tell us about this person. */
  markers: [string, string][];
};
export type AgeStory = { title: string; intro: string; up: Area[]; down: Area[]; sum: string; next: string; worry: string };

const cap = (t: string) => t.replace(/^./, (c) => c.toUpperCase());
const say = (v: unknown, m: Record<string, string>) => m[String(v)] ?? "";

export function readings(a: Answers, r: Report): Reading[] {
  const told = list(a.told), fam = list(a.family), diff = list(a.different);
  const chest = chestTight(a), stops = stopsForBreath(a);
  const watched = told.some((t) => ["bp", "chol", "heart"].includes(t));
  // No exercise advice until a doctor has looked: chest symptoms, a heart condition, stopping for breath, or a condition nobody is treating.
  const careful = chest || told.includes("heart") || r.mode === "doctor" || stops || (watched && a.care === "no");
  const tightWord = a.why === "chest" || a.chest === "active" || a.chest === "rest" || ["heart", "lungs"].some((p) => list(a[`care-${p}`])[0] === "tight");
  const low = r.mode === "support" || Number(a.interest ?? 0) + Number(a.low ?? 0) >= 3;
  const breathless = a.stairs !== "chat";

  const full: Record<AreaKey, (x: Area) => Omit<Reading, keyof Area>> = {
    mind: (x) => ({
      told: [
        low ? "You've felt low, or lost interest in things, on many days lately" : diff.includes("mood") ? "Your mood has been different this month" : "",
        say(a.mind, { go: "You can let a worry go at night", round: "Worries go round for a while at night", up: "Worries keep you up at night" }),
        say(a.people, { many: "You have three or more people you could call at 2am", few: "You have one or two people you could call at 2am", none: "Nobody came to mind to call at 2am" }),
        say(a.forward, { soon: "You have something to look forward to soon", far: "You have something to look forward to, further off", none: "There's nothing you're looking forward to right now" }),
      ],
      means: low
        ? "Feeling low for this long is common, and it can be treated. It can change how you sleep, eat and think, and how much energy you have. It isn't a weakness. Sometimes there's a physical reason that makes it worse, which is why it helps to talk to someone and to check."
        : x.label === "well"
          ? "Having people around you, and being able to put a worry down, is good for more than your mood. It goes with better sleep, steadier habits and a healthier heart. This is a strength worth protecting, especially when life gets busy."
          : "When worry has nowhere to go, your body stays on alert. That can show up as broken sleep, tight muscles, tiredness or a short temper. Sometimes the cause is what's happening around you. Sometimes something physical, like a slow thyroid or low vitamin B12, is making it harder.",
      start: low
        ? "Tell one person how you've been feeling this week, and book time with a doctor or a counsellor. You don't need to have the right words."
        : x.label === "well" ? "Keep one regular moment in the week with someone who makes you feel lighter." : "Write tomorrow's worries down an hour before bed, so your mind doesn't have to hold them. Then call one person this week, just to talk.",
      markers: [
        ["TSH", "Shows if your thyroid is running slow, which can pull your mood and energy down."],
        ["Vitamin B12", "Your nerves and brain need it. Low levels can look like low mood or poor memory."],
        ["Cortisol", "Your main stress hormone, which helps set your sleep and your energy through the day."],
      ],
    }),
    strength: (x) => ({
      told: [
        say(a.balance, { easy: "Ten seconds on one leg was easy", wobble: "You wobbled on one leg", stop: "You had to stop before ten seconds on one leg" }),
        say(a.breath, { week: "You were happily out of breath this week", month: "You were happily out of breath this month", cant: "You can't remember when you were last happily out of breath" }),
        a.why === "legs" ? "Your legs ache on the stairs" : "",
      ],
      means: x.label === "well"
        ? "Balance and strength say a lot about how well the years ahead may go. They're what let you lift a child, carry your shopping and stay independent. Muscle starts to fade slowly from our thirties, so keeping what you have is one of the best things you can do."
        : "We start to lose muscle slowly from our thirties, and faster if we don't use it. You notice it first in small things: stairs, getting up from a low chair, standing on one leg. The good part is that muscle answers quickly at any age once you start asking for it.",
      start: careful
        ? "Speak to a doctor first about how much is right for you. Until then, keep to gentle walks that never bring on symptoms."
        : x.label === "well" ? "Add two short sessions a week of something heavy for you: squats, press-ups against a wall, or carrying water." : "Stand up and sit down from a chair ten times, twice a day. Practise standing on one leg near a wall while you brush your teeth.",
      markers: [
        ["Grip strength", "A simple squeeze that gives a surprisingly good picture of your strength overall."],
        ["Vitamin D", "Your muscles and bones need it. You can be low even in a sunny country."],
        r.sex === "m" ? ["Testosterone", "Helps you build and keep muscle, and affects energy and drive."] : ["Calcium", "Keeps your bones strong and helps your muscles work."],
      ],
    }),
    habits: (x) => ({
      told: [
        say(a.smoke, { never: "You've never smoked", past: "You used to smoke, and you stopped", some: "You smoke sometimes", daily: "You smoke every day" }),
        a.alcohol === "0" ? "You don't drink alcohol" : `You usually have ${a.alcohol === "1" ? "one or two drinks" : "three or more drinks"}, ${say(a.nights, { "1": "one night a week at most", "2": "two or three nights a week", "4": "four or more nights a week" })}`,
      ],
      means: x.label === "well"
        ? `${a.smoke === "past" ? "Your body started repairing itself soon after you stopped smoking, and that repair goes on for years. " : ""}Smoking and alcohol affect nearly every part of the body, so this area counts for more than any other in your score. Yours is working in your favour.`
        : `This area counts for more than any other in your score, because it reaches nearly every part of the body. ${a.smoke === "daily" || a.smoke === "some" ? "Smoke makes blood vessels stiffer and stickier, even at a few cigarettes a week. " : ""}${a.alcohol === "3" || a.nights === "4" ? "Several drinks at a time give your liver more than it can clear, and they break up your sleep. " : ""}It's also one of the areas that can improve the soonest.`,
      start: a.smoke === "daily" || a.smoke === "some"
        ? "Pick a day in the next two weeks to stop, and tell someone about it. Ask a doctor or pharmacist about nicotine patches or gum, because they make it easier."
        : x.label === "well" ? "Nothing to change here. Keep going." : a.nights === "4" ? "Aim for a few nights a week with no alcohol. If you drink heavily every day, speak to a doctor before you stop, because stopping suddenly can be unsafe." : "Decide on your number before you go out, and have water between drinks.",
      markers: [
        ["GGT", "A liver marker that often rises with alcohol, before you'd feel anything."],
        ["ALT", "Rises when liver cells are under stress, from alcohol, fat in the liver or some medicines."],
        ["hs-CRP", "Picks up quiet inflammation, which smoking and other habits can feed."],
      ],
    }),
    heart: (x) => ({
      told: [
        chest ? (tightWord ? "Your chest feels tight at times" : "You have pain in your chest at times") : "",
        say(a.stairs, { chat: "Three flights of stairs are no trouble", breath: "Three flights leave you a bit breathless", rest: "You stop for a rest on three flights", down: "You'd rather skip three flights of stairs" }),
        told.some((t) => ["bp", "chol", "heart"].includes(t)) ? `A doctor has mentioned ${and([told.includes("bp") ? "blood pressure" : "", told.includes("chol") ? "cholesterol" : "", told.includes("heart") ? "your heart" : ""].filter(Boolean))}${a.care === "no" ? ", and nobody is looking after it with you now" : ""}` : "",
        fam.includes("heart") ? "Someone close to you had a heart attack or stroke before 60" : "",
      ],
      means: chest
        ? "Chest pain or tightness can come from many things, including muscles, stomach acid and worry. It can also come from the heart, so it's the one thing here that needs a doctor to look at it in person. Our report can't tell you which it is."
        : x.label === "well"
          ? `${a.stairs === "rest" || a.stairs === "down" ? "The stairs are hard for you, though not because of your breathing or your chest." : "Your heart and lungs seem to cope well with everyday effort."} What this can't show is your blood pressure or cholesterol. Both can be high for years while you feel completely fine, so feeling well is a good sign but not the full story.`
          : `${breathless ? "Getting breathless on the stairs can simply mean you're out of practice. It can also mean your heart, lungs or blood are working harder than they should to carry oxygen. " : "Your heart and lungs seem to cope well with everyday effort, which is a good sign. "}${told.some((t) => ["bp", "chol", "heart"].includes(t)) ? "What a doctor has already mentioned matters here, because blood pressure and cholesterol do their damage quietly. " : ""}${fam.includes("heart") ? "Your family history means it's worth looking earlier than most people do. " : ""}The only way to know is to measure.`,
      start: chest ? `See a doctor ${a.chest === "rest" ? "today" : "this week"}, and take this report with you. If it happens now, or comes with sweating or breathlessness, call your local emergency number.`
        : stops ? "Tell a doctor about the breathlessness, and ask them to check your blood pressure and your blood count. Until then, take the stairs at your own pace."
        : careful ? "Ask your doctor to go through your numbers with you, and what they should be."
        : x.label === "well" ? "Get your blood pressure checked once this year, even though you feel fine. Many pharmacies do it in five minutes." : "Get your blood pressure checked this month at a pharmacy. Take the stairs for one floor each day, and add a floor when it feels easy.",
      markers: [
        ["Blood pressure", "High blood pressure rarely has symptoms, so the trend over time matters most."],
        ["ApoB", "Counts the particles that can settle in the walls of your arteries."],
        fam.includes("heart") ? ["Lp(a)", "A type of cholesterol you inherit. With your family history, it's worth knowing."] : breathless || chest ? ["Haemoglobin", "Carries oxygen around your body. When it's low, stairs feel harder."] : ["Lp(a)", "A type of cholesterol you inherit. Most people never find out theirs."],
        ...(breathless || chest ? [["NT-proBNP", "Rises when the heart is under strain, sometimes before you'd notice."] as [string, string]] : []),
      ],
    }),
    food: (x) => ({
      told: [
        say(a.plate, { veg: "Vegetables or beans filled most of your last plate", meat: "Meat or fish filled most of your last plate", carb: "Rice, bread or swallow filled most of your last plate", fried: "Something fried or packaged filled most of your last plate" }),
        say(a.drink, { water: "You drank water with it", tea: "You had tea or coffee with it", sweet: "You had juice, malt or a soft drink with it" }),
      ],
      means: `${x.label === "well"
        ? `What you eat most days shapes your energy, your weight and your heart over many years. ${a.plate === "carb" ? "Water with your meal is a good habit, and more vegetables or beans on the plate would make it better still." : "Your last meal was a good sign."}`
        : `${a.plate === "carb" ? "Rice, bread and swallow aren't bad for you. When they fill the plate, though, they turn to sugar quickly and leave less room for the food that keeps you full. " : a.plate === "fried" ? "Fried and packaged food tends to be high in salt and fat and low in what your body needs, so you can be full and still be short of nutrients. " : ""}${a.drink === "sweet" ? "Sweet drinks reach your blood fast, because there's nothing in them to slow the sugar down." : ""}`} One meal is only a small clue, though. Blood shows how your body has handled your food over weeks and months.`,
      start: x.label === "well" ? "Try beans, lentils or oily fish like mackerel twice a week. They're good for your heart and easy to add." : a.drink === "sweet" ? "Swap one sweet drink a day for water. Then fill half your plate with vegetables or beans before you add anything else." : "Keep the food you love, and change the order: vegetables or beans on half the plate first, then the rest.",
      markers: [
        ["Triglycerides", "Fat in your blood that rises with sugar, alcohol and more food than you use."],
        ["Folate", "Comes from leafy greens and beans. It helps your body make new cells."],
        ["Omega-3 index", "Shows if you're getting enough of the healthy fats your heart and brain use."],
      ],
    }),
    energy: (x) => ({
      told: [
        diff.includes("tired") ? `You've been tired${say(a.howlong, { days: " for a few days", weeks: " for a few weeks", months: " for one to three months", long: " for more than three months" })}` : "",
        `You usually sleep ${say(a.hours, { "4": "under five hours", "5": "five or six hours", "7": "seven or eight hours", "9": "nine hours or more" })}`,
        say(a.morning, { rested: "You wake up rested", slow: "You're slow in the morning, then fine", none: "You wake up as if you hadn't slept" }),
        say(a.three, { fine: "You're fine at 3pm", coffee: "You need a coffee by 3pm", fight: "You fight to stay awake at 3pm" }),
        a.snore === "yes" ? "Someone has told you that you snore loudly or stop breathing" : "",
      ],
      means: a.snore === "yes" && a.morning === "none"
        ? "Loud snoring, with mornings that feel like you never slept, can mean your breathing is being interrupted at night. Your brain keeps waking you just enough to breathe, so eight hours can feel like four. It's common, often missed and can be treated."
        : x.label === "well"
          ? `Sleep is when your body repairs itself, steadies your blood sugar and clears your mind. ${a.hours === "5" ? "You're coping well on five or six hours, but most adults do best on seven to nine. The cost of short sleep often shows up slowly." : "You seem to be getting what you need from it, and that supports almost everything else in this report."}`
          : `Short or broken sleep adds up. It can raise your blood pressure, make you hungrier and leave you foggy by the afternoon. ${diff.includes("tired") || a.morning === "none" || a.three === "fight" ? "But when tiredness doesn't lift after rest, sleep may not be the whole reason. Low iron, a slow thyroid and high blood sugar all feel like simple tiredness, and each is easy to miss." : "Most adults do best on seven to nine hours."}`,
      start: a.snore === "yes" && a.morning === "none" ? "Tell a doctor about the snoring and ask about a sleep test. Sleeping on your side can help while you wait."
        : a.snore === "yes" ? "Mention the snoring next time you see a doctor. Sleeping on your side can help."
        : x.label === "well" && a.hours !== "5" ? "Keep your wake-up time the same at weekends. It protects the sleep you already have." : a.hours === "4" || a.hours === "5" ? "Go to bed thirty minutes earlier for the next two weeks, with your phone out of reach. Notice what changes by 3pm." : "Get daylight in the first hour after you wake, and stop coffee after lunch. Give it two weeks.",
      markers: [
        ["Ferritin", "Your iron store. It can run low long before you become anaemic, and it leaves you tired."],
        ["TSH and Free T4", "Show if your thyroid is setting your body's pace too slow or too fast."],
        ["Haemoglobin", "Carries oxygen to every part of you. Low levels feel like tiredness."],
      ],
    }),
    sugar: (x) => ({
      told: [
        a.thirst === "yes" ? "You're thirstier than you used to be" : "",
        a.pee === "yes" ? "You get up at night to pee twice or more" : "",
        say(a.string, { room: "The string went round your waist with some left over", just: "The string just about went round your waist", no: "The string didn't go round your waist" }),
        fam.includes("sugar") ? "Diabetes runs in your family" : "",
        told.includes("sugar") ? `A doctor has mentioned blood sugar${a.care === "no" ? ", and nobody is looking after it with you now" : ""}` : "",
      ],
      means: x.label === "well"
        ? "Nothing you told us points to a problem with sugar. Still, blood sugar can creep up for years without a single symptom, and many people only find out late. That's why it's worth measuring while you feel well."
        : `${a.thirst === "yes" || a.pee === "yes" ? "When there's too much sugar in the blood, your body tries to flush it out. That makes you pee more, and then you're thirsty. Other things can cause this too. " : "Sugar is your body's fuel. When it stays too high for years, it wears down blood vessels, nerves and kidneys, usually without you feeling it. "}${a.string === "no" ? "The string is a simple way to see if your waist is more than half your height. Fat around the middle makes it harder for your body to use sugar well. " : ""}${fam.includes("sugar") ? "Diabetes in the family raises your own chances, but it doesn't decide what happens to you. " : ""}Found early, rising blood sugar can often be brought back down.`,
      start: x.label === "look" ? "Ask a doctor or pharmacist for a blood sugar test in the next week or two. It's quick, and you don't need to wait for us."
        : careful ? "Ask for a blood sugar test when you see your doctor. It's quick, and it settles the question."
        : x.label === "well" ? "Walk for ten minutes after your biggest meal. It helps your muscles use the sugar." : told.includes("sugar") ? "Ask when your last blood sugar test was, and book the next one." : "Walk for ten minutes after your biggest meal, and ask for a blood sugar test at your next visit.",
      markers: [
        ["HbA1c", "Your average blood sugar over about three months, so one big meal can't hide the truth."],
        ["Fasting glucose", "Your blood sugar before you've eaten, when it should be at its steadiest."],
        ["Fasting insulin", "Often climbs years before blood sugar does, so it can give an earlier warning."],
        ...(told.includes("sugar") ? [["Urine albumin", "Shows if sugar has started to affect your kidneys."] as [string, string]] : []),
      ],
    }),
  };

  const order = ["look", "eye", "well"];
  // Whatever needs a person's attention first comes first, however many years it adds.
  const first: AreaKey | "" = chest ? "heart" : low ? "mind" : "";
  return [...r.areas].sort((p, q) => Number(q.key === first) - Number(p.key === first) || order.indexOf(p.label) - order.indexOf(q.label) || q.years - p.years).map((x) => {
    const f = full[x.key](x);
    return { ...x, ...f, means: f.means.replace(/ {2,}/g, " "), told: f.told.filter(Boolean) };
  });
}

/** One decimal place, in words: "1.2 years", "about a month" is never used. */
export const yearsWords = (n: number) => {
  const v = Math.abs(n).toFixed(1);
  return v === "1.0" ? "1 year" : `${v.replace(".0", "")} years`;
};

/** Why body age came out the way it did. */
export function ageStory(r: Report): AgeStory {
  const up = r.areas.filter((x) => x.years >= 0.05).sort((p, q) => q.years - p.years);
  const down = r.areas.filter((x) => x.years <= -0.05).sort((p, q) => p.years - q.years);
  const total = r.areas.reduce((s, x) => s + x.years, 0);
  const gap = r.bodyAge - r.age;
  const title = gap ? `Why ${r.bodyAge}, when you're ${r.age}?` : `Your body seems ${r.age}, the same as you.`;
  const intro = `We start with your real age, ${r.age}. Then each of the seven parts of your health adds a little time or takes a little off, depending on what you told us. An ordinary adult your age would stay at ${r.age}.`;
  const added = up.reduce((s, x) => s + x.years, 0), off = -down.reduce((s, x) => s + x.years, 0);
  const plain = Math.round(r.age + total) === r.bodyAge;
  const how = [up.length ? `${yearsWords(added)} added` : "", down.length ? `${yearsWords(off)} taken off` : ""].filter(Boolean).join(" and ");
  const sum = plain
    ? `${cap(how)} brings you to about ${r.bodyAge}.`
    : r.floor && total < 0
      ? `${cap(how)} would make you look younger than ${r.age}. We don't show a younger age when something you told us matters more than the number, so we've kept it at ${r.bodyAge}.`
      : `${cap(how)}. We keep the estimate within a sensible range, so we show ${r.bodyAge}.`;
  // What the same sum would say if the heaviest areas looked well. Arithmetic, not a promise.
  const worst = up.filter((x) => x.label !== "well").slice(0, 2);
  const better = ageFrom(r.age, total - worst.reduce((s, x) => s + x.years - yearsAt(x.key, 75), 0), r.floor);
  const next = worst.length && better < r.bodyAge && !r.heavy
    ? `If ${and(worst.map((x) => x.name.toLowerCase()))} looked well next time, the same sum would give about ${better}.`
    : r.heavy ? "The number matters less than the next step. Start with what we've marked for a closer look." : worst.length ? `The place to start is ${worst[0].name.toLowerCase()}.` : "Nothing here is pulling you up. The aim now is to keep it that way.";
  const worry = r.mode === "calm" || r.mode === "well"
    ? "Not about the number. It doesn't say how long you'll live, and on its own it doesn't mean something is wrong. It turns how you live and feel into one figure that's easy to follow, and it can move as your answers do."
    : "Not about the number. It's only an estimate, and it doesn't say how long you'll live. What matters more is what you told us, and some of it deserves a doctor's time. Start there.";
  return { title, intro, up, down, sum, next, worry };
}

/** The gap between answers and measurements. */
export const unseen = (a: Answers) =>
  `Blood pressure, cholesterol, blood sugar, iron, your kidneys and your liver can all change for years without giving you a single sign. You could feel well, answer everything honestly, and still not know. ${say(a.blood, { year: "You've had a blood test this year, which is a good start. Seeing how the numbers move from one year to the next tells you far more than one result.", few: "Your last blood test was one to three years ago, and a lot can change in that time.", long: "Your last blood test was more than three years ago, so there's a lot you may not know yet.", never: "You've never had a blood test, so your first one will tell you things nobody has been able to tell you before." })}`;

/** Twelve of their own answers for the page of tiles in the report, in their words, with how each one counted. */
export type Glance = { id: string; title: string; value: string; label: Label | null };
export function glance(a: Answers): Glance[] {
  const said = (id: string) => STEPS.find((x) => x.id === id)?.options.find((o) => o.id === a[id])?.label ?? "";
  const g = (id: string, m: Record<string, Label>): Label | null => m[String(a[id])] ?? null;
  const nights = say(a.nights, { "1": "one night a week at most", "2": "two or three nights a week", "4": "four or more nights a week" });
  const drinks: Label = a.alcohol === "3" ? (a.nights === "1" ? "eye" : "look") : a.alcohol === "1" && a.nights === "4" ? "eye" : "well";
  const rows: Glance[] = [
    { id: "hours", title: "Sleep most nights", value: `${said("hours")} hours`, label: g("hours", { "7": "well", "9": "eye", "5": "eye", "4": "look" }) },
    { id: "morning", title: "The first hour of your morning", value: said("morning"), label: g("morning", { rested: "well", slow: "eye", none: "look" }) },
    { id: "three", title: "At 3pm", value: said("three"), label: g("three", { fine: "well", coffee: "eye", fight: "look" }) },
    { id: "stairs", title: "Three flights of stairs", value: said("stairs"), label: g("stairs", { chat: "well", breath: "eye", rest: "look", down: "look" }) },
    { id: "breath", title: "Last happily out of breath", value: said("breath"), label: g("breath", { week: "well", month: "eye", cant: "look" }) },
    { id: "balance", title: "One leg for ten seconds", value: said("balance"), label: g("balance", { easy: "well", wobble: "eye", stop: "look" }) },
    { id: "plate", title: "Most of your last plate", value: said("plate"), label: g("plate", { veg: "well", meat: "well", carb: "eye", fried: "look" }) },
    { id: "string", title: "String round your waist", value: a.string === "skip" ? "Not tried yet" : said("string"), label: g("string", { room: "well", just: "eye", no: "look" }) },
    { id: "alcohol", title: "Alcohol", value: a.alcohol === "0" ? "I don't drink" : `${said("alcohol")} drinks, ${nights}`, label: drinks },
    { id: "smoke", title: "Smoking", value: said("smoke"), label: g("smoke", { never: "well", past: "well", some: "eye", daily: "look" }) },
    { id: "people", title: "People to call at 2am", value: said("people"), label: g("people", { many: "well", few: "well", none: "eye" }) },
    { id: "blood", title: "Last blood test", value: said("blood"), label: g("blood", { year: "well" }) },
  ];
  return rows.filter((x) => x.value.trim() && x.value !== " hours");
}

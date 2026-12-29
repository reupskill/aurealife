/**
 * The Healthy Years Check: questions and scoring. Pure functions, no storage and no network.
 *
 * It works like a psychological test. No single answer decides anything: most questions are everyday
 * situations, each area is inferred from several of them, and answers are compared with each other.
 *
 *   1. Every answer carries evidence from 0 to 1 for one or more areas.
 *   2. An area's level is the weighted average of its evidence, 0 to 100. TYPICAL (60) is an ordinary adult.
 *   3. Each area adds or removes years from the person's real age, between `worst` and `best` below.
 *   4. The Healthy Years Score is the average of the areas, weighted by how many years each can move.
 *   5. Answers that disagree within an area, or are skipped, widen the age range that is shown.
 *
 * Where the years come from: a published effect on the chance of dying (a hazard ratio, HR) becomes years with
 * ln(HR) / 0.1, the "effective age" method (doi 10.1186/s12911-016-0342-z). Because the areas overlap, all but
 * smoking are then cut by roughly half. Evidence behind the ranges:
 *   movement  activity 0.61 to 1.00 (10.1001/jamainternmed.2015.0533), walking pace 0.76 (10.1136/bjsports-2017-098677),
 *             10-second balance 1.84, ages 51 to 75 (10.1136/bjsports-2021-105360)
 *   sleep     regularity 0.52 to 0.80 (10.1093/sleep/zsad253), length (10.1161/JAHA.117.005947)
 *   food      fruit and vegetables 0.90 per 200 g (10.1093/ije/dyw319), sweet drinks 1.21 (10.1161/CIRCULATIONAHA.118.037401)
 *   calm      distress 1.20 to 1.94 (10.1136/bmj.e4933), optimism 0.86 (10.1001/jamanetworkopen.2019.12200)
 *   people    relationships, odds of survival 1.50 (10.1371/journal.pmed.1000316), purpose 0.83 (10.1097/PSY.0000000000000274)
 *   waist     1.24 per 0.1 of waist to height (10.1136/bmj.m3324)
 *   habits    smoking 2.8 to 3.0, about ten years (10.1056/NEJMsa1211128), alcohol (10.1016/S0140-6736(18)30134-X)
 *   history   diabetes, stroke or heart attack about 2 each (10.1001/jama.2015.7008)
 *   feel      own rating of health 1.92 (10.1111/j.1525-1497.2005.00291.x), feeling older 1.24 (10.1097/PSY.0000000000000613)
 *
 * The questions, the evidence values and the way areas combine are Aurea's own. They have NOT been validated as a
 * test and need sign-off from the clinical team. Most of the studies are from Europe and the United States.
 */

export type Area = "movement" | "sleep" | "food" | "calm" | "people" | "waist" | "habits" | "history" | "feel";
type Evidence = Partial<Record<Area, number>>;
export type Option = { id: string; label: string; ev?: Evidence };
export type Question = {
  id: string;
  kind: "age" | "pick" | "scale" | "many" | "balance";
  ask: string;
  help?: string;
  photo: string;
  /** How much this question counts within its area. Default 1. */
  weight?: number;
  options: Option[];
  /** Shown only when this returns true. */
  when?: (a: Answers) => boolean;
};
export type Answers = Record<string, string | string[] | undefined>;

export const TYPICAL = 60;
export const AREAS: Record<Area, { name: string; best: number; worst: number }> = {
  movement: { name: "Movement and balance", best: -3, worst: 5 },
  sleep: { name: "Sleep", best: -1.2, worst: 2.5 },
  food: { name: "Food", best: -1.5, worst: 2.5 },
  calm: { name: "Stress and recovery", best: -1, worst: 2.5 },
  people: { name: "People and purpose", best: -1, worst: 2 },
  waist: { name: "Waist", best: -0.7, worst: 3 },
  habits: { name: "Smoking and drinking", best: -0.5, worst: 9 },
  history: { name: "Health history", best: -0.5, worst: 7 },
  feel: { name: "How you feel", best: -0.8, worst: 2 },
};
export const AREA_KEYS = Object.keys(AREAS) as Area[];

/** Five steps from "Not me at all" to "Very much me". `up` false means agreeing is the harder sign. */
const agree = (area: Area, up = true): Option[] =>
  ["Not me at all", "Not really me", "Somewhere in between", "Mostly me", "Very much me"].map((label, i) => ({ id: String(i), label, ev: { [area]: up ? i / 4 : 1 - i / 4 } }));

export const QUESTIONS: Question[] = [
  { id: "age", kind: "age", ask: "How many birthdays have you had?", help: "The only question here with one right answer.", photo: "group-hug", options: [] },
  { id: "felt", kind: "pick", ask: "Now forget that number. How old do you feel most days?", photo: "teal-smile", options: [
    { id: "a", label: "A lot younger", ev: { feel: 1 } },
    { id: "b", label: "A bit younger", ev: { feel: 0.85 } },
    { id: "c", label: "About my age", ev: { feel: 0.6 } },
    { id: "d", label: "A bit older", ev: { feel: 0.3 } },
    { id: "e", label: "A lot older", ev: { feel: 0 } },
  ] },
  { id: "stairs", kind: "pick", ask: "Your friend lives on the third floor and the lift is broken. What happens?", photo: "friends-beach", weight: 1.2, options: [
    { id: "a", label: "I walk up, still talking", ev: { movement: 1 } },
    { id: "b", label: "I get there a little out of breath", ev: { movement: 0.65 } },
    { id: "c", label: "I stop for a rest on the way", ev: { movement: 0.25 } },
    { id: "d", label: "I ask them to come down", ev: { movement: 0.05 } },
  ] },
  { id: "rhythm", kind: "scale", ask: "I could go to bed and wake up at the same time all week without trying.", photo: "morning-light", weight: 1.4, options: agree("sleep") },
  { id: "plate", kind: "pick", ask: "Picture your last proper meal. What took up the most room on the plate?", photo: "breakfast", weight: 1.3, options: [
    { id: "a", label: "Vegetables or salad", ev: { food: 1 } },
    { id: "b", label: "Beans, fish or chicken", ev: { food: 0.85 } },
    { id: "c", label: "Rice, yam, bread, pasta or swallow", ev: { food: 0.45 } },
    { id: "d", label: "Something fried or from a packet", ev: { food: 0.1 } },
  ] },
  { id: "traffic", kind: "pick", ask: "You've just sat in traffic for two hours. Who gets out of the car?", photo: "young-man", options: [
    { id: "a", label: "The same person who got in", ev: { calm: 1 } },
    { id: "b", label: "Someone tired, but over it by dinner", ev: { calm: 0.75 } },
    { id: "c", label: "Someone who snaps at the first question", ev: { calm: 0.3 } },
    { id: "d", label: "Someone whose whole day is ruined", ev: { calm: 0.05 } },
  ] },
  { id: "pack", kind: "pick", ask: "You're out walking with friends. Where are you?", photo: "swimmers", options: [
    { id: "a", label: "In front, waiting for them", ev: { movement: 1 } },
    { id: "b", label: "Right in the middle", ev: { movement: 0.7 } },
    { id: "c", label: "At the back, catching up", ev: { movement: 0.2 } },
    { id: "d", label: "Already looking for a seat", ev: { movement: 0.05 } },
  ] },
  { id: "fridge", kind: "pick", ask: "You're thirsty and the fridge is full. What does your hand go to first?", photo: "cooking", options: [
    { id: "a", label: "Water", ev: { food: 1 } },
    { id: "b", label: "Fruit juice", ev: { food: 0.5 } },
    { id: "c", label: "A soft drink, malt or energy drink", ev: { food: 0.1 } },
    { id: "d", label: "Something else without sugar", ev: { food: 0.9 } },
  ] },
  { id: "twoam", kind: "pick", ask: "It's 2am and you need help. How many people could you call?", photo: "group-hug", weight: 1.3, options: [
    { id: "a", label: "Four or more", ev: { people: 1 } },
    { id: "b", label: "Two or three", ev: { people: 0.8 } },
    { id: "c", label: "One", ev: { people: 0.45 } },
    { id: "d", label: "I'd rather not wake anyone", ev: { people: 0.25 } },
    { id: "e", label: "No one comes to mind", ev: { people: 0 } },
  ] },
  { id: "breath", kind: "pick", ask: "When did you last get properly out of breath, on purpose?", help: "Sport, dancing, a fast walk. Running for the bus counts too.", photo: "friends-beach", weight: 1.5, options: [
    { id: "a", label: "Today or yesterday", ev: { movement: 1 } },
    { id: "b", label: "In the last week", ev: { movement: 0.75 } },
    { id: "c", label: "In the last month", ev: { movement: 0.35 } },
    { id: "d", label: "I honestly can't remember", ev: { movement: 0 } },
  ] },
  { id: "loop", kind: "pick", ask: "This month, how often did one thought keep you awake?", photo: "young-man", options: [
    { id: "a", label: "Never", ev: { calm: 1, sleep: 1 } },
    { id: "b", label: "Once or twice", ev: { calm: 0.75, sleep: 0.75 } },
    { id: "c", label: "Most weeks", ev: { calm: 0.35, sleep: 0.4 } },
    { id: "d", label: "Most nights", ev: { calm: 0, sleep: 0.05 } },
  ] },
  { id: "balance", kind: "balance", ask: "Try this one now. Can you stand on one leg for ten seconds?", help: "Stay close to a wall. Skip it if you've been unsteady, or have had a fall.", photo: "swimmers", weight: 1.3, options: [
    { id: "a", label: "Easily", ev: { movement: 1 } },
    { id: "b", label: "Only just", ev: { movement: 0.6 } },
    { id: "c", label: "My foot came down", ev: { movement: 0.1 } },
    { id: "skip", label: "I'll skip this one" },
  ] },
  { id: "clothes", kind: "pick", ask: "You find an outfit from five years ago. You try it on.", photo: "morning-light", options: [
    { id: "a", label: "It still fits", ev: { waist: 1 } },
    { id: "b", label: "I can close it if I breathe in", ev: { waist: 0.5 } },
    { id: "c", label: "It isn't getting past my hips", ev: { waist: 0.15 } },
    { id: "d", label: "It's loose, and I meant that to happen", ev: { waist: 0.9 } },
    { id: "loose", label: "It's loose, and I don't know why", ev: { waist: 0.6 } },
  ] },
  { id: "news", kind: "pick", ask: "Good news and bad news arrive on the same day. Which one do you take to bed?", photo: "teal-smile", weight: 0.8, options: [
    { id: "a", label: "The good news", ev: { calm: 1 } },
    { id: "b", label: "A bit of both", ev: { calm: 0.65 } },
    { id: "c", label: "The bad news, every time", ev: { calm: 0.15 } },
  ] },
  { id: "laugh", kind: "pick", ask: "When did you last laugh so hard you couldn't speak?", photo: "group-hug", weight: 0.8, options: [
    { id: "a", label: "In the last day or two", ev: { people: 1 } },
    { id: "b", label: "In the last week", ev: { people: 0.8 } },
    { id: "c", label: "In the last month", ev: { people: 0.5 } },
    { id: "d", label: "It's been a while", ev: { people: 0.15 } },
  ] },
  { id: "night", kind: "pick", ask: "Think of last night. How long did you actually sleep?", photo: "morning-light", options: [
    { id: "a", label: "Under five hours", ev: { sleep: 0.1 } },
    { id: "b", label: "Five or six", ev: { sleep: 0.5 } },
    { id: "c", label: "Seven or eight", ev: { sleep: 1 } },
    { id: "d", label: "Nine or more", ev: { sleep: 0.6 } },
  ] },
  { id: "string", kind: "pick", ask: "Imagine a string as long as you are tall. Fold it in half. Would it go round your waist?", help: "If there's string or a charger cable nearby, try it.", photo: "cooking", weight: 1.6, options: [
    { id: "a", label: "Yes, with room to spare", ev: { waist: 1 } },
    { id: "b", label: "Only just", ev: { waist: 0.6 } },
    { id: "c", label: "No, it wouldn't meet", ev: { waist: 0.1 } },
    { id: "skip", label: "I really can't tell" },
  ] },
  { id: "saturday", kind: "pick", ask: "A free Saturday, no plans at all. Pick one.", photo: "friends-beach", weight: 0.6, options: [
    { id: "a", label: "Out: a walk, a game, a dance floor", ev: { movement: 0.95, people: 0.8 } },
    { id: "b", label: "People: friends or family, all day", ev: { people: 1 } },
    { id: "c", label: "Pottering: market, cooking, fixing things", ev: { movement: 0.75 } },
    { id: "d", label: "The sofa and a good series", ev: { movement: 0.3 } },
    { id: "e", label: "Sleep. I need to catch up", ev: { sleep: 0.2, movement: 0.3 } },
  ] },
  { id: "wake", kind: "scale", ask: "Most mornings, I wake up as tired as I went to bed.", photo: "young-man", options: agree("sleep", false) },
  { id: "snack", kind: "pick", ask: "A bowl of fruit and a bag of chin chin sit on the table. An hour later?", photo: "breakfast", weight: 0.9, options: [
    { id: "a", label: "Some fruit has gone", ev: { food: 1 } },
    { id: "b", label: "Some of each has gone", ev: { food: 0.55 } },
    { id: "c", label: "The chin chin has gone", ev: { food: 0.15 } },
    { id: "d", label: "I haven't touched either", ev: { food: 0.75 } },
  ] },
  { id: "drinks", kind: "pick", ask: "It's Friday night and everyone's out. By the end, how many alcoholic drinks have you had?", photo: "friends-beach", options: [
    { id: "0", label: "None" }, { id: "1", label: "One or two" }, { id: "2", label: "Three or four" }, { id: "3", label: "I stopped counting" },
  ] },
  { id: "nights", kind: "pick", ask: "And how many nights a week look like that?", photo: "friends-beach", when: (a) => Boolean(a.drinks) && a.drinks !== "0", options: [
    { id: "0", label: "One at most" }, { id: "1", label: "Two or three" }, { id: "2", label: "Four or more" },
  ] },
  { id: "purpose", kind: "scale", ask: "There's usually something tomorrow that I'm looking forward to.", photo: "teal-smile", options: agree("people") },
  { id: "smoke", kind: "pick", ask: "You smell cigarette smoke. What does it remind you of?", help: "Vaping counts too.", photo: "swimmers", options: [
    { id: "never", label: "Other people. I've never smoked" },
    { id: "past", label: "A habit I left years ago" },
    { id: "recent", label: "Something I stopped in the last year or so" },
    { id: "some", label: "A cigarette or vape I have now and then" },
    { id: "daily", label: "My next one" },
  ] },
  { id: "recover", kind: "scale", ask: "When something goes wrong, I'm usually over it by the next day.", photo: "morning-light", options: agree("calm") },
  { id: "elders", kind: "pick", ask: "Think of your parents and grandparents. How old did the oldest one get, or how old are they now?", photo: "older-couple", options: [
    { id: "a", label: "Over 90" }, { id: "b", label: "In their 80s" }, { id: "c", label: "In their 70s" }, { id: "d", label: "Under 70" }, { id: "skip", label: "I don't know" },
  ] },
  { id: "told", kind: "many", ask: "Has a doctor ever told you something about any of these?", help: "Choose all that fit.", photo: "consultation", options: [
    { id: "bp", label: "High blood pressure" }, { id: "sugar", label: "Diabetes or high blood sugar" }, { id: "heart", label: "A heart attack, stroke or heart condition" },
    { id: "kidney", label: "Kidney trouble" }, { id: "other", label: "Another long-term condition" }, { id: "none", label: "No, never" }, { id: "unseen", label: "I haven't seen a doctor in years" },
  ] },
  { id: "blood", kind: "pick", ask: "When was your blood last tested while you felt perfectly fine?", photo: "consultation", options: [
    { id: "year", label: "In the last year" }, { id: "few", label: "One to three years ago" }, { id: "long", label: "Longer ago than that" }, { id: "never", label: "It never has been" },
  ] },
  { id: "stranger", kind: "pick", ask: "Last one. Someone who knows you well is asked about your health. What do they say?", photo: "group-hug", weight: 1.3, options: [
    { id: "a", label: "“Never better”", ev: { feel: 1 } },
    { id: "b", label: "“Good, I think”", ev: { feel: 0.7 } },
    { id: "c", label: "“Up and down”", ev: { feel: 0.3 } },
    { id: "d", label: "“I worry about them”", ev: { feel: 0 } },
  ] },
];

export const visible = (a: Answers) => QUESTIONS.filter((q) => !q.when || q.when(a));

const SMOKE: Record<string, number> = { never: 1, past: 0.7, recent: 0.35, some: 0.25, daily: 0 };
const DRINK = [[1, 1, 1], [0.9, 0.8, 0.55], [0.7, 0.5, 0.3], [0.45, 0.25, 0.1]];
const TOLD: Record<string, number> = { bp: 0.4, sugar: 0.15, heart: 0.05, kidney: 0.2, other: 0.45, unseen: 0.6, none: 1 };
const ELDERS: Record<string, number> = { a: 1, b: 0.85, c: 0.6, d: 0.25 };

export type AreaResult = { key: Area; level: number; years: number };
export type Result = {
  age: number;
  bodyAge: number;
  range: [number, number];
  score: number;
  band: "high" | "moderate" | "low";
  /** True when smoking or health history held the score at HELD. */
  held: boolean;
  areas: AreaResult[];
  /** Whether answers within the areas told the same story. */
  agreement: "close" | "mixed" | "apart";
};

const HELD = 69;
export const bandOf = (s: number): Result["band"] => (s >= 75 ? "high" : s >= 55 ? "moderate" : "low");
const clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n));

export function yearsFor(key: Area, level: number) {
  const { best, worst } = AREAS[key];
  return level >= TYPICAL ? (best * (level - TYPICAL)) / (100 - TYPICAL) : (worst * (TYPICAL - level)) / TYPICAL;
}

function total(levels: Record<Area, number>) {
  let sum = 0, weights = 0;
  for (const k of AREA_KEYS) {
    const w = AREAS[k].worst - AREAS[k].best;
    sum += w * levels[k];
    weights += w;
  }
  const raw = Math.round(sum / weights);
  const heavy = levels.habits < 30 || levels.history < 25;
  return { score: heavy ? Math.min(raw, HELD) : raw, held: heavy && raw > HELD };
}

export function result(a: Answers): Result {
  const age = Number(a.age);
  const found = Object.fromEntries(AREA_KEYS.map((k) => [k, [] as [number, number][]])) as Record<Area, [number, number][]>;
  let skipped = 0;
  for (const q of visible(a)) {
    if (a[q.id] === "skip") skipped++;
    const ev = q.options.find((o) => o.id === a[q.id])?.ev;
    if (ev) for (const k of Object.keys(ev) as Area[]) found[k].push([ev[k]!, q.weight ?? 1]);
  }

  // Smoking and drinking: the heavier of the two sets the level, so one can't hide the other.
  found.habits.push([Math.min(SMOKE[a.smoke as string] ?? 0.6, DRINK[Number(a.drinks ?? 0)][Number(a.nights ?? 0)]), 1]);

  // History: the most serious condition sets the level, and each further one lowers it. Family counts a little.
  const told = ((a.told as string[] | undefined) ?? []).map((t) => TOLD[t]).sort((x, y) => x - y);
  const own = told.length ? Math.max(0, told[0] - 0.1 * (told.length - 1)) : 0.6;
  const elders = ELDERS[a.elders as string];
  found.history.push([elders === undefined ? own : own * 0.85 + elders * 0.15, 1]);

  const levels = {} as Record<Area, number>;
  let spread = 0, compared = 0;
  for (const k of AREA_KEYS) {
    const list = found[k];
    const w = list.reduce((s, [, x]) => s + x, 0);
    const mean = w ? list.reduce((s, [v, x]) => s + v * x, 0) / w : TYPICAL / 100;
    levels[k] = Math.round(mean * 100);
    if (list.length > 1) {
      spread += Math.sqrt(list.reduce((s, [v, x]) => s + x * (v - mean) ** 2, 0) / w);
      compared++;
    }
  }
  spread = compared ? spread / compared : 0;

  const areas = AREA_KEYS.map((key) => ({ key, level: levels[key], years: yearsFor(key, levels[key]) }));
  // With a heavy weight like daily smoking, good answers elsewhere can balance it but never read as "younger".
  const heavy = levels.habits < 30 || levels.history < 25;
  const shift = clamp(areas.reduce((s, x) => s + x.years, 0), heavy ? 0 : -8, 15);
  const bodyAge = clamp(Math.round(age + shift), 18, 100);
  const agreement = spread < 0.18 ? "close" : spread < 0.28 ? "mixed" : "apart";
  const half = { close: 2, mixed: 3, apart: 4 }[agreement] + (skipped > 1 ? 1 : 0);
  const { score, held } = total(levels);
  return { age, bodyAge, range: [Math.max(18, bodyAge - half), bodyAge + half], score, band: bandOf(score), held, areas, agreement };
}

/** The score if one area rose to 85 and everything else stayed the same. */
export function scoreIf(r: Result, key: Area) {
  const levels = Object.fromEntries(r.areas.map((x) => [x.key, x.key === key ? Math.max(x.level, 85) : x.level])) as Record<Area, number>;
  return total(levels).score;
}

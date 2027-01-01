/**
 * The Healthy Years Check: the conversation, and what the report may say. Pure functions, used in the browser
 * and again on the server, so the emailed report is always worked out from the answers themselves.
 *
 * Wording approved by Adeniyi on 30 December 2026. The questions, the findings, the weights and the body age are
 * Aurea's own: they have NOT been validated and need sign-off from the clinical team. The report is never called a
 * diagnosis. The emailed PDF explains each area in full: see reading.ts.
 *
 * Each of the seven areas gets a level from 0 to 100 (60 is an ordinary adult) and one of three labels. The Healthy
 * Years Score is the average level, weighted by how many years each area can move. Body age is the person's age plus
 * the years each area adds or takes away.
 */

export type Part = "Hello" | "Your days" | "Your nights" | "Your people" | "Your story";
export type Answers = Record<string, string | string[] | undefined>;
export type Option = { id: string; label: string };
export type Step = {
  id: string;
  part: Part;
  kind: "text" | "number" | "pick" | "many" | "body" | "care";
  ask: string;
  help?: string;
  options: Option[];
  photo?: { name: string; position: string };
  /** What we say once it's answered, shown above the next question. */
  reply?: (a: Answers) => string;
  when?: (a: Answers) => boolean;
  /** For "care" steps: the part of the body it is about. */
  about?: string;
};

const o = (...pairs: [string, string][]): Option[] => pairs.map(([id, label]) => ({ id, label }));
export const list = (v: string | string[] | undefined): string[] => (Array.isArray(v) ? v : v ? [v] : []);
export const nameOf = (a: Answers) => String(a.name ?? "").trim();

export const BODY: { id: string; label: string; the: string; many?: boolean }[] = [
  { id: "head", label: "Head", the: "head" },
  { id: "throat", label: "Throat", the: "throat" },
  { id: "lungs", label: "Lungs", the: "lungs", many: true },
  { id: "joints", label: "Joints", the: "joints", many: true },
  { id: "heart", label: "Heart", the: "heart" },
  { id: "stomach", label: "Stomach", the: "stomach" },
  { id: "liver", label: "Liver", the: "liver" },
  { id: "kidneys", label: "Kidneys", the: "kidneys", many: true },
  { id: "gut", label: "Gut", the: "gut" },
  { id: "bladder", label: "Bladder", the: "bladder" },
  { id: "skin", label: "My skin", the: "skin" },
  { id: "all", label: "All over", the: "whole body" },
  { id: "else", label: "Somewhere else", the: "body" },
];
const HOW_LONG = o(["days", "A few days"], ["weeks", "A few weeks"], ["months", "One to three months"], ["long", "Longer than that"]);
const FEELS = o(["hurts", "It hurts"], ["tight", "Tight or heavy"], ["burns", "It burns"], ["swollen", "Swollen"], ["off", "Just not right"]);
export const CARE = { feel: FEELS, long: HOW_LONG };
const OFTEN = o(["0", "Not at all"], ["1", "Several days"], ["2", "More than half the days"], ["3", "Nearly every day"]);

const parts = (a: Answers) => list(a.body).filter((x) => x !== "none");
const chestFeel = (a: Answers, feels: string[]) => ["heart", "lungs"].some((p) => parts(a).includes(p) && feels.includes(list(a[`care-${p}`])[0]));
/** They used the word tight, on the stairs, in the chest question or on the body map. */
const chestIsTight = (a: Answers) => a.why === "chest" || a.chest === "active" || a.chest === "rest" || chestFeel(a, ["tight"]);
/** Tightness, pain or burning in the chest. Any of them gets the same care, whatever word they chose. */
export const chestTight = (a: Answers) => chestIsTight(a) || chestFeel(a, ["hurts", "burns"]);
/** They have to stop on the stairs because they are out of breath. */
export const stopsForBreath = (a: Answers) => (a.stairs === "rest" || a.stairs === "down") && a.why === "breath";
const losing = (a: Answers) => a.outfit === "looser" && a.trying === "no";
const alone = (a: Answers) => a.people === "none";
const lowMood = (a: Answers) => Number(a.interest ?? 0) + Number(a.low ?? 0) >= 3;
/** Jokes stop once someone has told us something serious. */
const serious = (a: Answers) => chestTight(a) || losing(a) || alone(a) || lowMood(a);
const joke = (a: Answers, funny: string, plain = "Thank you.") => (serious(a) ? plain : funny);

/** Shown wherever low mood is answered: the page, the PDF and the email. */
export const HURT_YOURSELF = "If you ever feel you might hurt yourself, call your local emergency number or go to the nearest hospital now.";
export const CHEST_AT_REST = "Chest pain or tightness while you're resting needs a doctor today. If it's happening now, or comes with sweating, breathlessness or pain in your arm or jaw, call your local emergency number.";
/** The line for this person's chest answers: today when it comes at rest, this week otherwise. */
export const chestLine = (a: Answers) => (a.chest === "rest" ? CHEST_AT_REST : TIGHT_CHEST);
export const TIGHT_CHEST = "Chest pain or tightness is worth seeing a doctor about this week. If it's happening now, call your local emergency number.";

const CARE_STEPS: Step[] = BODY.map((b) => ({
  id: `care-${b.id}`, part: "Hello" as const, kind: "care" as const, about: b.id,
  ask: b.id === "else" ? "Wherever it is, what does it feel like?" : `Your ${b.the}. What ${b.many ? "do they" : "does it"} feel like?`,
  options: [], when: (a: Answers) => parts(a).includes(b.id),
}));

export const STEPS: Step[] = [
  { id: "name", part: "Hello", kind: "text", ask: "What should we call you?", help: "Your first name is perfect.", options: [], photo: { name: "headscarf", position: "50% 56%" },
    reply: (a) => `Lovely to meet you, ${nameOf(a)}. No right answers here, just honest ones.` },
  { id: "sex", part: "Hello", kind: "pick", ask: "Are you female or male?", help: "Some things show up differently in women and men.", options: o(["f", "Female"], ["m", "Male"]), photo: { name: "headscarf", position: "50% 56%" } },
  { id: "month", part: "Hello", kind: "pick", ask: "How have you been this past month?", photo: { name: "headscarf", position: "50% 56%" },
    options: o(["well", "Really well"], ["fine", "Mostly fine"], ["notme", "Not quite myself"], ["bad", "Not good"]),
    reply: (a) => (a.month === "well" || a.month === "fine" ? "That's good to hear." : "Thank you for telling us. Let's take it gently.") },
  { id: "different", part: "Hello", kind: "many", ask: "What's been different?", help: "Choose as many as you like.", when: (a) => a.month === "notme" || a.month === "bad",
    options: o(["tired", "I'm tired"], ["mood", "My mood"], ["sleep", "My sleep"], ["pain", "Aches or pain"], ["else", "Something else"]) },
  { id: "howlong", part: "Hello", kind: "pick", ask: "How long has it been going on?", when: (a) => a.month === "notme" || a.month === "bad", options: HOW_LONG, reply: () => "Thank you." },
  { id: "age", part: "Hello", kind: "number", ask: "How many birthdays have you had?", options: [], reply: (a) => joke(a, "That's a lot of cake.") },
  { id: "pregnant", part: "Hello", kind: "pick", ask: "Are you pregnant, or were you in the last three months?", when: (a) => a.sex === "f", options: o(["no", "No"], ["yes", "Yes"]) },
  { id: "body", part: "Hello", kind: "body", ask: "Is any part of you asking for some care?", help: "Tap as many as you like.", options: BODY.map(({ id, label }) => ({ id, label })),
    reply: (a) => (parts(a).length ? "Thank you. We'll keep that in mind." : "That's good to hear.") },
  { id: "most", part: "Hello", kind: "pick", ask: "Which bothers you most?", when: (a) => parts(a).length > 1, options: BODY.map(({ id, label }) => ({ id, label })) },
  ...CARE_STEPS,
  { id: "chest", part: "Hello", kind: "pick", ask: "Does your chest ever hurt or feel tight?", when: (a) => parts(a).includes("heart") || parts(a).includes("lungs"),
    options: o(["no", "No"], ["active", "When I'm moving about"], ["rest", "Even when I'm resting"]) },

  { id: "stairs", part: "Your days", kind: "pick", ask: "You're meeting a friend on the third floor, and the lift's broken. What happens?", photo: { name: "video-call", position: "42% 22%" },
    options: o(["chat", "I walk up chatting"], ["breath", "I get there a bit breathless"], ["rest", "I stop for a rest"], ["down", "I'd ask them to come down"]),
    reply: (a) => (a.stairs === "rest" ? "You wouldn't be the first. Can we ask one more thing about that?" : a.stairs === "down" ? joke(a, "Good friends come down.") : "") },
  { id: "why", part: "Your days", kind: "pick", ask: "What makes you stop?", photo: { name: "video-call", position: "42% 22%" }, when: (a) => a.stairs === "rest" || a.stairs === "down",
    options: o(["breath", "I'm out of breath"], ["legs", "My legs ache"], ["chest", "My chest feels tight"], ["tired", "I'm just tired"]), reply: () => "Thank you for telling us." },
  { id: "breath", part: "Your days", kind: "pick", ask: "When did something last leave you happily out of breath? Dancing counts.",
    options: o(["week", "This week"], ["month", "This month"], ["cant", "Can't remember"]), reply: (a) => (a.breath === "cant" ? joke(a, "Then you're due a dance.") : "") },
  { id: "three", part: "Your days", kind: "pick", ask: "It's 3pm on an ordinary day. How are you holding up?",
    options: o(["fine", "Fine"], ["coffee", "I need a coffee"], ["fight", "Fighting to stay awake"]), reply: (a) => (a.three === "fight" ? "That sounds hard to carry all day." : "") },
  { id: "thirst", part: "Your days", kind: "pick", ask: "Are you thirstier than you used to be?", options: o(["no", "No"], ["yes", "Yes"]) },
  { id: "pee", part: "Your days", kind: "pick", ask: "Do you get up at night to pee?", options: o(["no", "Hardly ever"], ["once", "Once"], ["yes", "Twice or more"]), reply: () => "Thank you." },
  { id: "plate", part: "Your days", kind: "pick", ask: "What did you eat last? Tell us what took up most of the plate.", photo: { name: "breakfast", position: "50% 62%" },
    options: o(["veg", "Vegetables or beans"], ["meat", "Meat or fish"], ["carb", "Rice, bread or swallow"], ["fried", "Something fried or packaged"]),
    reply: (a) => joke(a, "No judgement. We were just hungry for details.", "No judgement here.") },
  { id: "drink", part: "Your days", kind: "pick", ask: "And what did you drink with it?", options: o(["water", "Water"], ["tea", "Tea or coffee"], ["sweet", "Juice, malt or a soft drink"]), reply: () => "Got it." },
  { id: "balance", part: "Your days", kind: "pick", ask: "Stand up with us for a second. Can you balance on one leg for ten seconds, near a wall?",
    options: o(["easy", "Easy"], ["wobble", "I wobbled"], ["stop", "I had to stop"], ["skip", "I'd rather not"]),
    reply: (a) => (a.balance === "wobble" ? joke(a, "We hope nobody was watching.") : a.balance === "skip" ? "That's fine. Let's carry on." : "") },
  { id: "outfit", part: "Your days", kind: "pick", ask: "You find a favourite outfit from five years ago. How does it fit?",
    options: o(["same", "The same"], ["tighter", "Tighter"], ["looser", "Looser"]), reply: (a) => (a.outfit === "tighter" ? joke(a, "Clothes do shrink in the wardrobe.") : "") },
  { id: "trying", part: "Your days", kind: "pick", ask: "Were you trying to lose weight?", when: (a) => a.outfit === "looser", options: o(["yes", "Yes"], ["no", "No"]), reply: () => "Thank you for telling us." },
  { id: "string", part: "Your days", kind: "pick", ask: "Got a piece of string? Cut it as long as you are tall, fold it in half, and see if it goes round your waist.",
    options: o(["room", "Yes, with some left over"], ["just", "Just about"], ["no", "No"], ["skip", "I don't have string"]), reply: (a) => (a.string === "skip" ? "That's fine." : "Thank you for doing that. It tells us a lot.") },

  { id: "sleep", part: "Your nights", kind: "pick", ask: "How did you sleep last night?", options: o(["well", "Slept well"], ["ages", "Took ages to drop off"], ["waking", "Kept waking up"], ["short", "Too short"]),
    reply: (a) => (a.sleep === "well" ? "" : "Sorry about that. Long nights are hard.") },
  { id: "hours", part: "Your nights", kind: "pick", ask: "About how many hours do you usually get?", options: o(["4", "Under five"], ["5", "Five or six"], ["7", "Seven or eight"], ["9", "Nine or more"]) },
  { id: "morning", part: "Your nights", kind: "pick", ask: "And how do you feel in the first hour of the morning?", options: o(["rested", "Rested"], ["slow", "Slow, then fine"], ["none", "As if I hadn't slept"]), reply: () => "Thank you." },
  { id: "snore", part: "Your nights", kind: "pick", ask: "Has anyone said you snore loudly, or stop breathing in your sleep?", options: o(["no", "No"], ["yes", "Yes"], ["unsure", "I'm not sure"]) },
  { id: "mind", part: "Your nights", kind: "pick", ask: "When something worries you at night, what does your mind do?", options: o(["go", "Lets it go"], ["round", "Goes round for a while"], ["up", "Keeps me up"]),
    reply: (a) => (a.mind === "up" ? "That's a lot to hold on your own. Thank you for telling us." : "") },
  { id: "interest", part: "Your nights", kind: "pick", ask: "In the past two weeks, how often have you had little interest in things you usually enjoy?", options: OFTEN },
  { id: "low", part: "Your nights", kind: "pick", ask: "And how often have you felt low?", options: OFTEN, reply: (a) => (Number(a.interest ?? 0) + Number(a.low ?? 0) > 0 ? "Thank you for trusting us with that." : "") },
  { id: "alcohol", part: "Your nights", kind: "pick", ask: "You're out with friends. How many alcoholic drinks do you usually have?", options: o(["0", "I don't drink"], ["1", "One or two"], ["3", "Three or more"]), reply: () => "Thanks for being honest." },
  { id: "nights", part: "Your nights", kind: "pick", ask: "How many nights a week?", when: (a) => a.alcohol === "1" || a.alcohol === "3", options: o(["1", "One at most"], ["2", "Two or three"], ["4", "Four or more"]) },
  { id: "smoke", part: "Your nights", kind: "pick", ask: "Do you smoke, or did you once?", options: o(["never", "Never"], ["past", "I stopped"], ["some", "Sometimes"], ["daily", "Every day"]), reply: (a) => (a.smoke === "past" ? "That takes real strength. Well done." : "") },

  { id: "people", part: "Your people", kind: "pick", ask: "It's 2am and something's gone wrong. How many people could you call?", photo: { name: "group-hug", position: "45% 52%" },
    options: o(["many", "Three or more"], ["few", "One or two"], ["none", "Nobody comes to mind"]), reply: (a) => (a.people === "many" ? "You're loved." : a.people === "none" ? "Thank you for trusting us with that." : "") },
  { id: "forward", part: "Your people", kind: "pick", ask: "What are you looking forward to?", options: o(["soon", "Something soon"], ["far", "Something far off"], ["none", "Nothing right now"]),
    reply: (a) => (a.forward === "none" ? "That's okay to say." : "We hope it's everything you want.") },
  { id: "knows", part: "Your people", kind: "pick", ask: "If the person who knows you best was sitting here, what would they say about your health?",
    options: o(["fine", "You're fine"], ["slow", "Slow down"], ["go", "Please go and get checked"]), reply: (a) => (a.knows === "go" ? "It sounds like someone cares about you." : "") },

  { id: "told", part: "Your story", kind: "many", ask: "Has a doctor ever told you something was wrong, or worth watching?", help: "Choose all that fit.", photo: { name: "away-call", position: "50% 30%" },
    options: o(["bp", "Blood pressure"], ["sugar", "Blood sugar"], ["chol", "Cholesterol"], ["heart", "Heart"], ["else", "Something else"], ["none", "No"]), reply: () => "Thank you. That helps." },
  { id: "care", part: "Your story", kind: "pick", ask: "Is someone looking after it with you now?", when: (a) => list(a.told).some((x) => x !== "none"), options: o(["yes", "Yes"], ["no", "Not right now"]) },
  { id: "meds", part: "Your story", kind: "pick", ask: "Do you take any medicine every day?", options: o(["0", "No"], ["1", "Yes, one or two"], ["3", "Yes, three or more"]), reply: () => "Okay, noted." },
  { id: "family", part: "Your story", kind: "many", ask: "Tell us about your family. Did your parents, brothers or sisters have any of these before 60?", help: "Choose all that fit.",
    options: o(["heart", "Heart attack or stroke"], ["sugar", "Diabetes"], ["cancer", "Cancer"], ["none", "None"], ["unsure", "I don't know"]),
    reply: (a) => (list(a.family).some((x) => ["heart", "sugar", "cancer"].includes(x)) ? "We're sorry. Thank you for sharing it." : "Thank you.") },
  { id: "blood", part: "Your story", kind: "pick", ask: "Last one. When did you last have a blood test?", options: o(["year", "This year"], ["few", "One to three years ago"], ["long", "Longer ago"], ["never", "Never"]),
    reply: (a) => `That's everything. Thank you for talking to us, ${nameOf(a)}.` },
];

/** Picking one of these clears the rest, and the other way round. */
export const ONLY = new Set(["none", "unsure"]);
export const PARTS: Part[] = ["Hello", "Your days", "Your nights", "Your people", "Your story"];
export const FIRST_NIGHT = "sleep";

/** The steps this person sees. The part that bothers them most is asked about first. */
export function visible(a: Answers): Step[] {
  const seen = STEPS.filter((s) => !s.when || s.when(a)).map((s) => (s.id === "most" ? { ...s, options: s.options.filter((x) => parts(a).includes(x.id)) } : s));
  const top = seen.findIndex((s) => s.kind === "care");
  const most = seen.findIndex((s) => s.id === `care-${a.most}`);
  if (top >= 0 && most > top) seen.splice(top, 0, ...seen.splice(most, 1));
  return seen;
}

export function validName(raw: string) {
  const s = raw.replace(/\s+/g, " ").trim();
  // Letters, spaces, hyphens and apostrophes only: the name goes in the subject of an email.
  return /^\p{L}[\p{L}\p{M}' ’-]{0,29}$/u.test(s) ? s : "";
}
export const validAge = (v: unknown) => /^\d{1,3}$/.test(String(v)) && Number(v) >= 18 && Number(v) <= 110;

export function answered(step: Step, a: Answers): boolean {
  const v = a[step.id];
  const ids = new Set(step.options.map((x) => x.id));
  switch (step.kind) {
    case "text": return typeof v === "string" && Boolean(validName(v));
    case "number": return validAge(v);
    case "pick": return typeof v === "string" && ids.has(v);
    case "care": return Array.isArray(v) && FEELS.some((x) => x.id === v[0]) && HOW_LONG.some((x) => x.id === v[1]);
    case "many": return Array.isArray(v) && v.length > 0 && v.every((x) => ids.has(x));
    case "body": return Array.isArray(v) && v.length > 0 && (v.length === 1 && v[0] === "none" ? true : v.every((x) => ids.has(x)));
  }
}

/** Keeps only the answers to questions this person was asked. Null when something is missing or isn't one of ours. */
export function cleanAnswers(raw: unknown): Answers | null {
  if (!raw || typeof raw !== "object") return null;
  const src = raw as Answers;
  const out: Answers = {};
  for (const s of STEPS) {
    const v = src[s.id];
    if (typeof v === "string") out[s.id] = v.slice(0, 60);
    else if (Array.isArray(v)) out[s.id] = [...new Set(v.filter((x): x is string => typeof x === "string"))].slice(0, 14);
  }
  const steps = visible(out);
  if (!steps.every((s) => answered(s, out)) || out.pregnant === "yes") return null;
  const keep = new Set(steps.map((s) => s.id));
  for (const k of Object.keys(out)) if (!keep.has(k)) delete out[k];
  out.name = validName(String(out.name));
  return out;
}

/* ---------- Reading the answers back ---------- */

const LONG: Record<string, string> = { days: "for a few days", weeks: "for a few weeks", months: "for one to three months", long: "for more than three months" };
const HOURS: Record<string, string> = { "4": "under five hours", "5": "five or six hours", "7": "seven or eight hours", "9": "nine hours or more" };
export const and = (xs: string[]) => (xs.length < 2 ? xs.join("") : `${xs.slice(0, -1).join(", ")} and ${xs[xs.length - 1]}`);
const TOLD: Record<string, string> = { bp: "blood pressure", sugar: "blood sugar", chol: "cholesterol", heart: "your heart", else: "something else" };
const KIN: Record<string, string> = { heart: "a heart attack or stroke", sugar: "diabetes", cancer: "cancer" };
const kin = (a: Answers) => list(a.family).filter((x) => x in KIN);
const DIFF: Record<string, string> = { tired: "tired", mood: "low in your mood", sleep: "short of good sleep", pain: "in some pain" };

const thing = (id: string) => (id === "all" ? "whole body" : id === "else" ? "other sore spot" : BODY.find((x) => x.id === id)!.the);
/** "Your throat and lungs have hurt for a few weeks", for parts that share the same feeling and length of time. */
function feeling(ids: string[], a: Answers): string {
  const [feel, long] = list(a[`care-${ids[0]}`]);
  const who = ids.length === 1 && ids[0] === "else" ? "Another part of you" : `Your ${and(ids.map(thing))}`;
  const plural = ids.length > 1 || Boolean(BODY.find((x) => x.id === ids[0])!.many);
  const verb: Record<string, string> = { hurts: plural ? "have hurt" : "has hurt", tight: plural ? "have felt tight or heavy" : "has felt tight or heavy", burns: plural ? "have burned" : "has burned", swollen: plural ? "have been swollen" : "has been swollen", off: plural ? "haven't felt right" : "hasn't felt right" };
  return `${who} ${verb[feel] ?? "needs care"} ${LONG[long] ?? ""}`.trim();
}

/** What we heard, a line at a time, each with the question that would change it. */
export function heard(a: Answers): { id: string; text: string }[] {
  const out: { id: string; text: string }[] = [];
  const diff = list(a.different).map((x) => DIFF[x]).filter(Boolean);
  if (diff.length) out.push({ id: "different", text: `You've been ${and(diff)} ${LONG[String(a.howlong)] ?? ""}`.trim() });
  else if (a.month === "well" || a.month === "fine") out.push({ id: "month", text: a.month === "well" ? "You've been really well this month" : "You've been mostly fine this month" });
  else out.push({ id: "month", text: "You haven't been quite yourself this month" });
  for (const p of parts(a)) out.push({ id: `care-${p}`, text: feeling([p], a) });
  if (chestIsTight(a)) out.push({ id: a.why === "chest" ? "why" : a.chest === "active" || a.chest === "rest" ? "chest" : "body", text: "Your chest feels tight at times" });
  if (losing(a)) out.push({ id: "trying", text: "You've lost weight without trying" });
  out.push({ id: "hours", text: `You usually sleep ${HOURS[String(a.hours)]}${a.morning === "none" ? " and wake up tired" : a.morning === "rested" ? " and wake up rested" : ""}` });
  const w = [a.thirst === "yes" ? "you're thirstier than usual" : "", a.pee === "yes" ? "you're up at night to pee" : ""].filter(Boolean);
  if (w.length) out.push({ id: a.thirst === "yes" ? "thirst" : "pee", text: w.join(", and ").replace(/^y/, "Y") });
  out.push({ id: "stairs", text: { chat: "Three flights of stairs are no trouble", breath: "Three flights of stairs leave you a bit breathless", rest: "You stop for a rest on three flights of stairs", down: "You'd rather skip three flights of stairs" }[String(a.stairs)]! });
  if (a.mind === "up") out.push({ id: "mind", text: "Worries keep you up at night" });
  if (a.smoke === "daily" || a.smoke === "some") out.push({ id: "smoke", text: a.smoke === "daily" ? "You smoke every day" : "You smoke sometimes" });
  const told = list(a.told).filter((x) => x !== "none").map((x) => TOLD[x]);
  if (told.length) out.push({ id: "told", text: `A doctor has mentioned ${and(told)}` });
  const f = kin(a);
  if (f.length) out.push({ id: "family", text: `Someone close to you had ${and(f.map((x) => KIN[x]))} before 60` });
  return out;
}

/* ---------- The report ---------- */

export type Label = "well" | "eye" | "look";
export const LABELS: Record<Label, string> = { well: "Looks well", eye: "Keep an eye on it", look: "Look into it" };
export type AreaKey = "mind" | "strength" | "habits" | "heart" | "food" | "energy" | "sugar";
export type Area = { key: AreaKey; name: string; label: Label; level: number; line: string; good: string; /** Years this area adds to body age, or takes off when negative. */ years: number };
export type Finding = { title: string; label: "eye" | "look"; line: string };
export type Report = {
  name: string;
  age: number;
  sex: "f" | "m";
  score: number;
  bodyAge: number;
  /** Something serious was reported, so body age is never shown below the real age. */
  heavy: boolean;
  /** Something they told us matters more than the number, so body age is never shown below the real age. */
  floor: boolean;
  areas: Area[];
  /** Things that sit outside the seven areas: unplanned weight loss and the parts of the body they told us about. */
  extra: Finding[];
  /** doctor: something shouldn't wait. support: low mood, where we don't sell. */
  mode: "calm" | "well" | "doctor" | "support";
  title: string;
  summary: string;
  doctor: string;
  /** Short clinical summary for whoever they show it to. */
  notes: string;
};

export const AREAS: Record<AreaKey, { name: string; best: number; worst: number }> = {
  mind: { name: "Mind and mood", best: -1.5, worst: 3 },
  strength: { name: "Strength and balance", best: -2.5, worst: 4 },
  habits: { name: "Smoking and alcohol", best: -0.5, worst: 9 },
  heart: { name: "Heart and lungs", best: -0.7, worst: 5 },
  food: { name: "Food and drink", best: -1.5, worst: 2.5 },
  energy: { name: "Energy and sleep", best: -1.2, worst: 2.5 },
  sugar: { name: "Blood sugar", best: -0.7, worst: 4 },
};
const TYPICAL = 60;
const clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n));
/** Years an area adds at this level. An ordinary adult (60) adds nothing. */
export const yearsAt = (key: AreaKey, level: number) =>
  level >= TYPICAL ? (AREAS[key].best * (level - TYPICAL)) / (100 - TYPICAL) : (AREAS[key].worst * (TYPICAL - level)) / TYPICAL;
export const ageFrom = (age: number, years: number, floor: boolean) => clamp(Math.round(age + clamp(years, floor ? 0 : -7, 14)), 18, 115);
const mean = (...xs: number[]) => xs.reduce((s, x) => s + x, 0) / xs.length;
const pickv = (v: unknown, m: Record<string, number>, d = 0.6) => m[String(v)] ?? d;

const WORDS = ["No", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten"];
const count = (n: number) => WORDS[n] ?? String(n);
/** "Two", or "Two things" when no sentence before it says what is being counted. */
const things = (n: number, well: number) => (well ? count(n) : `${count(n)} thing${n === 1 ? "" : "s"}`);
const sentences = (xs: string[]) => xs.map((x) => (/[.!?]$/.test(x) ? x : `${x}.`)).join(" ");

export function report(a: Answers): Report {
  const name = nameOf(a), age = Number(a.age), sex = a.sex === "m" ? "m" : "f";
  const diff = list(a.different), told = list(a.told), fam = list(a.family);
  const uncared = a.care === "no";
  const lasting = a.howlong === "months" || a.howlong === "long";
  const chest = chestTight(a), low = lowMood(a), thin = losing(a), stops = stopsForBreath(a);
  const out: Area[] = [];
  const add = (key: AreaKey, label: Label, raw: number, line: string, good: string) => {
    const n = Math.round(raw * 100);
    const level = label === "well" ? clamp(n, 65, 100) : label === "eye" ? clamp(n, 38, 60) : clamp(n, 5, 35);
    out.push({ key, name: AREAS[key].name, label, level, line, good, years: yearsAt(key, level) });
  };

  // Mind and mood
  const mind = mean(pickv(a.mind, { go: 1, round: 0.65, up: 0.2 }), pickv(a.people, { many: 1, few: 0.75, none: 0.15 }), pickv(a.forward, { soon: 1, far: 0.8, none: 0.25 }), low ? 0 : diff.includes("mood") ? 0.4 : 0.9);
  if (low) add("mind", "look", mind, "You've been carrying a lot. This is common, and it gets easier with help.", "");
  else if (a.mind === "up" || a.people === "none" || diff.includes("mood")) add("mind", "eye", mind, a.people === "none" ? "Nobody comes to mind for a bad night, and that's a lot to hold alone." : a.mind === "up" ? "Worries keep you up at night." : "Your mood hasn't been itself lately.", "");
  else add("mind", "well", mind, "", a.people === "many" ? "You have people to call on a bad day" : "Worries don't hold on to you for long");

  // Strength and balance
  const unsteady = age >= 65 && a.balance === "stop";
  const str = mean(pickv(a.balance, { easy: 1, wobble: 0.55, stop: 0.15 }), pickv(a.breath, { week: 1, month: 0.65, cant: 0.15 }), a.why === "legs" ? 0.3 : 0.8);
  if (unsteady) add("strength", "look", str, "Ten seconds on one leg was hard to hold, and at your age that's worth a doctor's check.", "");
  else if (a.balance === "stop" || a.why === "legs" || (a.breath === "cant" && a.balance !== "easy")) add("strength", "eye", str, a.balance === "stop" ? "Ten seconds on one leg was hard to hold." : a.why === "legs" ? "Your legs ache on the stairs." : "It's been a while since you moved enough to get out of breath.", "");
  else add("strength", "well", str, "", a.balance === "easy" ? "You're steady on your feet" : "You still get moving");

  // Smoking and alcohol: the heavier of the two decides, so one can't hide the other
  const smoke = pickv(a.smoke, { never: 1, past: 0.75, some: 0.3, daily: 0 });
  const booze = a.alcohol === "0" ? 1 : a.alcohol === "1" ? pickv(a.nights, { "1": 0.95, "2": 0.8, "4": 0.55 }) : pickv(a.nights, { "1": 0.55, "2": 0.35, "4": 0.1 });
  const habits = Math.min(smoke, booze);
  const heavyDrink = a.alcohol === "3" && (a.nights === "2" || a.nights === "4");
  const drinkLine = heavyDrink ? "you often have three or more drinks" : a.alcohol === "3" ? "nights out come with three or more drinks" : a.nights === "4" ? "you drink on most nights" : "";
  const smokeLine = a.smoke === "daily" ? "you smoke every day" : a.smoke === "some" ? "you still smoke sometimes" : "";
  const habitLine = [smokeLine, drinkLine].filter(Boolean).join(", and ").replace(/^y/, "Y").replace(/^n/, "N");
  if (a.smoke === "daily" || heavyDrink) add("habits", "look", habits, `${habitLine}.`, "");
  else if (habitLine) add("habits", "eye", habits, `${habitLine}.`, "");
  else add("habits", "well", habits, "", a.smoke === "past" ? "You stopped smoking, which is one of the best things you could do" : a.alcohol === "0" ? "You don't smoke or drink" : "You've never smoked, and you go easy on alcohol");

  // Heart and lungs
  const breathless = ((a.stairs === "rest" || a.stairs === "down") && a.why === "breath") || (a.stairs === "breath" && (a.breath === "cant" || smoke < 0.5));
  const heartTold = told.includes("heart"), watch = heartTold || told.includes("bp") || told.includes("chol");
  const what = and(told.filter((x) => ["bp", "chol", "heart"].includes(x)).map((x) => TOLD[x]));
  const heart = mean(pickv(a.stairs, { chat: 1, breath: 0.7, rest: 0.3, down: 0.25 }), watch ? (uncared ? 0.1 : 0.4) : 0.9, fam.includes("heart") ? 0.4 : 0.85, chest ? 0 : 0.9);
  const when = a.chest === "rest" ? "today" : "this week";
  if (chest) add("heart", "look", heart, chestIsTight(a) ? `Your chest feels tight at times, and that's worth a doctor's time ${when}.` : `You told us about pain in your chest, and that's worth a doctor's time ${when}.`, "");
  else if (watch && uncared) add("heart", "look", heart, `A doctor has mentioned ${what}, and nobody is looking after it with you now.`, "");
  else if (stops) add("heart", "look", heart, "You have to stop for breath on the stairs, and that's worth a doctor's time.", "");
  else if (breathless) add("heart", "eye", heart, "Stairs shouldn't leave you this breathless.", "");
  else if (watch) add("heart", "eye", heart, `A doctor has mentioned ${what}, so it's worth keeping close.`, "");
  else if (fam.includes("heart")) add("heart", "eye", heart, "Heart trouble runs in your family, so it's worth looking early.", "");
  else add("heart", "well", heart, "", a.stairs === "chat" ? "Stairs don't slow you down" : a.stairs === "breath" ? "You manage three flights of stairs" : "Nothing you told us points to your heart");

  // Food and drink
  const food = mean(pickv(a.plate, { veg: 1, meat: 0.8, carb: 0.45, fried: 0.1 }), pickv(a.drink, { water: 1, tea: 0.8, sweet: 0.1 }));
  const plate = a.plate === "fried" ? "fried or packaged food filled most of your plate" : a.plate === "carb" ? "rice, bread or swallow filled most of your plate" : "";
  if (food < 0.63) add("food", "eye", food, `${[plate, a.drink === "sweet" ? "you had something sweet to drink" : ""].filter(Boolean).join(", and ").replace(/^./, (c) => c.toUpperCase())}.`, "");
  else add("food", "well", food, "", "Your last meal was a good one");

  // Energy and sleep
  const tired = diff.includes("tired") || diff.includes("sleep");
  const snores = a.snore === "yes" && a.morning === "none";
  const energy = mean(pickv(a.sleep, { well: 1, ages: 0.45, waking: 0.4, short: 0.35 }), pickv(a.hours, { "4": 0.1, "5": 0.5, "7": 1, "9": 0.65 }), pickv(a.morning, { rested: 1, slow: 0.7, none: 0.1 }), pickv(a.three, { fine: 1, coffee: 0.65, fight: 0.15 }), tired ? (lasting ? 0 : 0.35) : 0.9);
  if (snores) add("energy", "look", energy, "Your nights may not be giving you real rest, even when they're long enough.", "");
  else if (diff.includes("tired") && lasting) add("energy", "look", energy, "You've been tired for a while, and sleep isn't fixing it.", "");
  else if (energy < 0.62 || a.hours === "4" || a.snore === "yes") add("energy", "eye", energy, a.snore === "yes" ? "Someone has noticed that you snore loudly or stop breathing in your sleep." : a.hours === "4" ? "You usually get less than five hours of sleep." : a.morning === "none" ? "You wake up as if you hadn't slept." : a.three === "fight" ? "Afternoons are a fight to stay awake." : "Your sleep has been a bit broken.", "");
  else add("energy", "well", energy, "", a.morning === "rested" ? "You wake up rested" : "You sleep well enough");

  // Blood sugar
  const wide = a.string === "no", kinSugar = fam.includes("sugar"), signs = [a.thirst === "yes", a.pee === "yes"].filter(Boolean).length;
  const points = signs + (wide ? 1 : 0) + (kinSugar ? 1 : 0);
  const sugarTold = told.includes("sugar");
  const sugar = clamp(0.95 - points * 0.22 - (sugarTold ? (uncared ? 0.6 : 0.4) : 0) - (a.drink === "sweet" ? 0.05 : 0), 0, 1);
  const why = and([a.thirst === "yes" ? "thirst" : "", a.pee === "yes" ? "nights broken by trips to the toilet" : "", wide ? "a wider waist" : "", kinSugar ? "a family with diabetes" : ""].filter(Boolean)).replace(/^./, (c) => c.toUpperCase());
  const sugarLook = points >= 2 || (sugarTold && uncared);
  if (sugarLook) add("sugar", "look", sugar, points >= 2 ? `${why} all point the same way, and sugar is worth ruling out.` : "A doctor has mentioned blood sugar, and nobody is looking after it with you now.", "");
  else if (sugarTold) add("sugar", "eye", sugar, "A doctor has mentioned blood sugar, so it's worth keeping close.", "");
  else if (points === 1) add("sugar", "eye", sugar, kinSugar ? "Diabetes runs in your family, so it's worth looking early." : `${why} can have many causes, and sugar is one to rule out.`, "");
  else add("sugar", "well", sugar, "", "Nothing you told us points to your blood sugar");

  const extra: Finding[] = [];
  if (thin) extra.push({ title: "Your weight", label: "look", line: "Losing weight without trying always deserves a doctor's visit." });
  // Parts that share a feeling go in one line, and a long list becomes a short sentence.
  const sets = new Map<string, string[]>();
  for (const p of parts(a)) {
    const k = list(a[`care-${p}`]).join();
    if (chest && /^(tight|hurts|burns)/.test(k) && (p === "heart" || p === "lungs")) continue;
    sets.set(k, [...(sets.get(k) ?? []), p]);
  }
  const lasts = (k: string) => k.endsWith("months") || k.endsWith("long");
  const ache = [...sets.keys()].some(lasts);
  if (sets.size) {
    const n = [...sets.values()].flat().length;
    extra.push({
      title: "Where it bothers you", label: ache ? "look" : "eye",
      line: n > 4 ? `You told us about ${n} parts of your body${ache ? ", some for more than a month" : ""}. It's worth going through them together.` : sentences([...sets.values()].map((ids) => feeling(ids, a))),
    });
  }
  // Not themselves, for a reason the body map and the seven areas don't pick up.
  const unwell = (a.month === "notme" || a.month === "bad") && (diff.includes("pain") || diff.includes("else")) && !parts(a).length;
  if (unwell) extra.push({ title: "How you've been", label: lasting ? "look" : "eye", line: lasting ? "You haven't felt like yourself for more than a month, and that deserves a doctor's time." : "You haven't felt like yourself lately. If it doesn't lift in a few weeks, see a doctor." });
  const untold = told.includes("else") && uncared;
  if (untold) extra.push({ title: "What your doctor told you", label: "look", line: "Something was worth watching, and nobody is looking after it with you now." });
  // Someone who knows them well is worried, which often comes before the person notices anything.
  if (a.knows === "go") extra.push({ title: "Someone close to you", label: "eye", line: "The person who knows you best wants you to get checked. People close to us often notice a change first, so it's worth listening." });
  if (a.meds === "3") extra.push({ title: "Your medicines", label: "eye", line: "You take three or more medicines every day. Ask a doctor or pharmacist to go through them with you once a year." });
  if (age >= 40 && (a.blood === "long" || a.blood === "never")) extra.push({ title: "Your last blood test", label: "eye", line: a.blood === "never" ? "You've never had a blood test. From 40, a check every year or two is a good habit." : "Your last blood test was more than three years ago. From 40, a check every year or two is a good habit." });
  if (fam.includes("cancer")) extra.push({ title: "Your family", label: "eye", line: "Cancer runs in your family, so it's worth looking early." });

  const well = out.filter((x) => x.label === "well").length;
  const look = out.filter((x) => x.label === "look").length + extra.filter((x) => x.label === "look").length;
  const eye = out.filter((x) => x.label === "eye").length + extra.filter((x) => x.label === "eye").length;

  const total = (Object.keys(AREAS) as AreaKey[]).reduce((s, k) => s + AREAS[k].worst - AREAS[k].best, 0);
  let score = Math.round(out.reduce((s, x) => s + x.level * (AREAS[x.key].worst - AREAS[x.key].best), 0) / total);
  const years = out.reduce((s, x) => s + x.years, 0);
  // A good answer elsewhere can balance something heavy, but never make it read as younger or as a high score.
  // Anything marked for a closer look counts as heavy, so the headline numbers never reassure more than the words do.
  const heavy = habits < 0.3 || chest || thin || low || (heartTold && uncared) || look > 0;
  if (heavy) score = Math.min(score, 69);
  // Smoking, heavy drinking and a condition a doctor has named can't be cancelled out by good answers elsewhere.
  const floor = heavy || a.smoke === "some" || a.smoke === "daily" || a.alcohol === "3" || watch || sugarTold || a.meds === "1" || a.meds === "3";
  const bodyAge = ageFrom(age, years, floor);

  const mode = chest || thin ? "doctor" : low ? "support" : look + eye === 0 ? "well" : "calm";
  const wellWords = `${count(well)} part${well === 1 ? "" : "s"} of your health look${well === 1 ? "s" : ""} well.`;
  const title = mode === "doctor" ? `${name}, please see a doctor soon.` : mode === "well" ? `You sound well today, ${name}.` : `Take a breath, ${name}. Here's how you are today.`;
  const summary = mode === "doctor" ? "We'll be here for what comes next."
    : mode === "well" ? "Let's find out if the inside agrees."
    : mode === "support" ? "You've been carrying a lot. This is common, and it gets easier with help."
    : `${well ? `${wellWords} ` : ""}${look ? `${things(look, well)} ${look === 1 ? "is" : "are"} worth a closer look` : `${things(eye, well)} ${eye === 1 ? "is" : "are"} worth keeping an eye on`}, and we can do that with you.`;

  const soon = sugarLook || ache || untold || (watch && uncared) || stops || unsteady || (unwell && lasting) || (diff.includes("tired") && lasting);
  const doctor = chest ? `${chestLine(a)}${thin ? " Tell them about the weight you've lost too." : ""}`
    : thin ? "See a doctor this week about the weight you've lost. Don't wait for your place."
    : low ? "Please talk to a doctor or a counsellor soon. You don't have to wait for us."
    : soon ? "See a doctor about these in the next week or two, while you wait for your place."
    : "";

  const s = (id: string) => STEPS.find((x) => x.id === id)?.options.find((x) => x.id === a[id])?.label.toLowerCase() ?? "";
  const notes = sentences([
    `${sex === "m" ? "Man" : "Woman"}, ${age}`,
    diff.length ? `Reports ${and(diff.map((x) => ({ tired: "tiredness", mood: "low mood", sleep: "poor sleep", pain: "aches or pain", else: "a change in health" })[x]!))} ${LONG[String(a.howlong)]}` : "",
    ...[...new Set(parts(a).map((p) => list(a[`care-${p}`]).join()))].map((k) => {
      const [f, l] = k.split(",");
      const where = and(parts(a).filter((p) => list(a[`care-${p}`]).join() === k).map((p) => (p === "else" ? "another part" : thing(p))));
      return `${where[0].toUpperCase()}${where.slice(1)}: ${({ hurts: "pain", tight: "tightness", burns: "burning", swollen: "swelling", off: "not right" } as Record<string, string>)[f]} ${LONG[l]}`;
    }),
    chest ? (chestIsTight(a) ? "Chest tightness reported" : "Chest pain reported") : "",
    `Sleeps ${HOURS[String(a.hours)]}, ${a.morning === "none" ? "wakes unrefreshed" : a.morning === "rested" ? "wakes rested" : "slow to start"}${a.snore === "yes" ? ", snores or stops breathing" : ""}`,
    signs ? `${a.thirst === "yes" ? "Increased thirst" : ""}${signs === 2 ? ", " : ""}${a.pee === "yes" ? "Up at night to pee" : ""}`.replace(", Up", ", up") : "",
    a.stairs === "chat" ? "Climbs three flights without trouble" : a.why ? `Stops on three flights: ${({ breath: "breathless", legs: "leg ache", chest: "chest tightness", tired: "tired" } as Record<string, string>)[String(a.why)]}` : "Breathless after three flights",
    wide ? "Waist over half of height" : "", thin ? "Weight loss without trying" : "",
    a.interest !== undefined ? `Two mood questions: ${Number(a.interest) + Number(a.low)} out of 6` : "",
    `${({ never: "Never smoked", past: "Used to smoke", some: "Smokes sometimes", daily: "Smokes daily" } as Record<string, string>)[String(a.smoke)]}; ${a.alcohol === "0" ? "no alcohol" : `alcohol ${s("alcohol")} drinks, ${({ "1": "one night a week at most", "2": "two or three nights a week", "4": "four or more nights a week" } as Record<string, string>)[String(a.nights)]}`}`,
    told.some((x) => x !== "none") ? `Told before: ${and(told.map((x) => TOLD[x].replace("your heart", "heart")))}, ${uncared ? "not under care now" : "under care"}` : "",
    kin(a).length ? `Family before 60: ${and(kin(a).map((x) => KIN[x].replace(/^a /, "")))}` : "",
    a.meds === "0" ? "No daily medicines" : `Daily medicines: ${a.meds === "1" ? "one or two" : "three or more"}`,
    `Last blood test: ${s("blood")}`,
  ].filter(Boolean));

  return { name, age, sex, score, bodyAge, heavy, floor, areas: out, extra, mode, title, summary, doctor, notes };
}

/** Everything in one group, as the report's three lists use it. */
export function group(r: Report, label: Label): { title: string; line: string }[] {
  if (label === "well") return r.areas.filter((x) => x.label === "well").map((x) => ({ title: x.name, line: x.good }));
  return [...r.areas.filter((x) => x.label === label).map((x) => ({ title: x.name, line: x.line })), ...r.extra.filter((x) => x.label === label).map(({ title, line }) => ({ title, line }))];
}
export const paragraph = (xs: { line: string }[]) => sentences(xs.map((x) => x.line));
/** The heading on page two of the PDF. */
export function tally(r: Report) {
  const n = group(r, "well").length, look = group(r, "look").length, eye = group(r, "eye").length;
  const first = n ? `${count(n)} part${n === 1 ? "" : "s"} of your health look${n === 1 ? "s" : ""} well.` : "";
  const second = look ? `${things(look, n)} need${look === 1 ? "s" : ""} a closer look.` : eye ? `${things(eye, n)} ${eye === 1 ? "is" : "are"} worth keeping an eye on.` : "";
  return [first, second].filter(Boolean).join(" ");
}

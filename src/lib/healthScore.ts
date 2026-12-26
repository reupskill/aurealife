/*
 * Scoring for the Healthy Years Check. Pure functions, no storage and no network.
 *
 * Main score: the American Heart Association's Life's Essential 8 (adult scoring table),
 *   Lloyd-Jones et al, Circulation 2022, https://doi.org/10.1161/CIR.0000000000001078
 *   One exception: food. The published method uses a longer food questionnaire; we use five items worth 20 points each.
 * Blood sugar: the Finnish Diabetes Risk Score (0 to 26),
 *   Lindström & Tuomilehto, Diabetes Care 2003, https://doi.org/10.2337/diacare.26.3.725
 * Kidneys: SCORED (4 or more means worth testing),
 *   Bang et al, Arch Intern Med 2007, https://doi.org/10.1001/archinte.167.4.374
 *
 * Don't change a cut-off or a point value here without the clinical team and the source paper.
 */

export type Sex = "female" | "male";
export type Smoking = "never" | "quit5" | "quit1" | "quit0" | "vape" | "smoke";
export type FoodItem = "veg" | "fruit" | "protein" | "noSweetDrinks" | "noFried";
export type Condition = "bp" | "diabetes" | "highSugar" | "heart" | "heartFailure" | "legs" | "anaemia" | "protein" | "kidney";
export type Family = "none" | "second" | "first";

export type Answers = {
  age: number;
  sex: Sex;
  heightCm: number;
  weightKg: number;
  waistCm?: number;
  activeMinutes: number;
  activeDaily: boolean;
  sleepHours: number;
  smoking: Smoking;
  smokerAtHome: boolean;
  food: FoodItem[];
  conditions: Condition[];
  bpMedicine: boolean;
  cholesterolMedicine: boolean;
  familyDiabetes: Family;
  systolic?: number;
  diastolic?: number;
  /** mg/dL */
  totalCholesterol?: number;
  /** mg/dL */
  hdl?: number;
  /** Percent */
  hba1c?: number;
  /** mg/dL, fasting */
  fastingGlucose?: number;
};

export type FactorKey = "food" | "activity" | "nicotine" | "sleep" | "weight" | "cholesterol" | "sugar" | "pressure";
export type Factor = { key: FactorKey; points: number | null; reading: string };

/** First row whose limit is above the value. */
const below = (value: number, rows: [number, number][], rest: number) => rows.find(([limit]) => value < limit)?.[1] ?? rest;
const minus20 = (points: number, when: boolean) => (when ? Math.max(0, points - 20) : points);

export const activityPoints = (min: number) => below(min, [[1, 0], [30, 20], [60, 40], [90, 60], [120, 80], [150, 90]], 100);
export const sleepPoints = (h: number) => below(h, [[4, 0], [5, 20], [6, 40], [7, 70], [9, 100], [10, 90]], 40);
export const bmiPoints = (bmi: number) => below(bmi, [[25, 100], [30, 70], [35, 30], [40, 15]], 0);
export const nonHdlPoints = (mg: number, treated: boolean) => minus20(below(mg, [[130, 100], [160, 60], [190, 40], [220, 20]], 0), treated);

const SMOKING: Record<Smoking, number> = { never: 100, quit5: 75, quit1: 50, quit0: 25, vape: 25, smoke: 0 };
export const nicotinePoints = (s: Smoking, smokerAtHome: boolean) => minus20(SMOKING[s], smokerAtHome);

export function pressurePoints(sys: number, dia: number, treated: boolean) {
  const p = sys >= 160 || dia >= 100 ? 0 : sys >= 140 || dia >= 90 ? 25 : sys >= 130 || dia >= 80 ? 50 : sys >= 120 ? 75 : 100;
  return minus20(p, treated);
}

const diabetesPoints = (hba1c: number) => below(hba1c, [[7, 40], [8, 30], [9, 20], [10, 10]], 0);

/** Null when it can't be scored: no reading, or known diabetes without an HbA1c. */
export function sugarPoints(a: Pick<Answers, "hba1c" | "fastingGlucose" | "conditions">): number | null {
  const known = a.conditions.includes("diabetes");
  if (a.hba1c !== undefined) {
    if (known || a.hba1c >= 6.5) return diabetesPoints(a.hba1c);
    return a.hba1c < 5.7 ? 100 : 60;
  }
  if (known || a.fastingGlucose === undefined) return null;
  // The paper scores this range by HbA1c. Without one we give the highest score in it and ask for a repeat.
  if (a.fastingGlucose >= 126) return 40;
  return a.fastingGlucose < 100 ? 100 : 60;
}

export const bmiOf = (a: Pick<Answers, "heightCm" | "weightKg">) => a.weightKg / (a.heightCm / 100) ** 2;

export type Score = {
  factors: Factor[];
  measured: number;
  /** Average of the parts that could be scored. */
  score: number;
  /** Lowest and highest the full score could be once the missing numbers are in. */
  range: [number, number];
  band: "high" | "moderate" | "low";
};

export const bandOf = (score: number): Score["band"] => (score >= 80 ? "high" : score >= 50 ? "moderate" : "low");

export function healthScore(a: Answers): Score {
  const bmi = bmiOf(a);
  const nonHdl = a.totalCholesterol !== undefined && a.hdl !== undefined ? a.totalCholesterol - a.hdl : undefined;
  const sugar = a.hba1c !== undefined ? `HbA1c ${a.hba1c}%` : a.fastingGlucose !== undefined && !a.conditions.includes("diabetes") ? `Fasting ${Math.round(a.fastingGlucose)} mg/dL` : "";
  const smoked: Record<Smoking, string> = { never: "Never", quit5: "Stopped 5+ years ago", quit1: "Stopped 1 to 5 years ago", quit0: "Stopped in the last year", vape: "Vaping", smoke: "Smoking" };
  const factors: Factor[] = [
    { key: "food", points: a.food.length * 20, reading: `${a.food.length} of 5 good habits` },
    { key: "activity", points: activityPoints(a.activeMinutes), reading: `${a.activeMinutes} minutes a week` },
    { key: "nicotine", points: nicotinePoints(a.smoking, a.smokerAtHome), reading: smoked[a.smoking] + (a.smokerAtHome ? ", smoker at home" : "") },
    { key: "sleep", points: sleepPoints(a.sleepHours), reading: `${a.sleepHours} hours a night` },
    { key: "weight", points: bmiPoints(bmi), reading: `BMI ${bmi.toFixed(1)}` },
    { key: "pressure", points: a.systolic !== undefined && a.diastolic !== undefined ? pressurePoints(a.systolic, a.diastolic, a.bpMedicine) : null, reading: a.systolic !== undefined ? `${a.systolic}/${a.diastolic}${a.bpMedicine ? ", on medicine" : ""}` : "" },
    { key: "cholesterol", points: nonHdl === undefined ? null : nonHdlPoints(nonHdl, a.cholesterolMedicine), reading: nonHdl === undefined ? "" : `Non-HDL ${Math.round(nonHdl)} mg/dL${a.cholesterolMedicine ? ", on medicine" : ""}` },
    { key: "sugar", points: sugarPoints(a), reading: sugar },
  ];
  const known = factors.filter((f) => f.points !== null);
  const sum = known.reduce((n, f) => n + (f.points ?? 0), 0);
  const missing = factors.length - known.length;
  const score = Math.round(sum / known.length);
  return { factors, measured: known.length, score, range: [Math.round(sum / 8), Math.round((sum + missing * 100) / 8)], band: bandOf(score) };
}

export type SugarRisk = { points: number; max: number; waistMissing: boolean; inTen: string; level: "low" | "slight" | "raised" | "high" };

/** Finnish Diabetes Risk Score. Null when someone already has diabetes: the score doesn't apply. */
export function diabetesRisk(a: Answers): SugarRisk | null {
  if (a.conditions.includes("diabetes")) return null;
  const bmi = bmiOf(a);
  let p = a.age < 45 ? 0 : a.age < 55 ? 2 : a.age < 65 ? 3 : 4;
  p += bmi < 25 ? 0 : bmi <= 30 ? 1 : 3;
  if (a.waistCm !== undefined) {
    const [low, high] = a.sex === "male" ? [94, 102] : [80, 88];
    p += a.waistCm < low ? 0 : a.waistCm <= high ? 3 : 4;
  }
  if (!a.activeDaily) p += 2;
  if (!a.food.includes("veg") && !a.food.includes("fruit")) p += 1;
  if (a.bpMedicine) p += 2;
  if (a.conditions.includes("highSugar")) p += 5;
  p += a.familyDiabetes === "first" ? 5 : a.familyDiabetes === "second" ? 3 : 0;
  const [level, inTen] = p < 7 ? (["low", "about 1 in 100"] as const) : p < 12 ? (["slight", "about 1 in 25"] as const) : p < 15 ? (["raised", "about 1 in 6"] as const) : p <= 20 ? (["high", "about 1 in 3"] as const) : (["high", "about 1 in 2"] as const);
  return { points: p, max: 26, waistMissing: a.waistCm === undefined, inTen, level };
}

/** SCORED. Null when someone already has kidney disease. */
export function kidneyRisk(a: Answers): { points: number; test: boolean } | null {
  if (a.conditions.includes("kidney")) return null;
  const has = (c: Condition) => a.conditions.includes(c);
  const highPressure = has("bp") || a.bpMedicine || (a.systolic ?? 0) >= 140 || (a.diastolic ?? 0) >= 90;
  const points =
    (a.age < 50 ? 0 : a.age < 60 ? 2 : a.age < 70 ? 3 : 4) +
    [a.sex === "female", has("anaemia"), highPressure, has("diabetes"), has("heart"), has("heartFailure"), has("legs"), has("protein")].filter(Boolean).length;
  return { points, test: points >= 4 };
}

/** What each everyday habit would add to the score if it reached the top of its scale. Biggest first. */
export function levers(s: Score): { key: FactorKey; to: number; gain: number }[] {
  const sum = s.factors.reduce((n, f) => n + (f.points ?? 0), 0);
  return s.factors
    .filter((f) => f.points !== null && f.points < 100 && ["food", "activity", "sleep", "nicotine", "weight", "pressure"].includes(f.key))
    // Someone who has smoked can reach 75 in the published table, not 100.
    .map((f) => ({ key: f.key, top: f.key === "nicotine" && f.reading !== "Never, smoker at home" ? 75 : 100, now: f.points ?? 0 }))
    .filter((f) => f.top > f.now)
    .map((f) => {
      const to = Math.round((sum - f.now + f.top) / s.measured);
      return { key: f.key, to, gain: to - s.score };
    })
    .filter((f) => f.gain > 0)
    .sort((x, y) => y.gain - x.gain);
}

/** 180/120 or above needs acting on today, whatever the rest of the score says. */
export const urgentPressure = (a: Answers) => (a.systolic ?? 0) >= 180 || (a.diastolic ?? 0) >= 120;

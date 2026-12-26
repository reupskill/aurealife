"use client";
/* The idea behind Aurea, to play with: drag through the years and watch how someone feels drift apart from
   what's going on inside. It's a story, not data, so it names no condition and shows no numbers but the age. */
import { useState } from "react";
import { Scene } from "./Scene";

const FROM = 30;
const TO = 55;
const between = (age: number, a: number, b: number, x: number, y: number) => x + (y - x) * Math.min(1, Math.max(0, (age - a) / (b - a)));

export function QuietYears() {
  const [age, setAge] = useState(38);
  const late = age >= 47;
  const early = age >= 35 && !late;
  const feel = age < 47 ? "Fine" : age < 51 ? "A bit tired" : "Not fine";
  const inside = age < 35 ? "Steady" : age < 41 ? "First small changes" : late ? "Hard to ignore" : "Quietly building";
  const change = age < 41 ? between(age, 33, 41, 6, 36) : between(age, 41, 53, 36, 94);
  return (
    <Scene id="quiet-years-h" photo="man-window" alt="A man with his eyes closed beside a window" position="30% 22%" side="right" title="You feel fine. But what’s changing inside?">
      <div className="years">
        <div className="years-row"><span>How you feel</span><strong>{feel}</strong><b><i style={{ width: `${between(age, 46, 54, 92, 24)}%` }} /></b></div>
        <div className="years-row years-in"><span>What&apos;s changing inside</span><strong>{inside}</strong><b><i style={{ width: `${change}%` }} /></b></div>
        <label className="years-age">
          <span>Drag through the years</span><strong>Age {age}</strong>
          <input type="range" min={FROM} max={TO} value={age} onChange={(e) => setAge(Number(e.target.value))} aria-valuetext={`Age ${age}. Feels: ${feel}. Inside: ${inside}.`} />
        </label>
        <p className={early ? "years-say on" : "years-say"}>{early ? "This is where Aurea looks." : late ? "This is when people often find out." : "The best time to learn your normal."}</p>
      </div>
    </Scene>
  );
}

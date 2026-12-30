import type { KeyboardEvent, ReactNode } from "react";

/* A simple body to point at. Each organ and its label work as one tick box. */

type Spot = { id: string; label: string; x: number; y: number; line: string; art: ReactNode };
const LEFT = -26, RIGHT = 306;

const SPOTS: Spot[] = [
  { id: "head", label: "Head", x: RIGHT, y: 46, line: "M300 41h-98", art: <><path d="M174 17c-7-5-15-2-17 4-8 1-11 9-8 15-4 6 0 14 7 15 3 6 12 7 18 3 6 4 15 3 18-3 7-1 11-9 7-15 3-6 0-14-8-15-2-6-10-9-17-4z" /><path d="M174 17v37M160 30c4 0 7 3 7 7M189 30c-4 0-7 3-7 7" fill="none" /></> },
  { id: "throat", label: "Throat", x: LEFT, y: 100, line: "M30 95h139", art: <path d="M170 84h10v22h-10z" /> },
  { id: "lungs", label: "Lungs", x: RIGHT, y: 120, line: "M296 115l-86 26", art: <><path d="M165 130c-6-9-15-8-21 1-9 13-14 34-13 51 0 8 6 10 13 7l16-7c5-2 7-6 7-12z" /><path d="M185 130c6-9 15-8 21 1 9 13 14 34 13 51 0 8-6 10-13 7l-10-5c-7-3-11-7-11-14z" /></> },
  { id: "joints", label: "Joints", x: LEFT, y: 140, line: "M24 136l59 5", art: <><circle cx="94" cy="142" r="11" /><circle cx="256" cy="142" r="11" /><circle cx="73" cy="224" r="9" /><circle cx="277" cy="224" r="9" /></> },
  { id: "heart", label: "Heart", x: LEFT, y: 180, line: "M22 175h139", art: <path d="M176 156c6-7 17-3 17 7 0 11-11 17-17 23-6-6-15-12-15-23 0-10 10-14 15-7z" /> },
  { id: "stomach", label: "Stomach", x: RIGHT, y: 186, line: "M300 181l-86 32", art: <path d="M192 197c5 1 7 5 8 9 13-5 24 3 22 15-2 13-15 20-29 17-8-2-12-7-13-13 9 0 13-5 13-12z" /> },
  { id: "liver", label: "Liver", x: LEFT, y: 218, line: "M18 213h109", art: <path d="M130 200c14-9 34-10 50-5 5 2 5 7 0 10-13 8-26 19-41 21-10 1-14-19-9-26z" /> },
  { id: "kidneys", label: "Kidneys", x: RIGHT, y: 264, line: "M300 259h-70", art: <><path d="M126 238c9-5 15 2 12 11-3 8 0 13-4 19-6 7-14 0-14-12 0-8 1-15 6-18z" /><path d="M224 246c-9-5-15 2-12 11 3 8 0 13 4 19 6 7 14 0 14-12 0-8-1-15-6-18z" /></> },
  { id: "gut", label: "Gut", x: LEFT, y: 275, line: "M8 270h142", art: <><path d="M150 249h48a7 7 0 0 1 0 14h-44a7 7 0 0 0 0 14h40a7 7 0 0 1 0 14h-22" className="bm-gut" /><path d="M150 249h48a7 7 0 0 1 0 14h-44a7 7 0 0 0 0 14h40a7 7 0 0 1 0 14h-22" className="bm-gut-in" /></> },
  { id: "bladder", label: "Bladder", x: RIGHT, y: 334, line: "M296 329h-98", art: <path d="M175 312c13-3 23 5 21 17-2 11-11 17-21 17s-19-6-21-17c-2-12 8-20 21-17z" /> },
];

export function BodyMap({ value, toggle }: { value: string[]; toggle: (id: string) => void }) {
  return (
    <svg className="bm" viewBox="-34 0 416 372" role="group" aria-label="Parts of the body">
      <path fill="#dbe8e4" d="M175 4c26 0 40 19 40 44 0 20-9 36-21 43v12c2 9 14 13 32 18 27 7 40 20 45 46l24 128c3 15-3 23-12 25-10 2-17-4-20-17l-24-104 3 96c1 28 6 52 6 77H102c0-25 5-49 6-77l3-96-24 104c-3 13-10 19-20 17-9-2-15-10-12-25l24-128c5-26 18-39 45-46 18-5 30-9 32-18V91c-12-7-21-23-21-43 0-25 14-44 40-44z" />
      {SPOTS.map((s) => {
        const on = value.includes(s.id);
        const w = s.label.length * 9 + 18;
        return (
          <g key={s.id} role="checkbox" aria-checked={on} aria-label={s.label} tabIndex={0} className={on ? "bm-spot on" : "bm-spot"}
            onClick={() => toggle(s.id)}
            onKeyDown={(e: KeyboardEvent) => { if (e.key === " " || e.key === "Enter") { e.preventDefault(); toggle(s.id); } }}>
            <path d={s.line} className="bm-line" />
            <g className="bm-art">{s.art}</g>
            <rect x={s.x - 9} y={s.y - 24} width={w} height="37" rx="9" className="bm-tag" />
            <text x={s.x} y={s.y}>{s.label}</text>
          </g>
        );
      })}
    </svg>
  );
}

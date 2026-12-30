"use client";
/* What we believe. Each card says more when you hover over it, tap it or reach it with the keyboard. */

import { useState } from "react";
import { Photo } from "./Photo";

const BELIEFS = [
  { t: "Early beats urgent", more: "Most problems start quietly. Find them early and there's more you can do, with less worry.", photo: "floral-side", alt: "A woman in a floral shirt looking into the light", position: "50% 12%" },
  { t: "Everything is connected", more: "A bad night can touch your mood, your sugar and your heart. So we look at all of you together.", photo: "eye", alt: "A close view of an eye", position: "50% 50%" },
  { t: "You are your own normal", more: "What's normal for most people may not be for you. We learn yours, then watch for changes.", photo: "young-man", alt: "A young man resting in soft light", position: "50% 15%" },
  { t: "Calm helps more than fear", more: "We tell you what we found, what it means and what to do next. No scary words.", photo: "headscarf", alt: "A woman in a headscarf with her eyes lowered", position: "50% 30%" },
];

export function Beliefs() {
  const [open, setOpen] = useState(-1);
  return (
    <ul className="beliefs">
      {BELIEFS.map((b, i) => (
        <li key={b.t} className={open === i ? "on" : undefined}>
          <Photo name={b.photo} alt={b.alt} position={b.position} sizes="(max-width: 860px) 50vw, 25vw" />
          <h3 className="d3"><button type="button" aria-expanded={open === i} aria-controls={`belief-${i}`} onClick={() => setOpen(open === i ? -1 : i)}>{b.t}</button></h3>
          <div id={`belief-${i}`} className="belief-more"><p>{b.more}</p></div>
        </li>
      ))}
    </ul>
  );
}

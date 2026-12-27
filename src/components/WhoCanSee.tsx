"use client";
/* Privacy you can try: switch people on and off, the way a member decides who sees what. */
import { useState } from "react";
import { Scene } from "./Scene";

const PEOPLE = ["My partner", "My doctor", "My daughter", "My employer"];

export function WhoCanSee() {
  const [on, setOn] = useState<Record<string, boolean>>({ "My partner": true });
  const seen = PEOPLE.filter((p) => on[p]).length;
  return (
    <Scene id="private-h" photo="morning-light" alt="A woman with her eyes closed, enjoying warm morning light" position="24% 40%" side="right" title="Only you decide who sees inside">
      <div className="share">
        {PEOPLE.map((p) => (
          <button key={p} type="button" role="switch" aria-checked={!!on[p]} onClick={() => setOn({ ...on, [p]: !on[p] })}>{p}<b className={on[p] ? "on" : undefined} /></button>
        ))}
        <p aria-live="polite">{seen === 0 ? "Just you." : `You and ${seen} ${seen === 1 ? "other person" : "others"}. Change it any time.`}</p>
      </div>
    </Scene>
  );
}

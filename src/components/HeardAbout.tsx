"use client";
/* Custom, not from the canvas: keep when regenerating. Optional "How did you hear about us?" for waitlist forms. */

import { useState } from "react";

export const HEARD_OPTIONS = [
  "Instagram", "TikTok", "LinkedIn", "X (Twitter)", "YouTube", "A podcast", "A friend or family member",
  "A creator I follow", "My employer or HMO", "Google search", "News or an article", "An event", "Other",
];
const NEEDS_DETAIL = new Set(["A podcast", "A creator I follow", "An event", "Other"]);

/** Fields join the form named by `form` (or the surrounding form), as heardAbout and heardAboutDetail. */
export function HeardAbout({ form, dark = false }: { form?: string; dark?: boolean }) {
  const [v, setV] = useState("");
  const line = dark ? "rgba(246,242,234,0.35)" : "#DDD6CA";
  const field = { minHeight: 40, padding: "0 14px", borderRadius: 999, border: `1px solid ${line}`, background: "transparent", color: "inherit", fontSize: 14, fontFamily: "inherit" } as const;
  return (
    <div className="au-heard" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 8, fontSize: 14 }}>
      <label style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 10 }}>
        <span style={{ opacity: 0.8 }}>How did you hear about us?</span>
        <select form={form} name="heardAbout" value={v} onChange={(e) => setV(e.target.value)} style={{ ...field, paddingRight: 10, cursor: "pointer" }}>
          <option value="">Choose (optional)</option>
          {HEARD_OPTIONS.map((o) => (
            <option key={o} value={o} style={{ color: "#0E1E22" }}>{o}</option>
          ))}
        </select>
      </label>
      {NEEDS_DETAIL.has(v) ? (
        <label style={{ display: "flex", alignItems: "center" }}>
          <span style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)" }}>Which one?</span>
          <input form={form} name="heardAboutDetail" maxLength={120} placeholder="Which one?" style={{ ...field, minWidth: 180 }} />
        </label>
      ) : null}
    </div>
  );
}

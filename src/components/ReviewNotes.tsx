"use client";
/* Comments for reviewing the site before it goes live. The root layout shows this on preview builds only.
   Notes are kept in the reviewer's own browser: nothing is sent until they copy or share the list. */

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import "./review-notes.css";

type Note = { id: string; path: string; sel: string; fx: number; fy: number; where: string; quote: string; text: string };
type Draft = Omit<Note, "id" | "text"> & { id?: string; text: string };

const KEY = "aurea-review-notes";
const NONE: Note[] = [];
const PAGES: Record<string, string> = { "/": "Home", "/approach": "Approach", "/biology": "Your biology", "/biomarkers": "Biomarkers", "/membership": "Membership", "/loved-ones": "For loved ones", "/health-check": "Healthy Years Check", "/check": "Check, from a friend", "/privacy": "Privacy", "/priority": "Start sooner" };
const pageName = (path: string) => PAGES[path] ?? path;

let cache: { raw: string | null; notes: Note[] } = { raw: null, notes: NONE };
const listeners = new Set<() => void>();
function read(): Note[] {
  let raw: string | null = null;
  try { raw = localStorage.getItem(KEY); } catch { return cache.notes; }
  if (raw !== cache.raw) {
    let notes = NONE;
    try { notes = raw ? JSON.parse(raw) : NONE; } catch {}
    cache = { raw, notes };
  }
  return cache.notes;
}
function write(notes: Note[]) {
  const raw = JSON.stringify(notes);
  try { localStorage.setItem(KEY, raw); cache = { raw, notes }; } catch { cache = { ...cache, notes }; }
  listeners.forEach((f) => f());
}
function subscribe(f: () => void) {
  listeners.add(f);
  window.addEventListener("storage", f);
  return () => { listeners.delete(f); window.removeEventListener("storage", f); };
}

/** A path to the element that still works after a reload. */
function pathTo(el: Element) {
  const parts: string[] = [];
  let e: Element | null = el;
  while (e && e !== document.body) {
    if (e.id && !/^[_:]/.test(e.id)) { parts.unshift(`#${CSS.escape(e.id)}`); break; }
    const tag = e.tagName;
    const same: Element[] = e.parentElement ? [...e.parentElement.children].filter((x) => x.tagName === tag) : [e];
    parts.unshift(`${tag.toLowerCase()}:nth-of-type(${same.indexOf(e) + 1})`);
    e = e.parentElement;
  }
  return parts.join(" > ");
}
const clean = (s: string | null | undefined, max: number) => {
  const t = (s ?? "").replace(/\s+/g, " ").trim();
  return t.length > max ? `${t.slice(0, max)}…` : t;
};
function describe(el: Element) {
  const box = el.closest("section, header, footer, nav") ?? el;
  const heading = clean(box.querySelector("h1, h2, h3")?.textContent, 80) || (box.tagName === "FOOTER" ? "Footer" : "Top of the page");
  const img = el instanceof HTMLImageElement ? `Picture: ${el.alt || "no description"}` : "";
  return { where: heading, quote: img || clean((el as HTMLElement).innerText, 140) };
}
function place(n: { sel: string; fx: number; fy: number }) {
  let el: Element | null = null;
  try { el = document.querySelector(n.sel); } catch {}
  const r = el?.getBoundingClientRect();
  if (!r || (!r.width && !r.height)) return null;
  return { left: r.left + window.scrollX + r.width * n.fx, top: r.top + window.scrollY + r.height * n.fy };
}
function asText(notes: Note[]) {
  const out = [`Website comments (${notes.length})`];
  for (const path of new Set(notes.map((n) => n.path))) {
    out.push("", `${pageName(path)} page`);
    notes.forEach((n, i) => {
      if (n.path !== path) return;
      out.push(`${i + 1}. ${n.text}`, `   Section: ${n.where}${n.quote && n.quote !== n.where ? ` | On: "${n.quote}"` : ""}`);
    });
  }
  return out.join("\n");
}

export function ReviewNotes() {
  const notes = useSyncExternalStore(subscribe, read, () => NONE);
  const [picking, setPicking] = useState(false);
  const [draft, setDraft] = useState<Draft | null>(null);
  const [open, setOpen] = useState(false);
  const [said, setSaid] = useState("");
  const [sure, setSure] = useState(false);
  const [, redraw] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const plain = useRef<HTMLTextAreaElement>(null);

  // Pins follow the page when it changes height, for example when a question is opened.
  useEffect(() => {
    const tick = () => redraw((n) => n + 1);
    const ro = new ResizeObserver(tick);
    ro.observe(document.body);
    window.addEventListener("load", tick);
    window.addEventListener("popstate", tick);
    return () => { ro.disconnect(); window.removeEventListener("load", tick); window.removeEventListener("popstate", tick); };
  }, []);

  useEffect(() => {
    if (!picking) return;
    let lit: Element | null = null;
    const ours = (t: EventTarget | null) => !!root.current?.contains(t as Node);
    const light = (el: Element | null) => {
      lit?.removeAttribute("data-rv-lit");
      lit = el;
      lit?.setAttribute("data-rv-lit", "");
    };
    const move = (e: PointerEvent) => light(ours(e.target) ? null : (e.target as Element));
    const pick = (e: MouseEvent) => {
      if (ours(e.target)) return;
      e.preventDefault();
      e.stopPropagation();
      const el = e.target as Element;
      const r = el.getBoundingClientRect();
      setDraft({ path: location.pathname, sel: pathTo(el), fx: r.width ? (e.clientX - r.left) / r.width : 0, fy: r.height ? (e.clientY - r.top) / r.height : 0, ...describe(el), text: "" });
      setPicking(false);
    };
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") setPicking(false); };
    document.addEventListener("pointermove", move);
    document.addEventListener("click", pick, true);
    document.addEventListener("keydown", esc);
    return () => {
      light(null);
      document.removeEventListener("pointermove", move);
      document.removeEventListener("click", pick, true);
      document.removeEventListener("keydown", esc);
    };
  }, [picking]);

  const save = () => {
    if (!draft?.text.trim()) return;
    const { id, ...rest } = draft;
    const note = { ...rest, text: draft.text.trim() };
    write(id ? notes.map((n) => (n.id === id ? { ...note, id } : n)) : [...notes, { ...note, id: `${Date.now()}` }]);
    setDraft(null);
    setSaid("");
  };
  const start = () => { setOpen(false); setDraft(null); setPicking(true); };
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(asText(notes));
      setSaid("Copied. Paste it into our chat.");
    } catch {
      plain.current?.select();
      setSaid("Select the text below and copy it.");
    }
  };
  const share = async () => {
    try { await navigator.share({ text: asText(notes) }); } catch {}
  };
  const here = typeof location === "undefined" ? "" : location.pathname;

  return (
    <div ref={root} className="rv ph-no-capture">
      <div className="rv-pins">
        {notes.map((n, i) => {
          const at = n.path === here ? place(n) : null;
          return at ? <button key={n.id} type="button" style={at} aria-label={`Comment ${i + 1}: ${n.text}`} onClick={() => { setPicking(false); setOpen(false); setDraft(n); }}>{i + 1}</button> : null;
        })}
      </div>

      {picking ? (
        <div className="rv-bar" role="status"><span>Tap the part you want to comment on</span><button type="button" onClick={() => setPicking(false)}>Cancel</button></div>
      ) : draft ? (
        <div className="rv-card rv-write" role="dialog" aria-label="Your comment">
          <p className="rv-on">{draft.where}{draft.quote && draft.quote !== draft.where ? <span>{draft.quote}</span> : null}</p>
          <textarea autoFocus rows={4} aria-label="Your comment" placeholder="Type or write your comment" value={draft.text} onChange={(e) => setDraft({ ...draft, text: e.target.value })} />
          <div className="rv-acts">
            <button type="button" className="rv-main" onClick={save} disabled={!draft.text.trim()}>Save</button>
            <button type="button" onClick={() => setDraft(null)}>Cancel</button>
            {draft.id ? <button type="button" className="rv-end" onClick={() => { write(notes.filter((n) => n.id !== draft.id)); setDraft(null); }}>Delete</button> : null}
          </div>
        </div>
      ) : open ? (
        <div className="rv-card" role="dialog" aria-label="All comments">
          <div className="rv-acts"><strong>{notes.length === 1 ? "1 comment" : `${notes.length} comments`}</strong><button type="button" className="rv-end" onClick={() => { setOpen(false); setSure(false); setSaid(""); }}>Close</button></div>
          <ol className="rv-list">
            {notes.map((n, i) => (
              <li key={n.id}>
                <a href={n.path} onClick={(e) => {
                  if (n.path !== here) return;
                  e.preventDefault();
                  const at = place(n);
                  if (at) window.scrollTo({ top: at.top - 200, behavior: "smooth" });
                }}><b>{i + 1}</b><span>{n.text}<small>{pageName(n.path)}, {n.where}</small></span></a>
              </li>
            ))}
          </ol>
          <div className="rv-acts">
            <button type="button" className="rv-main" onClick={copy}>Copy all</button>
            {typeof navigator !== "undefined" && "share" in navigator ? <button type="button" onClick={share}>Share</button> : null}
            <button type="button" className="rv-end" onClick={() => { if (sure) { write([]); setOpen(false); } setSure(!sure); }}>{sure ? "Tap again to clear" : "Clear all"}</button>
          </div>
          {said ? <p role="status" className="rv-said">{said}</p> : null}
          {said.startsWith("Select") ? <textarea ref={plain} readOnly rows={5} aria-label="All comments as text" value={asText(notes)} /> : null}
        </div>
      ) : (
        <div className="rv-dock">
          <button type="button" className="rv-main" onClick={start}>Add a comment</button>
          {notes.length ? <button type="button" onClick={() => setOpen(true)}>See all ({notes.length})</button> : null}
        </div>
      )}
    </div>
  );
}

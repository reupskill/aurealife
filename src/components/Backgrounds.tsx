/* eslint-disable @next/next/no-img-element */
/* Where Aurea's own team has studied or worked, in alphabetical order and never tied to one person.
   These are parts of people's history, not partners of Aurea: keep the line that says so next to the logos.
   Add or remove one only with the agreement of the person it comes from.
   `h` is the drawn height in pixels, set by eye so that every logo carries the same weight.
   Without a `file`, the name is set in type: add the official logo to public/logos and name it here. */
const PLACES: { name: string; file?: string; w?: number; h?: number }[] = [
  { name: "54gene", file: "54gene.webp", w: 329 / 82, h: 23 },
  { name: "Indiana University", file: "indiana-university.webp", w: 714 / 160, h: 25 },
  { name: "Medical Research Council", file: "medical-research-council.webp", w: 192 / 300, h: 50 },
  { name: "National Physical Laboratory", file: "npl.webp", w: 644 / 160, h: 21 },
  { name: "Nexford University" },
  { name: "NYU Langone Health", file: "nyu-langone.webp", w: 567 / 240, h: 38 },
  { name: "University of Cambridge", file: "cambridge.webp", w: 865 / 180, h: 26 },
  { name: "University of Guelph", file: "guelph.svg", w: 1192 / 368, h: 31 },
  { name: "University of Oxford", file: "oxford.webp", w: 299 / 300, h: 48 },
];

export function Backgrounds() {
  return (
    <section className="bg wrap" aria-labelledby="bg-h">
      <div className="bg-say">
        <h2 id="bg-h" className="h3">Where our team has studied and worked</h2>
        <p className="fine">Part of our people&apos;s own history. These organisations don&apos;t endorse Aurea.</p>
      </div>
      <ul>
        {PLACES.map(({ name, file, w = 1, h = 28 }) => (
          <li key={name} style={{ "--h": `${h}px` } as React.CSSProperties}>
            {file ? <img src={`/logos/${file}`} alt={name} width={Math.round(w * h)} height={h} loading="lazy" /> : <span className="bg-word">{name}</span>}
          </li>
        ))}
      </ul>
    </section>
  );
}

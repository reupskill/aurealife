/* Where Aurea's own team has studied or worked, in alphabetical order and never tied to one person.
   Names only, no logos: these places are part of people's history, not partners of Aurea.
   Add or remove a name only with the agreement of the person it comes from. */
const PLACES = [
  "Indiana University",
  "Medical Research Council",
  "National Physical Laboratory",
  "NYU Langone Health",
  "University of Cambridge",
  "University of Guelph",
  "University of Oxford",
  "University of Port Harcourt",
];

export function Backgrounds() {
  return (
    <section className="bg wrap" aria-labelledby="bg-h">
      <div>
        <h2 id="bg-h" className="d3">Good science starts with good people</h2>
        <p className="body">Before Aurea, our team studied and worked in places like these.</p>
      </div>
      <ul>{PLACES.map((p) => <li key={p}>{p}</li>)}</ul>
    </section>
  );
}

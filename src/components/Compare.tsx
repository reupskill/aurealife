/* Fitness tracker, routine check-up and Aurea side by side. */
const HEAD = ["Your fitness tracker", "A routine check-up", "Aurea"];
const ROWS = [
  ["What it sees", "Movement, sleep and heart rate", "A handful of numbers", "150+ markers we can track, from your heart to your genes, chosen for you"],
  ["When it helps", "Today", "When something already feels wrong", "Years ahead, and all year round"],
  ["What you get", "Scores and streaks", "A printout, and a few minutes to talk about it", "A clear plan, and people to help you follow it"],
  ["Who's behind it", "An algorithm", "A busy doctor", "Scientists, doctors and technology, together"],
  ["Your information", "In one app", "Scattered on paper", "Private, and yours"],
];

export function Compare() {
  return (
    <table className="cmp">
      <thead>
        <tr><td />{HEAD.map((h, i) => <th key={h} scope="col" className={i === 2 ? "me" : undefined}>{h}</th>)}</tr>
      </thead>
      <tbody>
        {ROWS.map(([label, ...cells]) => (
          <tr key={label}>
            <th scope="row">{label}</th>
            {cells.map((c, i) => <td key={HEAD[i]} data-l={HEAD[i]} className={i === 2 ? "me" : undefined}>{c}</td>)}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

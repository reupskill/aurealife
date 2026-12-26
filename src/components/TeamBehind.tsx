/* Aurea's team, described by expertise. Nobody is named. Keep this list in step with the people actually
   working with Aurea: each entry should have at least one person behind it before the site goes live. */
const EXPERTS = [
  ["Senior doctors", "They set the standard for every result, and for every piece of advice you get."],
  ["Measurement scientists", "They make sure a number can be trusted before it ever reaches you."],
  ["Healthy ageing researchers", "They study why some people stay well for longer, and what the rest of us can learn from them."],
  ["Heart, kidney and hormone specialists", "They know the systems that change quietly, long before you'd notice."],
  ["Genetics experts", "They explain what you were born with, and what it does and doesn't mean for you."],
  ["Food, movement and mind experts", "They turn a result into something you can do on an ordinary Tuesday."],
  ["Engineers and data scientists", "They build our technology, and test it for mistakes and bias."],
  ["Privacy and ethics specialists", "They speak up for you whenever your information is involved."],
];

export function TeamBehind() {
  return (
    <section id="team" className="pine" aria-labelledby="team-h">
      <div className="wrap sec">
        <div className="head">
          <h2 id="team-h" className="d2">A world-class team, all looking at one person: you</h2>
          <p className="lede">Aurea is our doctors, scientists and specialists working side by side. Each sees your health from a different angle. Together, they give you one clear answer.</p>
        </div>
        <ul className="cols cols-4">
          {EXPERTS.map(([title, text]) => (
            <li key={title}>
              <h3 className="h3">{title}</h3>
              <p className="body">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

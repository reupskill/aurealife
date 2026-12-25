/* Describes the advisory board by area of expertise. Nobody is named, and nothing here says a seat is
   already filled: change the wording only when that is true and the person has agreed to be shown. */
const SEATS = [
  ["Clinical safety", "Senior doctors who set the standard for every result and every piece of advice."],
  ["Accuracy", "Measurement specialists who make sure a number can be trusted before you see it."],
  ["Healthy ageing", "Researchers who study why some people stay well for longer."],
  ["Heart, kidneys and hormones", "Specialists in the systems that change quietly, before you'd notice."],
  ["Genetics", "Scientists who explain what you were born with, and what it does and doesn't mean."],
  ["Food, movement and mind", "People who turn a result into something you can do on an ordinary Tuesday."],
  ["Health technology", "Engineers and data scientists who test our technology for mistakes and bias."],
  ["Privacy and ethics", "Advisers whose job is to argue for you whenever your information is involved."],
];

export function TeamBehind() {
  return (
    <section id="team" className="pine" aria-labelledby="team-h">
      <div className="wrap sec">
        <div className="head">
          <h2 id="team-h" className="d2">The people looking out for you</h2>
          <p className="lede">Aurea is built by scientists, doctors and technology leaders. We&apos;re now bringing together an advisory board around them, with a seat for each of these.</p>
        </div>
        <ul className="cols cols-4">
          {SEATS.map(([title, text]) => (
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

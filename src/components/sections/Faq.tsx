import { Eyebrow } from "@/components/ui/primitives";

const faqs = [
  { q: "What is Aurea?", a: "A private health membership that helps you understand your own body, and stay well for longer." },
  { q: "What does Aurea look at?", a: "More than 120 data points, all taken from your own body. Nothing artificial and nothing assumed: just your biology." },
  { q: "How is this different from a regular check-up?", a: "A check-up looks for what has already gone wrong. Aurea looks at the whole of you, far earlier, and keeps looking over time." },
  { q: "Who is Aurea for?", a: "Adults who want to stay ahead of their health, especially if something runs in the family or a reading has ever worried you." },
  { q: "Do I need to be unwell to join?", a: "Not at all. Most members feel perfectly fine. That's the best time to start." },
  { q: "Does Aurea replace my doctor?", a: "No. Aurea works alongside the care you already have, and gives you far better information to bring to it." },
  { q: "When does Aurea open?", a: "Soon. People on the waitlist will be invited first, as founding members." },
  { q: "What happens after I join the waitlist?", a: "You'll receive a confirmation, then a personal invitation when a founding place opens for you." },
  { q: "Can I join with my family?", a: "Yes. Founding members will be able to bring the people they love." },
  { q: "Is my data private?", a: "Yes. Your health information is yours. We never sell it." },
  { q: "How much will membership cost?", a: "Membership starts at $350 a year. Founding members hear the full details, and their benefits, first." },
];

export function Faq() {
  return (
    <section id="faq" className="mx-auto flex max-w-[1320px] flex-wrap gap-16 px-6 py-24 md:px-10 md:py-[120px]">
      <div className="flex min-w-0 flex-[1_1_320px] flex-col gap-4">
        <Eyebrow>Questions</Eyebrow>
        <h2 className="m-0 font-serif text-[clamp(40px,4.4vw,60px)] leading-[1.02] font-normal">Good to know.</h2>
      </div>
      <div className="min-w-0 flex-[2_1_560px] border-t border-rule">
        {faqs.map((f) => (
          <details key={f.q} className="border-b border-rule py-6">
            <summary className="flex min-h-11 items-center justify-between gap-4 text-[19px] font-medium">
              {f.q}
              <span aria-hidden="true" className="faq-plus font-serif text-[32px] text-teal transition-transform duration-200">
                +
              </span>
            </summary>
            <p className="m-0 mt-2.5 text-base leading-[1.6] text-body">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

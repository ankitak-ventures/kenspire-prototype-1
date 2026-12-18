import Link from "next/link";

const PHASES = [
  {
    months: "Months 1–3",
    title: "Validation",
    desc: "Test the idea, the market and your first go-to-market plan.",
  },
  {
    months: "Months 4–6",
    title: "Launch",
    desc: "Sharpen your USP, set up operations, win first customers.",
  },
  {
    months: "Months 7–9",
    title: "Growth",
    desc: "Scale operations, fix unit economics, build growth systems.",
  },
  {
    months: "Months 10–12",
    title: "Scaling",
    desc: "Get ready for next-stage funding, new markets and a leadership team.",
  },
];

export default function EntrepreneurialInitiatives() {
  return (
    <section className="home-ei-section" id="initiatives">
      <div className="home-ei-top">
        <div>
          <div className="home-ei-ey">Entrepreneurial initiatives</div>
          <h2>
            Idea to Series A
            <br />
            in <em>12 months.</em>
          </h2>
        </div>
        <p>
          The Kenspire Entrepreneur Initiative: a mentoring programme for Indian
          founders, with structured sessions, seasoned mentors and a growth
          guide you’ll actually use.
        </p>
      </div>

      <div className="home-ei-line" aria-hidden="true">
        <i />
      </div>

      <div className="home-ei-cols">
        {PHASES.map((phase) => (
          <div key={phase.title} className="home-ei-c">
            <div className="home-ei-m">{phase.months}</div>
            <h3>{phase.title}</h3>
            <p>{phase.desc}</p>
          </div>
        ))}
      </div>

      <div className="home-ei-ft">
        <div className="home-ei-sme">
          For growing SMEs →{" "}
          <b>Financial transformation &amp; value creation</b>
          <s>✳</s>
          <b>Leadership &amp; culture</b>
          <s>✳</s>
          <b>Organisation &amp; structured growth</b>
          <s>✳</s>
          <b>Governance</b>
        </div>
        <Link className="home-ei-go" href="#contact">
          Apply in 200 words →
        </Link>
      </div>
    </section>
  );
}

import "./EntrepreneurialInitiatives.css";
import Link from "next/link";

const PHASES = [
  {
    months: "Months 1–3",
    title: "Validation",
    desc: "Test the idea, the market and your first go-to-market plan.",
    left: "12.5%",
    top: "240px",
  },
  {
    months: "Months 4–6",
    title: "Launch",
    desc: "Sharpen your USP, set up operations, win first customers.",
    left: "37.5%",
    top: "185px",
  },
  {
    months: "Months 7–9",
    title: "Growth",
    desc: "Scale operations, fix unit economics, build growth systems.",
    left: "62.5%",
    top: "120px",
  },
  {
    months: "Months 10–12",
    title: "Scaling",
    desc: "Get ready for next-stage funding, new markets and a leadership team.",
    left: "87.5%",
    top: "45px",
  },
];

export default function EntrepreneurialInitiatives() {
  return (
    <section id="initiatives" className="ei-section">
      <div className="ei-top">
        <div>
          <small>Entrepreneurial initiatives</small>
          <h2>
            Idea to Series A
            <br />
            in <em>12 months.</em>
          </h2>
          <p>
            The Kenspire Entrepreneur Initiative: a mentoring programme for
            Indian founders, with structured sessions, seasoned mentors and a
            growth guide you&apos;ll actually use.
          </p>
        </div>
        <a
          className="ei-btn"
          href="https://wa.me/91XXXXXXXXXX?text=Hi%2C%20I%20would%20like%20to%20talk%20to%20your%20expert."
          target="_blank"
          rel="noopener noreferrer"
        >
          Talk to Our Expert →
        </a>
      </div>

      <div className="ei-gr">
        <span className="ei-ax">↑ Stage of growth</span>
        <div className="ei-ln">
          <svg
            viewBox="0 0 1200 300"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <polygon
              points="0,300 0,275 150,240 450,185 750,120 1050,45 1200,18 1200,300"
              fill="rgb(184, 216, 107)"
              opacity=".09"
            />
            <polyline
              points="0,275 150,240 450,185 750,120 1050,45 1200,18"
              fill="none"
              stroke="rgb(184, 216, 107)"
              strokeWidth="3"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
        </div>
        {PHASES.map((p) => (
          <span
            key={p.title}
            className="ei-pt"
            style={{ left: p.left, top: p.top }}
          >
            <b>{p.title}</b>
          </span>
        ))}
      </div>

      <div className="ei-cols">
        {PHASES.map((p) => (
          <div key={p.title} className="ei-col">

            <h3>{p.title}</h3>
            <p>{p.desc}</p>
          </div>
        ))}
      </div>

      <div className="ei-sme">
        <Link href="#contact">For growing SMEs →</Link>
        <span>Financial transformation &amp; value creation</span>
        <span>Leadership &amp; culture</span>
        <span>Organisation &amp; structured growth</span>
        <span>Governance</span>
      </div>
    </section>
  );
}

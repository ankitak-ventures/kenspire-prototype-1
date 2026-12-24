import "./CareersSection.css";
import Link from "next/link";

const JOBS = [
  [
    "Strategy Consultant",
    "0–2 yrs",
    "MBA",
    "business plans, revenue models, industry research",
  ],
  [
    "Management Consultant",
    "0–5 yrs",
    "CA",
    "SOPs, management tools, process improvement",
  ],
];

export default function CareersSection() {
  return (
    <section id="careers" className="cr-sec">
      <p className="cr-lb">Careers</p>
      <h2 className="cr-ct">Career at Kenspire</h2>
      <div className="cr-jl">
        {JOBS.map((j) => (
          <Link key={j[0]} className="cr-jr" href="#contact">
            <div>
              <h3>{j[0]}</h3>
              <p className="cr-s">
                {j[1]} · {j[2]} · {j[3]}
              </p>
            </div>
            <div className="cr-r">
              Chennai · On-site{" "}
              <span className="cr-ap">
                Apply{" "}
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M4 12h16M14 6l6 6-6 6" />
                </svg>
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

import Link from "next/link";

const STATS = [
  { val: "25–29", label: "years of experience, one-on-one mentoring" },
  { val: "Day 01", label: "on live projects" },
  { val: "∞", label: "learning and certifications" },
  { val: "3+", label: "sectors: retail, logistics, manufacturing" },
];

const VALUES = [
  "Creativity & Entrepreneurship",
  "Self-Governance",
  "Abundance Mentality",
  "Learning Culture",
  "Integrity",
];

const STAT_COPIES = [0, 1, 2, 3];

export default function EngagementScrollSection() {
  return (
    <section className="home-es-section" id="careers">
      <div className="home-es-top">
        <div>
          <div className="home-es-ey">Employee engagement initiatives</div>
          <h2>
            Grow <em>faster</em> than your peers.
          </h2>
        </div>
        <p>
          A platform for young professionals to find their passion, purpose and
          talent, with real client work from day one.
        </p>
      </div>

      <div className="home-es-mq">
        <div className="home-es-tk">
          {STAT_COPIES.map((copy) =>
            STATS.map((s) => (
              <div key={`${copy}-${s.val}`} className="home-es-st-wrap">
                <div className="home-es-st">
                  <b>{s.val}</b>
                  <span>{s.label}</span>
                </div>
                <i className="home-es-sep" aria-hidden="true">
                  ✳
                </i>
              </div>
            ))
          )}
        </div>
      </div>

      <div className="home-es-mq">
        <div className="home-es-tk home-es-rev">
          {STAT_COPIES.map((copy) =>
            VALUES.map((v) => (
              <div key={`${copy}-${v}`} className="home-es-st-wrap">
                <span className="home-es-v">{v}</span>
                <i className="home-es-sep" aria-hidden="true">
                  ✳
                </i>
              </div>
            ))
          )}
        </div>
      </div>

      <div className="home-es-rl">
        <div className="home-es-lbl">Open roles · Chennai · On-site</div>
        <Link className="home-es-r" href="#contact">
          <div>
            <h3>Strategy Consultant</h3>
            <p>
              0–2 yrs · MBA · business plans, revenue models, industry research
            </p>
          </div>
          <i>→</i>
        </Link>
        <Link className="home-es-r" href="#contact">
          <div>
            <h3>Management Consultant</h3>
            <p>
              0–5 yrs · CA · SOPs, management tools, process improvement
            </p>
          </div>
          <i>→</i>
        </Link>
      </div>
    </section>
  );
}

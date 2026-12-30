import "./EngagementScrollSection.css";

const VALUES = [
  "Creativity & Entrepreneurship",
  "Self-Governance",
  "Abundance Mentality",
  "Learning Culture",
  "Integrity",
];

export default function EngagementScrollSection() {
  return (
    <section id="careers" className="eo-sec">
      <div className="eo-hd">
        <p className="eo-eb">Employee engagement initiatives</p>
        <h2>
          Grow <em>faster</em> than your peers.
        </h2>
        <p className="eo-in">
          A platform for young professionals to find their passion, purpose and
          talent, with real client work from day one.
        </p>
      </div>

      <div className="eo-mq eo-gt">
        <div className="eo-row">
          {[0, 1].map((copy) =>
            VALUES.map((v, i) => (
              <span key={`${copy}-${v}`} style={{ display: "inline-flex", alignItems: "center" }}>
                <span className={i % 2 ? "eo-f" : "eo-o"}>{v}</span>
                <span className="eo-star" aria-hidden="true">
                  ✳
                </span>
              </span>
            ))
          )}
        </div>
      </div>

      <div className="eo-collage-wrap eo-collage-full">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/Collage.png"
          alt="Kenspire employee engagement initiatives collage"
          className="eo-collage-img"
          loading="lazy"
        />
      </div>
    </section>
  );
}

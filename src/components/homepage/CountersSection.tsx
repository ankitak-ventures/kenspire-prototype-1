const COUNTERS = [
  {
    value: "30",
    accent: "yrs",
    label: "transforming entrepreneurs & leadership",
  },
  {
    value: "₹\u200920K",
    accent: "Cr",
    label: "of business under advice",
  },
  {
    value: "50",
    accent: "+",
    label: "organisations transformed",
  },
  {
    value: "07",
    accent: "",
    label: "industry domains of expertise",
  },
];

export default function CountersSection() {
  return (
    <section className="home-counters-section" aria-label="Key impact metrics">
      <div className="home-counters-container">
        <div className="home-counters-grid">
          {COUNTERS.map((item) => (
            <div key={item.label} className="home-counters-item">
              <div className="home-counters-value">
                <span>{item.value}</span>
                {item.accent && (
                  <span className="home-counters-accent">{item.accent}</span>
                )}
              </div>
              <div className="home-counters-label">{item.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

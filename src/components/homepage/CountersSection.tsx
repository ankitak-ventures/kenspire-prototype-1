const COUNTERS = [
  {
    value: "30",
    suffix: "yrs",
    label: "Transforming entrepreneurs & leadership",
  },
  {
    value: "₹20",
    suffix: "K Cr",
    label: "Of business under advice",
  },
  {
    value: "50+",
    suffix: "",
    label: "Organisations transformed",
  },
  {
    value: "07",
    suffix: "",
    label: "Industry domains of expertise",
  },
];

export default function CountersSection() {
  return (
    <section className="home-counters-section" aria-label="Key impact metrics">
      <div className="home-counters-container">
        <div className="home-counters-grid">
          {COUNTERS.map((item) => (
            <div key={item.label} className="home-counters-item">
              <div className="home-counters-circle">
                <div className="home-counters-orbit" aria-hidden="true">
                  <span className="home-counters-dot" />
                </div>
                <div className="home-counters-value">
                  <span>{item.value}</span>
                  {item.suffix && (
                    <span className="home-counters-suffix">{item.suffix}</span>
                  )}
                </div>
              </div>
              <p className="home-counters-label">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

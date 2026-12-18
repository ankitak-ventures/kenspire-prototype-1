export default function ResultsSection() {
  return (
    <section
      className="home-results-section"
      aria-labelledby="home-results-eyebrow"
    >
      <div className="home-results-wrap">
        <div id="home-results-eyebrow" className="home-results-eyebrow">
          The result that says it all
        </div>

        <div className="home-results-big home-results-zoom">
          <span className="home-results-ghost home-results-glow">₹1,200</span>
          <span className="home-results-cr">Cr</span>{" "}
          <span className="home-results-it">to</span>
          <br />
          <span className="home-results-l2">
            ₹4,000
            <span className="home-results-acc home-results-glow">Cr</span>
          </span>
        </div>

        <p className="home-results-lede">
          One family-run jewellery house. Rebuilt as a process-driven
          organisation. Same family, same values, a very different P&amp;L.
        </p>
      </div>
    </section>
  );
}

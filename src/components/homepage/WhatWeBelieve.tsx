const WORDS = [
  { text: "Most", highlight: false },
  { text: "businesses", highlight: false },
  { text: "don’t", highlight: false },
  { text: "have", highlight: false },
  { text: "a", highlight: false },
  { text: "growth", highlight: false },
  { text: "problem.", highlight: false },
  { text: "They", highlight: false },
  { text: "have", highlight: false },
  { text: "a", highlight: false },
  { text: "structure", highlight: true },
  { text: "problem.", highlight: false },
  { text: "For", highlight: false },
  { text: "30", highlight: false },
  { text: "years,", highlight: false },
  { text: "Kenspire", highlight: false },
  { text: "has", highlight: false },
  { text: "helped", highlight: false },
  { text: "founders", highlight: false },
  { text: "turn", highlight: false },
  { text: "instinct", highlight: false },
  { text: "into", highlight: false },
  { text: "systems,", highlight: true },
  { text: "families", highlight: false },
  { text: "into", highlight: false },
  { text: "institutions,", highlight: true },
  { text: "and", highlight: false },
  { text: "ambition", highlight: false },
  { text: "into", highlight: false },
  { text: "numbers", highlight: false },
  { text: "that", highlight: false },
  { text: "show", highlight: false },
  { text: "up", highlight: false },
  { text: "on", highlight: false },
  { text: "the", highlight: false },
  { text: "P&L.", highlight: true },
];

export default function WhatWeBelieve() {
  const total = WORDS.length;

  return (
    <section
      id="manifesto"
      className="home-believe-section"
      aria-labelledby="home-believe-eyebrow"
    >
      <div className="home-believe-sticky">
        <div className="home-believe-container">
          <div id="home-believe-eyebrow" className="home-believe-eyebrow">
            What we believe
          </div>
          <p className="home-believe-statement">
            {WORDS.map((word, index) => {
              const start = ((index / total) * 85).toFixed(1);
              const end = (Number(start) + 6).toFixed(1);
              return (
                <span
                  key={`${word.text}-${index}`}
                  className={`home-believe-word ${
                    word.highlight ? "home-believe-highlight" : ""
                  }`}
                  style={{
                    animationRange: `contain ${start}% contain ${end}%`,
                  }}
                >
                  {word.text}{" "}
                </span>
              );
            })}
          </p>
        </div>
      </div>
    </section>
  );
}

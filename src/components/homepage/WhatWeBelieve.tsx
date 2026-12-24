const TEXT =
  "You are working harder than ever, but the business still depends on you. Even if revenue moves, profit doesn’t, and you’re stuck at the same level. Kenspire has spent 30 years fixing exactly this. For founders and family businesses like yours, we turn instinct into *systems,* families into *institutions,* and ambition into numbers that show up beyond your *P&L* and *balance* *sheet.*";

const WORDS = TEXT.split(" ").map((token) => {
  const highlight = token.startsWith("*") && token.endsWith("*");
  return {
    text: token.replace(/\*/g, ""),
    highlight,
  };
});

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

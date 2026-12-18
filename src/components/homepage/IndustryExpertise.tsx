"use client";

import { CSSProperties, useEffect, useRef, useState } from "react";

const INDUSTRIES = [
  {
    code: "JWL",
    title: "Jewellery & precious gems",
    description: "From family-run houses to process-driven retail chains.",
  },
  {
    code: "AUT",
    title: "Auto components",
    description: "CAPEX, product-market strategy and roadmaps to 2030.",
  },
  {
    code: "APP",
    title: "Garment & apparel",
    description: "Margins, working capital and growth for makers and retailers.",
  },
  {
    code: "FMC",
    title: "FMCG & food",
    description: "Placement, distribution and brands that travel beyond home.",
  },
  {
    code: "DUR",
    title: "Consumer durables",
    description: "Breaking through growth plateaus with sharper channels.",
  },
  {
    code: "BLD",
    title: "Building products",
    description: "Cash discipline and structured growth in cyclical markets.",
  },
  {
    code: "SHP",
    title: "Shipping & logistics",
    description: "Five-year plans across freight, logistics and liner agency.",
  },
];

export default function IndustryExpertise() {
  const deckRef = useRef<HTMLDivElement>(null);
  const [activeCard, setActiveCard] = useState(1);

  useEffect(() => {
    let rafId = 0;

    const updateProgress = () => {
      rafId = 0;
      const deck = deckRef.current;
      if (!deck) return;
      const cards = Array.from(deck.children) as HTMLElement[];
      let current = 1;
      cards.forEach((card, index) => {
        const stickyTop = parseFloat(getComputedStyle(card).top) || 0;
        if (card.getBoundingClientRect().top <= stickyTop + 4) {
          current = index + 1;
        }
      });
      setActiveCard(current);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", updateProgress);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  const progressWidth = `${(activeCard / INDUSTRIES.length) * 100}%`;

  return (
    <section className="home-industries-in" id="industries">
      <div className="home-industries-intro">
        <p className="home-industries-lab">Industry expertise</p>
        <h2>
          Seven industries.
          <br />
          <em>Zero</em> templates.
        </h2>
        <p className="home-industries-sub">
          We know the margins, the cycles and the politics of each one. Keep
          scrolling →
        </p>
        <div className="home-industries-pg" aria-hidden="true">
          <b>0{activeCard}</b>
          <span>/ 0{INDUSTRIES.length}</span>
          <i>
            <u style={{ width: progressWidth }} />
          </i>
        </div>
      </div>

      <div className="home-industries-deck" ref={deckRef}>
        {INDUSTRIES.map((item, idx) => (
          <article
            key={item.code}
            className={`home-industries-card home-industries-c${idx % 4}`}
            style={{ "--i": idx } as CSSProperties}
          >
            <div className="home-industries-top">
              <span>0{idx + 1}</span>
              <span>{item.code}</span>
            </div>
            <div className="home-industries-ghost" aria-hidden="true">
              {item.code}
            </div>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

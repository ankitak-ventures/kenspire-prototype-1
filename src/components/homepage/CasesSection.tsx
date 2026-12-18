"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";

const CASES = [
  {
    ind: "Jewellery retail",
    title: "Family-run to process-driven",
    desc: "₹1,200 Cr to ₹4,000 Cr, on a new operating model.",
  },
  {
    ind: "Logistics & shipping",
    title: "Five-year plan, global freight operator",
    desc: "One roadmap across forwarding, logistics and liner agency.",
  },
  {
    ind: "HR technology",
    title: "360° growth plan",
    desc: "Vision, growth roadmap and process standardisation.",
  },
  {
    ind: "Auto components",
    title: "Roadmap to 2030",
    desc: "Long-term plan with CAPEX and product-market strategies.",
  },
  {
    ind: "AgriTech",
    title: "Testing an IoT-led full-stack model",
    desc: "Market research for an aquaculture start-up.",
  },
  {
    ind: "FMCG & retail",
    title: "Placement & distribution study",
    desc: "For a leading edible oil brand.",
  },
  {
    ind: "Industry ecosystem",
    title: "A state’s 2030 benchmark",
    desc: "Success factors for a benchmark industry ecosystem.",
  },
];

const pad = (i: number) => String(i + 1).padStart(2, "0");

export default function CasesSection() {
  const railRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(20);

  const updateProgress = useCallback(() => {
    const rail = railRef.current;
    if (!rail) return;
    const max = rail.scrollWidth - rail.clientWidth;
    const ratio = max > 0 ? rail.scrollLeft / max : 0;
    setProgress(20 + ratio * 80);
  }, []);

  useEffect(() => {
    updateProgress();
    window.addEventListener("resize", updateProgress);
    return () => window.removeEventListener("resize", updateProgress);
  }, [updateProgress]);

  const step = (dir: number) => {
    const rail = railRef.current;
    if (!rail || !rail.firstElementChild) return;
    const cardWidth = (rail.firstElementChild as HTMLElement).offsetWidth;
    rail.scrollBy({
      left: dir * (cardWidth + 12),
      behavior: "smooth",
    });
  };

  return (
    <section className="home-cases-section" id="cases">
      <div className="home-cases-wrap">
        <div className="home-cases-head">
          <div>
            <div className="home-cases-eyebrow">Case studies</div>
            <h2>
              Selected <span className="home-cases-it">work.</span>
            </h2>
          </div>
          <p>Client names stay confidential. Swipe or use the arrows.</p>
        </div>

        <div className="home-cases-railtop">
          <button
            type="button"
            className="home-cases-nav"
            aria-label="Previous"
            onClick={() => step(-1)}
          >
            ←
          </button>
          <div className="home-cases-prog" aria-hidden="true">
            <i style={{ width: `${progress}%` }} />
          </div>
          <button
            type="button"
            className="home-cases-nav"
            aria-label="Next"
            onClick={() => step(1)}
          >
            →
          </button>
        </div>

        <div
          ref={railRef}
          className="home-cases-rail"
          tabIndex={0}
          aria-label="Case studies"
          onScroll={updateProgress}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") {
              step(1);
              e.preventDefault();
            } else if (e.key === "ArrowLeft") {
              step(-1);
              e.preventDefault();
            }
          }}
        >
          {CASES.map((item, idx) => (
            <Link key={item.title} href="#contact" className="home-cases-rc">
              <div className="home-cases-rc-top">
                <span className="home-cases-rc-num">{pad(idx)}</span>
                <span className="home-cases-rc-ind">{item.ind}</span>
              </div>
              <div>
                <h3 className="home-cases-rc-ttl">{item.title}</h3>
                <p className="home-cases-rc-dsc">{item.desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

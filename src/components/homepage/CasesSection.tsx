"use client";

import "./CasesSection.css";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";

const CASES = [
  { no: "01", title: "Process Optimization" },
  { no: "02", title: "Good to Great - G2G Initiative" },
  { no: "03", title: "Inventory Optimization" },
  { no: "04", title: "Integrated Business Review" },
  { no: "05", title: "5-Year Strategic Business Plan" },
  { no: "06", title: "360-Degree Business Plan" },
  { no: "07", title: "Redefining Organisation Structure" },
  { no: "08", title: "Strategic Roadmap to 2030" },
  { no: "09", title: "New Market Entry Strategy" },
  { no: "10", title: "Unlocking Regional Capability – Roadmap to 2036" },
  { no: "11", title: "Retail Product Penetration" },
];

export default function CasesSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(25);

  const updateProgress = useCallback(() => {
    const s = trackRef.current;
    if (!s || !s.scrollWidth) return;
    const pct = Math.min(100, ((s.scrollLeft + s.clientWidth) / s.scrollWidth) * 100);
    setProgress(pct);
  }, []);

  useEffect(() => {
    updateProgress();
    window.addEventListener("resize", updateProgress);
    return () => window.removeEventListener("resize", updateProgress);
  }, [updateProgress]);

  const scrollStep = (dir: number) => {
    const s = trackRef.current;
    if (!s || !s.firstElementChild) return;
    const w = (s.firstElementChild as HTMLElement).offsetWidth;
    s.scrollBy({ left: dir * (w + 12), behavior: "smooth" });
  };

  return (
    <section id="cases" className="csf-section">
      <div className="csf-main">
        <header className="csf-header">
          <div>
            <small>CASE STUDIES</small>
            <h2>
              Selected <em>work.</em>
            </h2>
          </div>
          <p>Client names stay confidential. Swipe or use the arrows.</p>
        </header>

        <nav className="csf-nav" aria-label="Case studies navigation">
          <button
            type="button"
            aria-label="Previous"
            onClick={() => scrollStep(-1)}
          >
            ←
          </button>
          <div className="csf-line" aria-hidden="true">
            <i style={{ width: `${progress}%` }} />
          </div>
          <button
            type="button"
            aria-label="Next"
            onClick={() => scrollStep(1)}
          >
            →
          </button>
        </nav>

        <div
          ref={trackRef}
          className="csf-track"
          onScroll={updateProgress}
        >
          {CASES.map((item) => (
            <Link key={item.no} href="/case-studies" className="csf-card">
              <div className="csf-body">
                <div className="csf-top">
                  <span className="csf-num">{item.no}</span>
                </div>
                <h3>{item.title}</h3>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

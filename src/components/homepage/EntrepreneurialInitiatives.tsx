"use client";

import "./EntrepreneurialInitiatives.css";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";

const PHASES = [
  {
    months: "Months 1–3",
    title: "Validation",
    desc: "Test the idea, the market and your first go-to-market plan.",
    left: "12.5%",
    top: "240px",
  },
  {
    months: "Months 4–6",
    title: "Launch",
    desc: "Sharpen your USP, set up operations, win first customers.",
    left: "37.5%",
    top: "185px",
  },
  {
    months: "Months 7–9",
    title: "Growth",
    desc: "Scale operations, fix unit economics, build growth systems.",
    left: "62.5%",
    top: "120px",
  },
  {
    months: "Months 10–12",
    title: "Scaling",
    desc: "Get ready for next-stage funding, new markets and a leadership team.",
    left: "87.5%",
    top: "45px",
  },
];

export default function EntrepreneurialInitiatives() {
  const secRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);
  const [cycle, setCycle] = useState(0);

  useEffect(() => {
    const el = secRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) return;
    const id = window.setInterval(() => {
      setCycle((c) => c + 1);
    }, 5400);
    return () => window.clearInterval(id);
  }, [inView]);

  return (
    <section
      ref={secRef}
      id="initiatives"
      className={`ei-section ${inView ? "is-inview" : ""}`}
    >
      <div className="ei-top">
        <div className="ei-top-left">
          <small>Entrepreneurial initiatives</small>
          <h2>
            Discover the real potential  of
            <br />
            <em>your Business</em>
          </h2>
          <p>
            Kenspire&apos;s SME transformation initiative transforms ideas into
            success stories, ambiguity into clarity and bottlenecks into
            opportunities of growth.
          </p>
          <a
            className="ei-btn kenspire-cta-btn"
            href="https://wa.me/91XXXXXXXXXX?text=Hi%2C%20I%20would%20like%20to%20talk%20to%20your%20expert."
            target="_blank"
            rel="noopener noreferrer"
          >
            Talk to Our Expert →
          </a>
        </div>

        <div className="ei-notes" aria-label="Common founder challenges">
          <div className="ei-note ei-note-1">
            <span className="ei-note-pin" aria-hidden="true" />
            <p className="ei-note-q">
              Have an idea, but don&apos;t know how to implement it?
            </p>
            <p className="ei-note-q">
              Have a running business, but struggling to scale?
            </p>
            <p className="ei-note-a">Kenspire has got you covered.</p>
          </div>
        </div>
      </div>

      <div key={cycle} className="ei-gr">
        <span className="ei-ax">↑ Stage of growth</span>
        <div className="ei-ln">
          <svg
            viewBox="0 0 1200 300"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <polygon
              points="0,300 0,275 150,240 450,185 750,120 1050,45 1200,18 1200,300"
              fill="rgb(184, 216, 107)"
              opacity=".09"
            />
            <polyline
              points="0,275 150,240 450,185 750,120 1050,45 1200,18"
              fill="none"
              stroke="rgb(184, 216, 107)"
              strokeWidth="3"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
        </div>
        {PHASES.map((p) => (
          <span
            key={p.title}
            className="ei-pt"
            style={{ left: p.left, top: p.top }}
          >
            <b>{p.title}</b>
          </span>
        ))}
      </div>

      <div className="ei-cols">
        {PHASES.map((p) => (
          <div key={p.title} className="ei-col">

            <h3>{p.title}</h3>
            <p>{p.desc}</p>
          </div>
        ))}
      </div>

      <div className="ei-sme">
        <Link href="#contact">For growing SMEs →</Link>
        <span>Financial transformation &amp; value creation</span>
        <span>Leadership &amp; culture</span>
        <span>Organisation &amp; structured growth</span>
        <span>Governance</span>
      </div>
    </section>
  );
}

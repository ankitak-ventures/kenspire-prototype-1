"use client";

import "./TestimonialsSection.css";
import Link from "next/link";
import { CSSProperties, useEffect, useRef, useState } from "react";

type BookPage =
  | { kind: "cover" }
  | { kind: "intro" }
  | {
    kind: "quote";
    no: string;
    ind: string;
    q: string;
    img: string;
    who: string;
    role: string;
  }
  | { kind: "back" };

const PAGES: BookPage[] = [
  { kind: "cover" },
  { kind: "intro" },
  {
    kind: "quote",
    no: "01",
    ind: "Auto Components",
    q: "“Our old sales numbers eventually became our profit numbers over time”",
    img: "/images/testimonials/image1.jpg",
    who: "Mr. Rajesh Raman",
    role: "JMD - Besmak Components Private Limited",
  },
  {
    kind: "quote",
    no: "02",
    ind: "Jewellery Retail",
    q: "“Kenspire a safe space where we can openly discuss any of our pain points” & “Kenspire has transformed me personally”",
    img: "/images/testimonials/image2.jpg",
    who: "Mr. N.B. Arun",
    role: "Vice President - Thangamayil Jewellers Limited",
  },
  {
    kind: "quote",
    no: "03",
    ind: "Jewellery Retail",
    q: "“From where we started to 10X growth”",
    img: "/images/testimonials/image3.jpg",
    who: "Mr. R. Gokul",
    role: "Vice President - Thangamayil Jewellers Limited",
  },
  {
    kind: "quote",
    no: "04",
    ind: "Shipping & Logistics",
    q: "“5x growth in three years with a strong process-driven approach”",
    img: "/images/testimonials/image4.jpg",
    who: "Mr. Biju",
    role: "CEO - Navio Shipping Private Limited",
  },
  {
    kind: "quote",
    no: "05",
    ind: "Shipping & Logistics",
    q: "“Mr. Krishnan gave us a five-year goal. It was achieved in three years”",
    img: "/images/testimonials/image5.png",
    who: "Mr. Sudheer",
    role: "Group Chairman - Navio Shipping Private Limited",
  },
  {
    kind: "quote",
    no: "06",
    ind: "Shipping & Logistics",
    q: "“Over nearly seven years, our relationship has grown from professional advisory support into a trusted strategic partnership”",
    img: "/images/testimonials/image6.png",
    who: "Mr. Sunil Balan",
    role: "Director and Group CFO - Navio Shipping LLC",
  },
  { kind: "back" },
];

function renderPageContent(p: BookPage, index: number) {
  const isLeft = index % 2 === 1;
  const isCloth = p.kind === "cover" || p.kind === "back";

  return (
    <>
      {p.kind === "cover" && (
        <>
          <div aria-hidden="true" className="tb-cover-frame" />
          <div aria-hidden="true" className="tb-cover-ribbon" />
          <div className="tb-cover-inner">
            <div className="tb-cover-logo">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/kenspire-logo.png"
                alt="Kenspire, Inspired by Knowledge"
              />
            </div>
            <div>
              <div className="tb-cover-kicker">Vol. 01 · Client testimonials</div>
              <div className="tb-cover-title">
                Client
                <br />
                Stories
              </div>
              <div className="tb-cover-sub">told by the people in the room</div>
            </div>
            <div className="tb-cover-foot">
              <span>30 years · 50+ organisations</span>
              <span>Scroll ↓</span>
            </div>
          </div>
        </>
      )}

      {p.kind === "intro" && (
        <div className="tb-intro">
          <div className="tb-intro-rule">Foreword</div>
          <div className="tb-intro-title">
            Fifty-plus boardrooms. Seven industries. Thirty years.
          </div>
          <p className="tb-intro-p">
            These are the founders and leaders who sat across the table from us,
            in their own words. Turn the page.
          </p>
        </div>
      )}

      {p.kind === "quote" && (
        <div className="tb-quote">
          <div className="tb-quote-top">
            <span>Story No. {p.no}</span>
            <span>{p.ind}</span>
          </div>
          <div aria-hidden="true" className="tb-quote-mark">
            “
          </div>
          <blockquote>{p.q}</blockquote>
          <div className="tb-quote-who tb-quote-who-stacked">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={p.img} alt={p.who} className="tb-quote-photo" />
            <span className="tb-quote-name">{p.who}</span>
            <span className="tb-quote-role">{p.role}</span>
            <Link href="#contact" className="tb-quote-readmore">
              Read more →
            </Link>
          </div>
        </div>
      )}

      {p.kind === "back" && (
        <>
          <div aria-hidden="true" className="tb-cover-frame" />
          <div className="tb-back">
            <div className="tb-back-kicker">The end. For now.</div>
            <div className="tb-back-title">
              Your story could be the <span>next page.</span>
            </div>
            <Link href="#contact" className="tb-back-cta">
              Request a call back →
            </Link>
          </div>
        </>
      )}

      {!isCloth && (
        <div
          className="tb-folio"
          style={isLeft ? { left: "4.6cqi" } : { right: "4.6cqi" }}
        >
          {index}
        </div>
      )}
    </>
  );
}

export default function TestimonialsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const runRef = useRef<HTMLDivElement>(null);
  const stRef = useRef<HTMLDivElement>(null);
  const [u, setU] = useState(0);

  useEffect(() => {
    const syncHeader = () => {
      const hdr = document.querySelector("header");
      const sec = sectionRef.current;
      if (hdr && sec) {
        sec.style.setProperty("--header", `${hdr.offsetHeight}px`);
      }
    };

    const draw = () => {
      const sec = runRef.current;
      const st = stRef.current;
      if (!sec || !st) return;
      const hdr = document.querySelector("header");
      const headerH = hdr ? hdr.offsetHeight : 76;
      const span = sec.offsetHeight - st.offsetHeight;
      if (span <= 0) return;
      const x =
        Math.min(
          1,
          Math.max(0, -(sec.getBoundingClientRect().top - headerH) / span)
        ) * 4;
      const k = Math.min(3, Math.floor(x));
      let nextU = k + Math.min(1, Math.max(0, (x - k - 0.2) / 0.6));
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        nextU = Math.round(nextU);
      }
      nextU = Math.round(nextU * 200) / 200;
      setU(nextU);
    };

    const onResize = () => {
      syncHeader();
      draw();
    };

    window.addEventListener("scroll", draw, { passive: true });
    window.addEventListener("resize", onResize);
    syncHeader();
    draw();

    return () => {
      window.removeEventListener("scroll", draw);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  const b = Math.floor(u);
  const f = u - b;

  const pageStyle = (
    index: number,
    z: number,
    extra: CSSProperties = {}
  ): CSSProperties => {
    const p = PAGES[index];
    const isLeft = index % 2 === 1;
    const isCloth = p.kind === "cover" || p.kind === "back";
    return {
      zIndex: z,
      left: isLeft ? "0%" : "50%",
      borderRadius: isLeft ? "1cqi 0 0 1cqi" : "0 1cqi 1cqi 0",
      ...(isCloth ? {} : {}),
      ...extra,
    };
  };

  const turnStyle = (
    origin: "left" | "right",
    deg: number,
    show: boolean
  ): CSSProperties => ({
    transformOrigin: `${origin} center`,
    transform: `perspective(2400px) rotateY(${deg}deg)`,
    filter: `brightness(${1 - Math.abs(deg) / 300})`,
    visibility: show ? "visible" : "hidden",
  });

  const renderSheet = (index: number, z: number, extra: CSSProperties = {}) => {
    const p = PAGES[index];
    if (!p) return null;
    const isLeft = index % 2 === 1;
    const isCloth = p.kind === "cover" || p.kind === "back";
    const bgClass = isCloth
      ? "tb-page-cloth"
      : isLeft
        ? "tb-page-paper-left"
        : "tb-page-paper-right";

    return (
      <div
        key={`${index}-${z}`}
        className={`tb-page ${bgClass}`}
        style={pageStyle(index, z, extra)}
      >
        {renderPageContent(p, index)}
      </div>
    );
  };

  return (
    <section ref={sectionRef} id="voices" className="tb-section">
      <div className="tb-head">
        <div>
          <div className="tb-eyebrow">Customer testimonials</div>
          <h2>
            Read the <span>book.</span>
          </h2>
        </div>
        <p>
          Thirty years of client stories, bound in one volume. </p>
      </div>

      <div ref={runRef} className="tb-run">
        <div ref={stRef} className="tb-st">
          <div
            className="tb-book"
            style={{
              transform: `translateX(${-25 * Math.max(0, 1 - u)}%)`,
            }}
          >
            <div
              className="tb-board"
              style={{ left: u < 0.5 ? "50%" : "-0.8cqi" }}
            />
            {b > 0 && renderSheet(2 * b - 1, 1)}
            {f ? (
              <>
                {renderSheet(2 * b + 2, 1)}
                {renderSheet(
                  2 * b,
                  3,
                  turnStyle("left", -180 * Math.min(f, 0.5), f < 0.5)
                )}
                {renderSheet(
                  2 * b + 1,
                  3,
                  turnStyle("right", 180 * (1 - Math.max(f, 0.5)), f >= 0.5)
                )}
              </>
            ) : (
              renderSheet(2 * b, 1)
            )}
          </div>

          <div className="tb-dots">
            {[0, 1, 2, 3, 4].map((i) => (
              <button
                key={i}
                type="button"
                aria-label={`Spread ${i}`}
                className={i === Math.round(u) ? "on" : ""}
                onClick={() => {
                  const sec = runRef.current;
                  const st = stRef.current;
                  if (!sec || !st) return;
                  const hdr = document.querySelector("header");
                  const headerH = hdr ? hdr.offsetHeight : 76;
                  window.scrollTo({
                    top:
                      window.scrollY +
                      sec.getBoundingClientRect().top -
                      headerH +
                      ((sec.offsetHeight - st.offsetHeight) * i) / 4,
                    behavior: "smooth",
                  });
                }}
              />
            ))}
          </div>

          <div
            className={`tb-scroll-hint ${u > 0.12 ? "is-hidden" : ""}`}
            aria-hidden="true"
          >
            <span className="tb-scroll-text">Scroll down to open the book</span>
            <svg
              className="tb-scroll-arrow"
              viewBox="0 0 24 24"
              width="22"
              height="22"
              fill="none"
            >
              <path
                d="M12 4v14m0 0l-6-6m6 6l6-6"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}

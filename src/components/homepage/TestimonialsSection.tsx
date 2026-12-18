"use client";

import Link from "next/link";
import { useCallback, useState } from "react";

type PageItem =
  | { kind: "cover" }
  | { kind: "intro" }
  | {
    kind: "quote";
    no: string;
    ind: string;
    q: string;
    ini: string;
    who: string;
    role: string;
  }
  | { kind: "end" };

const PAGES: PageItem[] = [
  { kind: "cover" },
  { kind: "intro" },
  {
    kind: "quote",
    no: "01",
    ind: "Jewellery retail",
    q: "They sat with our store managers before they touched a spreadsheet. Today the business runs on process, not on my phone calls.",
    ini: "JR",
    who: "[Client name]",
    role: "Managing Director, Jewellery Retail",
  },
  {
    kind: "quote",
    no: "02",
    ind: "Auto components",
    q: "The 2030 plan finally connects our CAPEX to the products we should be making. The board gets it on one page.",
    ini: "AC",
    who: "[Client name]",
    role: "Founder, Auto Components",
  },
  {
    kind: "quote",
    no: "03",
    ind: "HR technology",
    q: "Kenspire stayed through implementation. That is the difference between a nice report and a different company.",
    ini: "HT",
    who: "[Client name]",
    role: "CEO, HR Technology",
  },
  {
    kind: "quote",
    no: "04",
    ind: "FMCG & food",
    q: "Process over heroics. Our managers make the calls now, and they make good ones.",
    ini: "FF",
    who: "[Client name]",
    role: "Director, FMCG",
  },
  {
    kind: "quote",
    no: "05",
    ind: "Logistics",
    q: "Three businesses, one five-year plan that everyone actually believes in.",
    ini: "LS",
    who: "[Client name]",
    role: "Group CEO, Shipping & Logistics",
  },
  {
    kind: "quote",
    no: "06",
    ind: "Consumer durables",
    q: "Our board reads one dashboard now, not seventeen spreadsheets.",
    ini: "CD",
    who: "[Client name]",
    role: "CFO, Consumer Durables",
  },
  { kind: "end" },
];

const TILTS = [0, -2.2, 2.6, -3.4];

export default function TestimonialsSection() {
  const [order, setOrder] = useState<number[]>(() =>
    PAGES.map((_, index) => index)
  );
  const [exiting, setExiting] = useState<{
    idx: number;
    dir: "next" | "prev";
  } | null>(null);

  const turnNext = useCallback(() => {
    if (exiting) return;
    const topIdx = order[0];
    setExiting({ idx: topIdx, dir: "next" });
    setTimeout(() => {
      setOrder((prev) => [...prev.slice(1), prev[0]]);
      setExiting(null);
    }, 420);
  }, [exiting, order]);

  const turnPrev = useCallback(() => {
    if (exiting) return;
    const lastIdx = order[order.length - 1];
    setExiting({ idx: lastIdx, dir: "prev" });
    setTimeout(() => {
      setOrder((prev) => [prev[prev.length - 1], ...prev.slice(0, -1)]);
      setExiting(null);
    }, 420);
  }, [exiting, order]);

  const activePos = order[0] + 1;

  return (
    <section className="home-testimonials-section" id="testimonials">
      <div className="home-testimonials-wrap">
        <div className="home-testimonials-head">
          <div>
            <div className="home-testimonials-eyebrow">
              Customer Testimonials
            </div>
            <h2>
              Customer <span className="home-testimonials-it">Testimonials.</span>
            </h2>
          </div>
          <p>
            Thirty years of client stories, stacked on the table. Click the
            deck or use the controls to turn the page.
          </p>
        </div>

        <div className="home-testimonials-deckw">
          <div
            className="home-testimonials-deck"
            role="button"
            tabIndex={0}
            aria-label="Turn to the next testimonial page"
            onClick={turnNext}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                turnNext();
              } else if (e.key === "ArrowRight") {
                e.preventDefault();
                turnNext();
              } else if (e.key === "ArrowLeft") {
                e.preventDefault();
                turnPrev();
              }
            }}
          >
            {order.map((pageIdx, pos) => {
              const page = PAGES[pageIdx];
              const isCloth = page.kind === "cover" || page.kind === "end";
              const isOutNext =
                exiting?.idx === pageIdx && exiting.dir === "next";
              const isOutPrev =
                exiting?.idx === pageIdx && exiting.dir === "prev";

              const style =
                pos < 4
                  ? {
                    zIndex: 100 - pos,
                    opacity: 1,
                    transform: `translateY(${pos * 10}px) rotate(${TILTS[pos]
                      }deg) scale(${1 - pos * 0.025})`,
                  }
                  : {
                    zIndex: 100 - pos,
                    opacity: 0,
                    transform: "translateY(40px) scale(0.9)",
                  };

              return (
                <div
                  key={pageIdx}
                  className={`home-testimonials-sh ${isCloth
                    ? "home-testimonials-cloth"
                    : "home-testimonials-paper"
                    } ${isOutNext ? "home-testimonials-out" : ""} ${isOutPrev ? "home-testimonials-outl" : ""
                    }`}
                  style={style}
                >
                  {page.kind === "cover" && (
                    <div className="home-testimonials-pgc home-testimonials-pgc-between">
                      <div className="home-testimonials-frame" />
                      <div className="home-testimonials-ribbon" />
                      <span className="home-testimonials-wm">KENSPIRE</span>
                      <div>
                        <div className="home-testimonials-lab">
                          Vol. 01 · Client testimonials
                        </div>
                        <div className="home-testimonials-cvt">
                          Client
                          <br />
                          Stories
                        </div>
                        <div className="home-testimonials-cvs">
                          told by the people in the room
                        </div>
                      </div>
                      <div className="home-testimonials-cvf">
                        <span>30 years · 50+ organisations</span>
                        <span className="home-testimonials-open">Open →</span>
                      </div>
                    </div>
                  )}

                  {page.kind === "intro" && (
                    <div className="home-testimonials-pgc">
                      <div className="home-testimonials-lab home-testimonials-rule">
                        Foreword
                      </div>
                      <div className="home-testimonials-fw">
                        Fifty-plus boardrooms. Seven industries. Thirty years.
                      </div>
                      <p className="home-testimonials-fwp">
                        These are the founders and leaders who sat across the
                        table from us, in their own words. Turn the page.
                      </p>
                      <div className="home-testimonials-ph">
                        Placeholder quotes · replace with real client words
                      </div>
                    </div>
                  )}

                  {page.kind === "quote" && (
                    <div className="home-testimonials-pgc">
                      <div className="home-testimonials-lab home-testimonials-rule">
                        <span>Story No. {page.no}</span>
                        <span>{page.ind}</span>
                      </div>
                      <div className="home-testimonials-qm" aria-hidden="true">
                        “
                      </div>
                      <blockquote className="home-testimonials-qq">
                        {page.q}
                      </blockquote>
                      <div className="home-testimonials-who">
                        <span className="home-testimonials-av">{page.ini}</span>
                        <span>
                          <b>{page.who}</b>
                          <span>{page.role}</span>
                        </span>
                      </div>
                    </div>
                  )}

                  {page.kind === "end" && (
                    <div className="home-testimonials-pgc home-testimonials-pgc-center">
                      <div className="home-testimonials-frame" />
                      <div className="home-testimonials-lab">
                        The end. For now.
                      </div>
                      <div className="home-testimonials-endt">
                        Your story could be the <em>next page.</em>
                      </div>
                      <Link
                        href="#contact"
                        className="home-testimonials-endb"
                        onClick={(e) => e.stopPropagation()}
                      >
                        Request a call back →
                      </Link>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="home-testimonials-controls">
          <button
            type="button"
            className="home-testimonials-nav"
            aria-label="Previous testimonial"
            onClick={turnPrev}
          >
            ←
          </button>
          <span className="home-testimonials-count">
            {String(activePos).padStart(2, "0")} /{" "}
            {String(PAGES.length).padStart(2, "0")}
          </span>
          <button
            type="button"
            className="home-testimonials-nav"
            aria-label="Next testimonial"
            onClick={turnNext}
          >
            →
          </button>
        </div>
      </div>
    </section>
  );
}

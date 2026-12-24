"use client";

import { useState } from "react";

interface ServiceItem {
  g: 0 | 1;
  no: string;
  n: string;
  t: string;
  k: string;
  d: string;
  nt?: string;
  q: string;
  o: string;
  st: [string, string][];
  m: [string, string[]][];
  c: [string, string, string, string | 0, string | 0, string[]];
}

const SERVICES: ServiceItem[] = [
  {
    g: 0,
    no: "01",
    n: "Business Strategy\nGap Analysis",
    t: "Business Strategy Gap Analysis & Way Forward",
    k: "Find the real gaps. Then the way forward.",
    d: "Business strategy gap analysis measures the distance between where your business is today and where it could be. We assess your current performance, trace how value is created across your value chain and address the evolving needs of your end customer. This shows exactly where the gaps are and what’s causing them, so every decision is built on root causes, not symptoms.",
    q: "Why has growth stalled, and what is really causing it?",
    o: "A prioritised way-forward roadmap",
    st: [
      [
        "Current state assessment",
        "SWOT analysis and internal stakeholder interviews across levels.",
      ],
      [
        "Value chain analysis",
        "How value is created, and lost, across every function.",
      ],
      [
        "Industry Benchmarking",
        "The industry benchmark study against industry best practices.",
      ],
      [
        "Gap & root-cause analysis",
        "What is really blocking growth, traced to its source.",
      ],
      [
        "Way Forward Roadmap",
        "A prioritized plan aligned with value to close the gaps."
      ],
    ],
    m: [
      [
        "An honest picture of today",
        [
          "SWOT and stakeholder findings",
          "Value chain map",
          "Benchmark scorecard",
        ],
      ],
      [
        "A roadmap to close the gaps",
        [
          "Root causes, ranked",
          "Prioritised initiatives",
          "Way-forward roadmap",
        ],
      ],
    ],
    c: [
      "IT / ITeS · Dubai, UAE",
      "Strategic business plan for an HR software provider",
      "A well-established HR management software provider in Dubai with a 25-year history and 3,000+ customers across the GCC, looking for a growth plan, a clear vision, mission and core values, and standardised processes.",
      0,
      0,
      [
        "Vision, mission and core values that capture the business goals",
        "Market strategies for each category, with aligned financial projections",

      ],
    ],
  },
  {
    g: 0,
    no: "02",
    n: "Strategic\nBusiness Plan",
    t: "Long-Term Strategic Business Plan",
    k: "Redefine the growth path for the next five years.",
    d: "We redefine your future growth path: disrupting and redesigning the business model where needed, building a competitive edge for future relevance, and turning it into function-wise strategies and a roadmap with the numbers attached.",
    q: "Where should we be in five years, and how do we get there?",
    o: "Business model and a 3/5-year roadmap",
    st: [
      [
        "SWOT & life-cycle mapping",
        "Where the business stands, and where it is in its life cycle.",
      ],
      [
        "Mission and Values",
        "Establishing clear vision, mission and values."],
      [
        "Business model design",
        "Redesigning how the business creates and captures value.",
      ],
      [
        "Function-wise strategies",
        "Sales, operations, people, finance and technology plans.",
      ],
      ["3/5-year roadmap", "Milestones, owners and the path to the goal."],
    ],
    m: [
      [
        "Strategic Business Planning:",
        ["Long-term business plan, aligned with finance."],
      ],
      [
        "Annual Business Planning:",
        ["Breaking down SBP into year-on-year targets."],
      ],
      [
        "Budgetary Control and Cost Optimization:",
        ["Budget aligned with ABP (Annual Business Plan)."],
      ],
    ],
    c: [
      "Auto components",
      "Long-term strategic business plan to 2030",
      "An established Tier 2 auto component manufacturer to the two-wheeler and four-wheeler industry seeking a structured approach to long-term growth.",
      0,
      0,
      [
        "Product-market strategies at division level across key categories",
        "Year-on-year capex and opex plans signed off with clear accountability",
        "Reduced risk and teams aligned to one organisational goal",
      ],
    ],
  },
  {
    g: 0,
    no: "03",
    n: "Market Entry\nStrategy",
    t: "Market Entry Strategy",
    k: "Enter new markets by decision, not by instinct.",
    d: "Our strategies are grounded in evidence, not assumptions. We combine insights on your market, your organization, and competitors with a rigorous check on financial viability, then guide and track implementation until the results arrive.",
    q: "Should we enter this market, and how?",
    o: "GTM framework and a phased entry plan",
    st: [
      ["Industry study", "Primary and secondary research on the market."],
      [
        "Competitive landscape",
        "Who you are up against, and where they are weak.",
      ],
      ["Customer segmentation", "The customers worth winning first."],
      ["Market positioning", "Where your brand should stand."],
      ["GTM framework", "Channels, pricing and route to market."],
      ["Phased entry plan", "Entry in stages, with checkpoints."],
    ],
    m: [
      [
        "A market you understand",
        ["Research findings", "Competitor map", "Financial feasibility"],
      ],
      [
        "A launch you can execute",
        [
          "Positioning and GTM framework",
          "Phased entry plan",
          "Implementation support and monitoring",
        ],
      ],
    ],
    c: [
      "AgriTech · Andhra Pradesh",
      "Market research: aquaculture in select districts",
      "A start-up offering full-stack services to aquaculture farmers through affordable IoT solutions, crop finance, input procurement and harvest facilitation, testing its business hypothesis.",
      0,
      0,
      [
        "A clear view of stakeholder dynamics and openness to technology",
        "Gaps and needed reforms across the value chain highlighted",
        "Short-to-medium-term strategy informed by mature foreign markets",
      ],
    ],
  },
  {
    g: 0,
    no: "04",
    n: "Market\nResearch",
    t: "Effective Marketing Strategy",
    k: "Marketing that starts with your DNA and ends in ROI.",
    d: "We start by understanding the dynamics and DNA of your organisation, then study how customers perceive you and how competitors are positioned, before building a brand position and a marketing plan judged on return, not reach.",
    q: "Why aren’t more customers choosing us?",
    o: "Brand positioning and an ROI-focused plan",
    st: [
      [
        "Organisation DNA",
        "Understand the dynamics and DNA of the organisation.",
      ],
      [
        "Customer insight & perception",
        "What customers really think, and why.",
      ],
      [
        "Competitor positioning map",
        "Where every brand in your space stands.",
      ],
      ["Brand positioning", "The space only you can own."],
      ["ROI-focused marketing plan", "Spend tied to measurable return."],
    ],
    m: [
      [
        "Customer and competitor clarity",
        [
          "Customer insight & perception study",
          "Competitor brand positioning map",
        ],
      ],
      [
        "A plan with returns attached",
        ["Brand positioning", "ROI-focused marketing plan"],
      ],
    ],
    c: [
      "FMCG retail · Chennai",
      "Edible oil product placement study",
      "An edible oil manufacturer from southern Tamil Nadu with eight decades of history and a flagship brand known for quality and strong recall.",
      0,
      0,
      [
        "Focused interventions by area and locality",
        "Placement gaps identified for deeper penetration",
        "Clear steps to improve availability through the distribution network",
      ],
    ],
  },
  {
    g: 1,
    no: "05",
    n: "Organization\nTransformation",
    t: "Organization Transformation",
    k: "Discipline, accountability and systems that deliver growth.",
    d: "Management transformation builds the internal capability to execute the organisation’s vision. We install discipline, accountability and systems, creating an organisation that delivers growth, and stay through implementation until it runs on its own.",
    q: "How do we stop everything depending on a few people?",
    o: "A management system that runs without the founder",
    st: [
      [
        "Study",
        "As-is study and gap analysis · SWOT analysis · Market research and analysis",
      ],
      [
        "Creation",
        "Vision, Mission, Values (VMV) · Organisation structure · Policies and processes · Actionable business plan and finance model",
      ],
      [
        "Implementation",
        "Integrated goal sheet management · MIS framework · Management Review Meetings (MRM) ",
      ],
    ],
    m: [
      [
        "Business Management Framework",
        [
          "Redesigning the organisation structure",
          "SOPs and policies in place",
          "Integrated goal sheet management",
          "Structured review cadence: daily, weekly, monthly",
        ],
      ],
      [
        "Risk Management & Succession Planning",
        [
          "Enterprise Risk Management (ERM) framework",
          "Family business governance: clear roles and responsibilities for each member",
          "Second line and succession planning for critical roles",
        ],
      ],
    ],
    c: [
      "Jewellery retail",
      "From family business to process-driven company",
      "A family-managed, second-generation jewellery retailer with a very large business and multiple branches across the state, needing to become a process-oriented company.",
      "₹600 Cr → ₹8500 Cr",
      "From 2015 to March 2024",
      [
        "A clear day-to-day process for enabling and monitoring sales",
        "Higher growth on the same infrastructure",
        "The next generation mentored into the mission and vision",
      ],
    ],
  },
  {
    g: 1,
    no: "06",
    n: "Growth\nConsulting",
    t: "Manufacturing & Retail Excellence",
    k: "Leaner factories. Sharper stores.",
    d: "We have built and implemented manufacturing efficiency projects across industries and turned around consumer retail brands, delivering consistent growth in both the top line and the bottom line.",
    q: "Where are we losing money on the shop floor and the store floor?",
    o: "Leaner costs and inventory, stronger teams",
    st: [
      [
        "Manufacturing Excellence",
        "TPM, Manufacturing Systems & Effectiveness (MSE), and supply chain optimisation.",
      ],
      [
        "Retail Excellence",
        "Business strategy, marketing & sales, and store-level inventory control.",
      ],
      [
        "Costing & People",
        "SKU-level costing visibility, skill mapping, training, and performance management.",
      ],
    ],
    m: [
      [
        "Manufacturing Excellence",
        [
          "TPM: Total Productivity Management",
          "Manufacturing Systems & Effectiveness (MSE)",
          "Supply chain and inventory optimisation",
          "Budgetary control and cost optimisation",
        ],
      ],
      [
        "Retail Excellence",
        [
          "Business strategy",
          "Marketing and sales",
          "Supply chain and inventory optimisation",
          "Budgetary control and cost optimisation",
        ],
      ],
      [
        "Costing Solutions",
        ["Designing costing systems", "Product and SKU-level visibility"],
      ],
      [
        "People Transformation",
        ["Skill mapping", "Training", "Performance management"],
      ],
    ],
    c: [
      "Industry ecosystem · Tamil Nadu",
      "Tamil Nadu as a benchmark industry ecosystem by 2030",
      "The CEO Forum of CII-Tamil Nadu set out to define the success factors for making Tamil Nadu a benchmark industry ecosystem. Kenspire co-conceptualised and executed the study.",
      0,
      0,
      [
        "Recommendations for targeted intervention, compiled and published",
        "Report released at the TN CEO Summit on 21 January 2022",
      ],
    ],
  },
  {
    g: 1,
    no: "07",
    n: "Financial\nTransformation",
    t: "Financial Transformation",
    k: "A strong financial foundation for growth.",
    d: "We build financial foundations that are compliant, well governed, and made to last. Our long term financial planning helps you scale with revenue and profit that rise steadily together.",

    q: "Is our financial foundation strong enough for the growth we want?",
    o: "Financial roadmap, controls and models",
    st: [
      [
        "Corporate Strategy",
        "Strategic financial roadmap, risk mitigation, and tax-efficient structures.",
      ],
      [
        "Corporate Finance",
        "Cash flow management, working capital appraisal, and lender management.",
      ],
      [
        "Financial Control & Compliance",
        "Internal controls, SKU-wise costing, and supplier contract validation.",
      ],
      [
        "Strategic Financial Planning",
        "P&L, balance sheet & cash flow modelling, and Annual Business Planning.",
      ],
    ],
    m: [
      [
        "Corporate Strategy",
        [
          "A strategic financial roadmap aligned with business goals",

          "Tax-efficient strategies and structures",
        ],
      ],
      [
        "Financial Control & Compliance",
        [
          "Robust internal financial controls and safeguarding of assets",

        ],
      ],
      [
        "Strategic Financial Planning",
        [
          "Financial modelling: P&L, balance sheet and cash flow projections",

        ],
      ],
    ],
    c: [
      "Shipping & logistics",
      "5-year strategic business plan for a global freight operator",
      "A fast-growing NVOCC box operator with international freight forwarding and a network spanning the Middle East, Asia, the Americas, Europe, the CIS and Africa.",
      0,
      0,
      [
        "Validated, unbiased insight into strengths and core competencies",
        "Clarity on diversification and vertical integration plans",
        "Long-term goals at company level and at a granular level",
      ],
    ],
  },
];

export default function ServicesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [openAcc, setOpenAcc] = useState<{
    ap: boolean;
    mod: boolean;
    cs: boolean;
  }>({ ap: true, mod: false, cs: false });

  const service = SERVICES[activeIndex];
  const category =
    service.g === 0 ? "Strategy Transformation" : "Organisation Transformation";
  const stamp = service.g === 0 ? "STRATEGY" : "ORGANISATION";

  const toggleAcc = (key: "ap" | "mod" | "cs") => {
    setOpenAcc((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <section id="services" className="kx-section">
      <div className="kx-header">
        <div className="kx-header-left">
          <div className="kx-eyebrow">
            Service Offering: What You Face, How We Fix
          </div>
          <h2>
            Two lenses, <em>eight </em> files. Achieve structured and sustainable growth.  </h2>
        </div>
        <div className="kx-header-right">

          <div aria-hidden="true" className="kx-pull">
            <em>pull a tab to open a file ↓</em>
          </div>
        </div>
      </div>

      <div className="kx-tabs-row">
        <div className="kx-group">
          <div className="kx-group-label">
            Strategy Transformation : <span> From Stuck to Sorted</span>
          </div>
          <p>
            Stop guessing and start scaling. We uncover the exact constraints slowing your momentum and engineer targeted strategies built to accelerate revenue and market share.
          </p>
          <div className="kx-tabs" role="tablist" aria-label="Strategy files">
            {SERVICES.filter((s) => s.g === 0).map((s) => {
              const idx = Number(s.no) - 1;
              return (
                <button
                  key={s.no}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeIndex}
                  onClick={(e) => {
                    setActiveIndex(idx);
                    setOpenAcc({ ap: true, mod: false, cs: false });
                    e.currentTarget.scrollIntoView({
                      behavior: "smooth",
                      inline: "center",
                      block: "nearest",
                    });
                  }}
                  className="kx-tab"
                >

                  <span className="kx-tab-title">{s.n}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="kx-group">
          <div className="kx-group-label">
            Management Transformation : <span>From Chaos to Clarity</span>
          </div>
          <p>
            Better processes empower people. We transform how organizations work, driving total clarity, frictionless efficiency, and higher productivity at every level.
          </p>
          <div
            className="kx-tabs"
            role="tablist"
            aria-label="Organisation files"
          >
            {SERVICES.filter((s) => s.g === 1).map((s) => {
              const idx = Number(s.no) - 1;
              return (
                <button
                  key={s.no}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeIndex}
                  onClick={(e) => {
                    setActiveIndex(idx);
                    setOpenAcc({ ap: true, mod: false, cs: false });
                    e.currentTarget.scrollIntoView({
                      behavior: "smooth",
                      inline: "center",
                      block: "nearest",
                    });
                  }}
                  className="kx-tab"
                >

                  <span className="kx-tab-title">{s.n}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div
        key={activeIndex}
        role="tabpanel"
        aria-label={service.t}
        className="kx-folder"
      >
        <div className="kx-folder-inner">
          <div className="kx-doc-wrap">
            <div className="kx-doc">
              <div className="kx-doc-meta">
                <span>Kenspire Advisors · File {service.no} / 07</span>
                <span>{category}</span>
              </div>
              <h3>{service.t}</h3>
              <p className="kx-tagline">{service.k}</p>
              <p className="kx-desc">{service.d}</p>
              {service.nt && (
                <p className="kx-note">
                  <b>NB.</b>
                  {service.nt}
                </p>
              )}

              <div className="kx-accordions">
                {/* A. Our Approach */}
                <div className="kx-acc-item">
                  <button
                    type="button"
                    aria-expanded={openAcc.ap}
                    onClick={() => toggleAcc("ap")}
                    className="kx-acc-btn"
                  >
                    <span className="kx-acc-left">
                      <span className="kx-acc-key">A.</span>
                      <span className="kx-acc-title">
                        {service.g === 1
                          ? "How an engagement runs"
                          : "Our Approach"}
                      </span>
                    </span>
                    <span
                      aria-hidden="true"
                      className={`kx-acc-sign ${openAcc.ap ? "is-open" : ""}`}
                    >
                      +
                    </span>
                  </button>
                  {openAcc.ap && (
                    <div className="kx-acc-body">
                      <ol className="kx-steps">
                        {service.st.map((step, idx) => (
                          <li key={step[0]}>
                            <span className="kx-step-num">
                              {String(idx + 1).padStart(2, "0")}
                            </span>
                            <div>
                              <span className="kx-step-h">{step[0]}</span>
                              <span className="kx-step-d">{step[1]}</span>
                            </div>
                          </li>
                        ))}
                      </ol>
                    </div>
                  )}
                </div>

                {/* B. What You Walk Away With */}
                <div className="kx-acc-item">
                  <button
                    type="button"
                    aria-expanded={openAcc.mod}
                    onClick={() => toggleAcc("mod")}
                    className="kx-acc-btn"
                  >
                    <span className="kx-acc-left">
                      <span className="kx-acc-key">B.</span>
                      <span className="kx-acc-title">
                        {service.g === 1
                          ? "The building blocks"
                          : service.no === "02"
                            ? "The Instruments We Put in Place"
                            : "What You Walk Away With"}
                      </span>
                    </span>
                    <span
                      aria-hidden="true"
                      className={`kx-acc-sign ${openAcc.mod ? "is-open" : ""}`}
                    >
                      +
                    </span>
                  </button>
                  {openAcc.mod && (
                    <div className="kx-acc-body">
                      <div className="kx-mods">
                        {service.m.map((mod, idx) => (
                          <div key={mod[0]}>
                            <div className="kx-mod-head">
                              <span className="kx-mod-num">
                                {service.no === "02"
                                  ? `${["A", "B", "C"][idx] ?? idx + 1}.`
                                  : `B.${idx + 1}`}
                              </span>
                              <span className="kx-mod-title">{mod[0]}</span>
                            </div>
                            {mod[1].map((pt) => (
                              <div key={pt} className="kx-mod-pt">
                                <span className="kx-mod-dash">—</span>
                                <span>{pt}</span>
                              </div>
                            ))}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* C. Evidence on File */}
                <div className="kx-acc-item">
                  <button
                    type="button"
                    aria-expanded={openAcc.cs}
                    onClick={() => toggleAcc("cs")}
                    className="kx-acc-btn"
                  >
                    <span className="kx-acc-left">
                      <span className="kx-acc-key">C.</span>
                      <span className="kx-acc-title">
                        {service.g === 1
                          ? "Evidence on file"
                          : "Evidence on File"}
                      </span>
                    </span>
                    <span
                      aria-hidden="true"
                      className={`kx-acc-sign ${openAcc.cs ? "is-open" : ""}`}
                    >
                      +
                    </span>
                  </button>
                  {openAcc.cs && (
                    <div className="kx-acc-body">
                      <div className="kx-case-top">
                        <div className="kx-case-main">
                          <div className="kx-case-tag">{service.c[0]}</div>
                          <div className="kx-case-title">{service.c[1]}</div>
                          <p className="kx-case-brief">{service.c[2]}</p>
                        </div>
                        {service.c[3] ? (
                          <div className="kx-case-stat">
                            <div className="kx-case-stat-kicker">
                              Result on file
                            </div>
                            <div className="kx-case-stat-val">
                              {service.c[3]}
                            </div>
                            <div className="kx-case-stat-sub">
                              {service.c[4]}
                            </div>
                          </div>
                        ) : null}
                      </div>
                      <div className="kx-case-outcomes">
                        <div className="kx-case-outcomes-h">
                          What the client got
                        </div>
                        {service.c[5].map((pt) => (
                          <div key={pt} className="kx-case-outcome-item">
                            {pt}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          <aside className="kx-side" aria-label="File summary">
            <div className="kx-note-card kx-note-dark">
              <div className="kx-note-kicker">THE QUESTION ON THE TABLE</div>
              <blockquote className="kx-note-quote">“{service.q}”</blockquote>
              <div className="kx-note-output">
                <b>OUTPUT →</b> {service.o}
              </div>
            </div>

            <div className="kx-note-caption">
              ↖ every engagement starts with a question like this
            </div>


          </aside>
        </div>
      </div>
    </section>
  );
}

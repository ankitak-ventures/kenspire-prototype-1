"use client";

import { KeyboardEvent, useState } from "react";

interface ServiceItem {
  g: 0 | 1;
  n: string;
  t: string;
  k: string;
  d: string;
  nt?: string;
  q: string;
  o: string;
  sl?: string;
  st?: [string, string][];
  ml: string;
  m: [string, string[]][];
  c?: [string, string, string, string | 0, string | 0, string[]];
}

const GROUPS = [
  { title: "Strategy transformation", subtitle: "Decide where to go" },
  { title: "Organisation transformation", subtitle: "Then actually get there" },
];

const SERVICES: ServiceItem[] = [
  {
    g: 0,
    n: "Gap analysis",
    t: "Business Strategy Gap Analysis & Way Forward",
    k: "Find the real gaps. Then the way forward.",
    d: "Strategy transformation starts with understanding the real value potential of the business. We assess where you stand today, how value is created across your chain, and how you compare with the best in your industry, so the way forward is built on root causes, not symptoms.",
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
        "Benchmarking",
        "A competitor benchmark study against industry best practices.",
      ],
      [
        "Gap & root-cause analysis",
        "What is really blocking growth, traced to its source.",
      ],
      ["Way-forward roadmap", "A prioritised plan to close the gaps."],
    ],
    ml: "What you walk away with",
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
        "Integrated SOPs for all functions; reduced risk and aligned teams",
      ],
    ],
  },
  {
    g: 0,
    n: "Strategic plan",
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
      ["Visioning & goal setting", "Long-term goals the leadership team owns."],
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
    ml: "Planning instruments we put in place",
    m: [
      [
        "Strategic Finance Planning (SFP)",
        ["Long-term financial plan aligned with strategy"],
      ],
      ["Annual Business Planning (ABP)", ["Year-by-year targets and budgets"]],
      [
        "Budgetary Control & Cost Optimisation",
        ["Budgets that are tracked, not filed"],
      ],
      [
        "Designing Costing Solutions",
        ["Know what every product really costs"],
      ],
    ],
    c: [
      "Auto components",
      "Long-term strategic business plan to 2030",
      "An established tier II supplier of electrical and electronic components to the 2-wheeler and 4-wheeler industry, seeking a structured approach to long-term growth.",
      0,
      0,
      [
        "Product-market strategies at division level across key categories",
        "Year-on-year CAPEX plans signed off with clear accountability",
        "Reduced risk and teams aligned to one organisational goal",
      ],
    ],
  },
  {
    g: 0,
    n: "Market entry",
    t: "Market Entry Strategy",
    k: "Enter new markets by decision, not by gamble.",
    d: "We blend detailed market research (primary and secondary), organisational SWOT and life-cycle analysis, competitor landscape mapping and financial feasibility into a business strategy, then support and monitor its implementation.",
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
    ml: "What you walk away with",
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
    n: "Marketing",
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
    ml: "What you walk away with",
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
    n: "Management",
    t: "Management Transformation",
    k: "Discipline, accountability and systems that deliver growth.",
    d: "Management transformation builds the internal capability to execute the organisation’s vision. We install discipline, accountability and systems, creating an organisation that delivers growth, and stay through implementation until it runs on its own.",
    q: "How do we stop everything depending on a few people?",
    o: "A management system that runs without the founder",
    sl: "How an engagement runs",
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
        "Integrated goal sheet management · MIS framework · Management Review Meetings (MRM) and Process Performance Management Tool (PPMT)",
      ],
    ],
    ml: "The building blocks",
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
      "₹1,200 Cr → ₹4,000 Cr",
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
    n: "Manufacturing & retail",
    t: "Manufacturing & Retail Excellence",
    k: "Leaner factories. Sharper stores.",
    d: "We have built and implemented manufacturing efficiency projects across industries and turned around consumer retail brands, delivering consistent growth in both the top line and the bottom line.",
    q: "Where are we losing money on the shop floor and the store floor?",
    o: "Leaner costs and inventory, stronger teams",
    ml: "Toolkits we implement",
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
    n: "IT · AIR°",
    t: "IT Transformation · AIR°",
    k: "Agile. Innovative. Resilient.",
    d: "We enable technology adoption and transform the way business is managed and conducted, in line with your strategic vision, across software, infrastructure and security. Integrating IT strategy with business strategy models the whole ecosystem to support your growth roadmap.",
    nt: "Kenspire has a long track record of advising and transforming organisations across industries through the right technology adoption and digitalisation initiatives.",
    q: "Is our technology helping us grow, or holding us back?",
    o: "IT aligned with strategy through AIR°",
    ml: "The four pillars of AIR°",
    m: [
      [
        "IT Strategy",
        [
          "Setting the IT vision and mission",
          "Applications and platform strategy",
          "Organisation planning: an outcome-oriented structure",
          "Change management",
        ],
      ],
      [
        "Operational Excellence",
        [
          "Automation: process, office, analytics and data visibility",
          "IT application and infra: applications, platforms, LAN, WAN, wireless, servers, storage",
          "Procurement and partnering: cloud (IaaS, SaaS, PaaS, DaaS), outsourcing, product selection, contracts and AMC management",
        ],
      ],
      [
        "IT & Cyber Security",
        [
          "Security audit and gap assessment",
          "Vulnerability assessment",
          "Orchestration and automation Security Operations Center (SOC)",
          "Policy management",
        ],
      ],
      [
        "Digital Transformation",
        [
          "Digital shop floor",
          "Connected machines and people",
          "Customer intelligence",
          "Secured processes and machines",
        ],
      ],
    ],
  },
  {
    g: 1,
    n: "Finance",
    t: "Financial Transformation",
    k: "A strong financial foundation for growth.",
    d: "We build a strong foundation for financial management through a planned, disciplined approach guided by corporate governance principles and statutory compliance, designing and implementing long-term financial planning that helps organisations scale with consistent top-line and bottom-line growth.",
    nt: "Led by professionals with 25+ years of finance leadership across manufacturing, infrastructure, start-ups and IT, including 6+ years across the Middle East and North Africa.",
    q: "Is our financial foundation strong enough for the growth we want?",
    o: "Financial roadmap, controls and models",
    ml: "The building blocks",
    m: [
      [
        "Corporate Strategy",
        [
          "A strategic financial roadmap aligned with business goals",
          "Risk assessment and mitigation",
          "Maximising shareholder value",
          "Tax-efficient strategies and structures",
        ],
      ],
      [
        "Corporate Finance",
        [
          "Efficient cash flow management",
          "Appraisal of working capital, term loans and refinancing; lender management",
          "Conceptualising and formalising business plans",
        ],
      ],
      [
        "Financial Control & Compliance",
        [
          "Robust internal financial controls and safeguarding of assets",
          "Product and SKU-wise costing and profitability management",
          "Validating contractual terms with suppliers, contractors and service providers",
        ],
      ],
      [
        "Strategic Financial Planning",
        [
          "Financial modelling: P&L, balance sheet and cash flow projections",
          "Scenario and sensitivity analysis",
          "Budgeting and forecast framework; Annual Business Planning",
          "Connecting business strategy with financial strategy",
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
  const [subTabIndex, setSubTabIndex] = useState(0);

  const service = SERVICES[activeIndex];
  const steps: [string, string][] =
    service.st ||
    service.m.map((mod) => [mod[0], mod[1].slice(0, 2).join(" · ")]);

  const approachTitle =
    service.sl ||
    (service.st ? "Our approach, step by step" : "How we approach it");

  const subTabs = [
    { key: "steps", label: approachTitle },
    { key: "mods", label: service.ml },
    ...(service.c ? [{ key: "case", label: "Evidence on file" }] : []),
  ];

  const safeSubIndex = subTabIndex >= subTabs.length ? 0 : subTabIndex;
  const activeSubKey = subTabs[safeSubIndex].key;

  const handleTabKeyDown = (
    e: KeyboardEvent<HTMLButtonElement>,
    selector: string
  ) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    const container = e.currentTarget.closest("[role='tablist']");
    if (!container) return;
    const buttons = Array.from(
      container.querySelectorAll<HTMLButtonElement>(selector)
    );
    const current = buttons.indexOf(e.currentTarget);
    if (current < 0) return;
    e.preventDefault();
    const next =
      e.key === "ArrowRight"
        ? (current + 1) % buttons.length
        : (current + buttons.length - 1) % buttons.length;
    buttons[next].focus();
    buttons[next].click();
  };

  return (
    <section className="home-services-wrap" id="services">
      <header className="home-services-head">
        <div>
          <div className="home-services-eyebrow">
            Service offerings — from the Kenspire archive
          </div>
          <h2>Two disciplines. Eight files. One structured way to grow</h2>
        </div>
        <p>
          Strategy Transformation decides where the business should go. Organisation Transformation builds the company that gets it there. Each file holds a question, a method and the proof.
        </p>
      </header>

      <div className="home-services-grid">
        <div
          className="home-services-rail"
          role="tablist"
          aria-orientation="horizontal"
          aria-label="Service files"
        >
          {GROUPS.map((group, gi) => (
            <div key={group.title} className="home-services-grp">
              <p className="home-services-gh">
                {group.title}
                <span>{group.subtitle}</span>
              </p>
              {SERVICES.map((item, idx) =>
                item.g === gi ? (
                  <button
                    key={item.n}
                    type="button"
                    role="tab"
                    aria-selected={idx === activeIndex}
                    onClick={(e) => {
                      setActiveIndex(idx);
                      setSubTabIndex(0);
                      e.currentTarget.scrollIntoView({
                        behavior: "smooth",
                        inline: "center",
                        block: "nearest",
                      });
                    }}
                    onKeyDown={(e) => handleTabKeyDown(e, ".home-services-tab")}
                    className="home-services-tab"
                  >
                    {item.n}
                  </button>
                ) : null
              )}
            </div>
          ))}
        </div>

        <article
          key={activeIndex}
          className="home-services-panel home-services-in"
          role="tabpanel"
          aria-label={service.t}
        >
          <div className="home-services-panel-grid">
            <div className="home-services-panel-left">
              <h3>{service.t}</h3>
              <p className="home-services-tag">{service.k}</p>
              <p className="home-services-desc">{service.d}</p>
              {service.nt && <p className="home-services-note">{service.nt}</p>}



              <div
                className="home-services-sub"
                role="tablist"
                aria-label="Inside this file"
              >
                {subTabs.map((tab, idx) => (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={idx === safeSubIndex}
                    onClick={(e) => {
                      setSubTabIndex(idx);
                      e.currentTarget.scrollIntoView({
                        behavior: "smooth",
                        inline: "center",
                        block: "nearest",
                      });
                    }}
                    onKeyDown={(e) => handleTabKeyDown(e, ".home-services-st")}
                    className="home-services-st"
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="home-services-body">
                {activeSubKey === "steps" && (
                  <ol className="home-services-steps">
                    {steps.map((step, idx) => (
                      <li key={step[0]}>
                        <i>{idx + 1}</i>
                        <div>
                          <b>{step[0]}</b>
                          <span>{step[1]}</span>
                        </div>
                      </li>
                    ))}
                  </ol>
                )}

                {activeSubKey === "mods" && (
                  <div className="home-services-mods">
                    {service.m.map((mod) => (
                      <div key={mod[0]}>
                        <h4>{mod[0]}</h4>
                        <ul>
                          {mod[1].map((bullet) => (
                            <li key={bullet}>{bullet}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                )}

                {activeSubKey === "case" && service.c && (
                  <div className="home-services-case">
                    <small>{service.c[0]}</small>
                    <h4>{service.c[1]}</h4>
                    <p>{service.c[2]}</p>
                    {service.c[3] ? (
                      <div className="home-services-stat">
                        <b>{service.c[3]}</b>
                        <span>{service.c[4]}</span>
                      </div>
                    ) : null}
                    <h5>What the client got</h5>
                    <ul>
                      {service.c[5].map((outcome) => (
                        <li key={outcome}>{outcome}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>

            <aside className="home-services-papers" aria-label="File summary">
              <div className="home-services-paper home-services-paper-green">
                <span
                  className="home-services-pin home-services-pin-green"
                  aria-hidden="true"
                />
                <div className="home-services-paper-kicker">
                  THE QUESTION ON THE TABLE
                </div>
                <blockquote className="home-services-paper-quote">
                  “{service.q}”
                </blockquote>
                <div className="home-services-paper-output">
                  <span>OUTPUT →</span> {service.o}
                </div>
              </div>

              <div className="home-services-paper home-services-paper-yellow">
                <span
                  className="home-services-pin home-services-pin-yellow"
                  aria-hidden="true"
                />
                <div className="home-services-paper-kicker">
                  CONTENTS OF THIS FILE
                </div>
                <ul className="home-services-paper-list">
                  {service.m.map((mod, idx) => (
                    <li key={mod[0]}>
                      <span className="home-services-paper-num">
                        B.{idx + 1}
                      </span>
                      <span>{mod[0]}</span>
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={() => setSubTabIndex(1)}
                  className="home-services-paper-btn"
                >
                  Read section B &gt;
                </button>
              </div>
            </aside>
          </div>
        </article>
      </div>
    </section>
  );
}

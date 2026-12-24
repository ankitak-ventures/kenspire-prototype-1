"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type Mood = "stressed" | "thinking" | "happy" | "party";

interface YearData {
  rev: number;
  gm: number;
  eb: number;
  wc: number;
  dep: number;
  s1: string;
  s2: string;
  mood: Mood;
  moodLabel: string;
  note: string;
}

const YEARS: YearData[] = [
  {
    rev: 1200,
    gm: 18.0,
    eb: 6.0,
    wc: 142,
    dep: 90,
    s1: "47 approvals",
    s2: "today. Help.",
    mood: "stressed",
    moodLabel: "Running on empty",
    note: "Growth has stalled and every decision lands on her desk.",
  },
  {
    rev: 1550,
    gm: 19.2,
    eb: 7.2,
    wc: 128,
    dep: 70,
    s1: "Okay… so",
    s2: "there's a plan",
    mood: "thinking",
    moodLabel: "Cautiously curious",
    note: "Gap analysis done. A 5-year roadmap is on the wall.",
  },
  {
    rev: 2050,
    gm: 20.5,
    eb: 8.5,
    wc: 110,
    dep: 50,
    s1: "Process >",
    s2: "heroics",
    mood: "thinking",
    moodLabel: "Focused",
    note: "New structure, SOPs and dashboards go live.",
  },
  {
    rev: 2700,
    gm: 21.6,
    eb: 10.1,
    wc: 96,
    dep: 35,
    s1: "Margins",
    s2: "are up!",
    mood: "happy",
    moodLabel: "Sleeping again",
    note: "Cash discipline kicks in. Managers make the calls.",
  },
  {
    rev: 3350,
    gm: 22.4,
    eb: 11.4,
    wc: 84,
    dep: 22,
    s1: "New state,",
    s2: "new stores",
    mood: "happy",
    moodLabel: "Confident",
    note: "Expansion runs on the system, not on her phone.",
  },
  {
    rev: 4000,
    gm: 23.1,
    eb: 12.5,
    wc: 72,
    dep: 10,
    s1: "₹4,000 Cr!",
    s2: "Built to scale",
    mood: "party",
    moodLabel: "Main character",
    note: "A professionally managed company, ready for the next chapter.",
  },
];

const MEERA_IMAGES: Record<Mood, string> = {
  stressed: "/images/meera/meera-0.jpg",
  thinking: "/images/meera/meera-1.jpg",
  happy: "/images/meera/meera-2.jpg",
  party: "/images/meera/meera-3.jpg",
};

const fmt = (n: number) => n.toLocaleString("en-IN");

function getYearDisplay(yr: number) {
  const y = YEARS[yr];
  const y0 = YEARS[0];
  const sg = (n: number, s: string) =>
    yr === 0 ? "—" : `${n > 0 ? "+" : ""}${n}${s}`;

  return {
    label: `Year ${yr}`,
    rev: `₹${fmt(y.rev)} Cr`,
    revShort: `₹${fmt(y.rev)}`,
    revD:
      yr === 0
        ? "Starting point"
        : `+${Math.round((y.rev / y0.rev - 1) * 100)}% vs Yr 0`,
    revDT: yr === 0 ? "—" : `+${Math.round((y.rev / y0.rev - 1) * 100)}%`,
    gm: `${y.gm.toFixed(1)}%`,
    gmD: sg(+(y.gm - y0.gm).toFixed(1), " pts"),
    eb: `${y.eb.toFixed(1)}%`,
    ebD: sg(+(y.eb - y0.eb).toFixed(1), " pts"),
    wc: `${y.wc} days`,
    wcD: sg(y.wc - y0.wc, " days"),
    dep: `${y.dep}%`,
    depD: sg(y.dep - y0.dep, " pts"),
  };
}

function MeeraCharacter({
  mood,
  s1,
  s2,
}: {
  mood: Mood;
  s1: string;
  s2: string;
}) {
  const skin = "#C98B5E";
  const hair = "#1B120E";
  const blaz = "#F3EAD3";
  const ink = "#06130C";
  const gold = "#E8B93C";

  const armsMap: Record<
    Mood,
    [string, string, [number, number], [number, number]]
  > = {
    stressed: [
      "M68 116 Q28 112 84 56",
      "M172 116 Q212 112 156 56",
      [84, 56],
      [156, 56],
    ],
    thinking: [
      "M68 118 Q38 162 96 104",
      "M172 118 Q202 150 168 180",
      [96, 102],
      [168, 180],
    ],
    happy: [
      "M68 118 Q48 160 80 184",
      "M172 118 Q192 160 160 184",
      [80, 186],
      [160, 186],
    ],
    party: [
      "M68 116 Q22 92 40 38",
      "M172 116 Q218 92 200 38",
      [40, 36],
      [200, 36],
    ],
  };

  const arms = armsMap[mood];
  const groupClass =
    mood === "stressed"
      ? "home-ledger-shake"
      : mood === "party"
        ? "home-ledger-jump"
        : "home-ledger-bobm";

  const confettiColors = [
    "rgb(200, 245, 90)",
    "#E2F0E4",
    "#ff7ac6",
    "#ffd23f",
    "#7fd7ff",
  ];
  const confettiXs = [20, 52, 86, 120, 154, 188, 214, 70, 170];

  return (
    <svg viewBox="0 0 240 272" role="img" aria-label={`Meera, ${mood}`}>
      <ellipse cx="120" cy="262" rx="62" ry="8" fill="#000" opacity=".22" />
      <g className={groupClass}>
        <rect x="88" y="198" width="26" height="54" rx="6" fill={ink} />
        <rect x="126" y="198" width="26" height="54" rx="6" fill={ink} />
        <ellipse
          cx="100"
          cy="255"
          rx="17"
          ry="8"
          fill="#E2F0E4"
          stroke={ink}
          strokeWidth="3"
        />
        <ellipse
          cx="140"
          cy="255"
          rx="17"
          ry="8"
          fill="#E2F0E4"
          stroke={ink}
          strokeWidth="3"
        />
        <path
          d="M64 130 Q64 106 92 104 L148 104 Q176 106 176 130 L176 206 L64 206 Z"
          fill={blaz}
          stroke={ink}
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <path
          d="M104 104 L120 146 L136 104 Z"
          fill="#1E7A4F"
          stroke={ink}
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <path
          d="M101 112 Q120 138 139 112"
          stroke={gold}
          strokeWidth="3.5"
          strokeDasharray="0.1 6.2"
          strokeLinecap="round"
          fill="none"
        />
        <circle
          cx="120"
          cy="128"
          r="5"
          fill={gold}
          stroke={ink}
          strokeWidth="2"
        />
        <rect x="108" y="92" width="24" height="16" fill={skin} />
        <path
          d="M80 70 Q74 22 120 20 Q166 22 160 70 L164 108 Q152 118 144 100 L96 100 Q88 118 76 108 Z"
          fill={hair}
        />
        <ellipse
          cx="120"
          cy="66"
          rx="34"
          ry="38"
          fill={skin}
          stroke={ink}
          strokeWidth="3"
        />
        <path
          d="M84 62 Q88 30 120 30 Q152 30 156 62 Q140 44 120 48 Q100 44 84 62 Z"
          fill={hair}
        />
        <circle
          cx="86"
          cy="82"
          r="4"
          fill={gold}
          stroke={ink}
          strokeWidth="1.5"
        />
        <circle
          cx="154"
          cy="82"
          r="4"
          fill={gold}
          stroke={ink}
          strokeWidth="1.5"
        />
        <circle cx="98" cy="84" r="6" fill="#E8876B" opacity=".45" />
        <circle cx="142" cy="84" r="6" fill="#E8876B" opacity=".45" />

        {mood === "stressed" && (
          <>
            <circle cx="104" cy="66" r="5" fill="#fff" />
            <circle cx="136" cy="66" r="5" fill="#fff" />
            <circle cx="104" cy="67" r="2" fill={ink} />
            <circle cx="136" cy="67" r="2" fill={ink} />
            <path
              d="M93 51 L113 45 M127 45 L147 51"
              stroke={ink}
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <path
              d="M107 90 q4.5-6 9 0 t9 0 t9 0"
              stroke={ink}
              strokeWidth="3.5"
              fill="none"
              strokeLinecap="round"
            />
          </>
        )}

        {mood === "thinking" && (
          <>
            <circle cx="107" cy="63" r="3.4" fill={ink} />
            <circle cx="139" cy="63" r="3.4" fill={ink} />
            <path
              d="M93 50 Q103 43 113 49"
              stroke={ink}
              strokeWidth="3.5"
              fill="none"
              strokeLinecap="round"
            />
            <path
              d="M127 52 L147 52"
              stroke={ink}
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <path
              d="M112 88 Q122 85 132 89"
              stroke={ink}
              strokeWidth="3.5"
              fill="none"
              strokeLinecap="round"
            />
          </>
        )}

        {(mood === "happy" || mood === "party") && (
          <>
            <path
              d="M96 68 Q104 59 112 68 M128 68 Q136 59 144 68"
              stroke={ink}
              strokeWidth="3.5"
              fill="none"
              strokeLinecap="round"
            />
            <path
              d="M94 49 Q104 45 114 49 M126 49 Q136 45 146 49"
              stroke={ink}
              strokeWidth="3.5"
              fill="none"
              strokeLinecap="round"
            />
            {mood === "happy" ? (
              <path
                d="M106 82 Q120 96 134 82"
                stroke={ink}
                strokeWidth="3.5"
                fill="none"
                strokeLinecap="round"
              />
            ) : (
              <>
                <path
                  d="M104 80 Q120 108 136 80 Z"
                  fill="#4a1018"
                  stroke={ink}
                  strokeWidth="3"
                  strokeLinejoin="round"
                />
                <path
                  d="M110 92 Q120 100 130 92 Q120 88 110 92z"
                  fill="#ff7a90"
                />
              </>
            )}
          </>
        )}

        <circle
          cx="104"
          cy="66"
          r="12.5"
          fill="#fff"
          fillOpacity=".12"
          stroke={ink}
          strokeWidth="3"
        />
        <circle
          cx="136"
          cy="66"
          r="12.5"
          fill="#fff"
          fillOpacity=".12"
          stroke={ink}
          strokeWidth="3"
        />
        <path
          d="M116.5 64 Q120 61 123.5 64"
          stroke={ink}
          strokeWidth="3"
          fill="none"
        />

        <g transform="rotate(-4 120 174)">
          <rect
            x="70"
            y="148"
            width="100"
            height="50"
            rx="10"
            fill="#E2F0E4"
            stroke={ink}
            strokeWidth="3"
          />
          <text
            x="120"
            y="169"
            textAnchor="middle"
            fontFamily="var(--font-be-vietnam-pro), 'Be Vietnam Pro', sans-serif"
            fontWeight="700"
            fontSize="11"
            fill={ink}
          >
            {s1}
          </text>
          <text
            x="120"
            y="187"
            textAnchor="middle"
            fontFamily="var(--font-be-vietnam-pro), 'Be Vietnam Pro', sans-serif"
            fontWeight="700"
            fontSize="11"
            fill={ink}
          >
            {s2}
          </text>
        </g>

        <path
          d={arms[0]}
          stroke={ink}
          strokeWidth="25"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d={arms[1]}
          stroke={ink}
          strokeWidth="25"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d={arms[0]}
          stroke={blaz}
          strokeWidth="19"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d={arms[1]}
          stroke={blaz}
          strokeWidth="19"
          strokeLinecap="round"
          fill="none"
        />
        <circle
          cx={arms[2][0]}
          cy={arms[2][1]}
          r="10"
          fill={skin}
          stroke={ink}
          strokeWidth="3"
        />
        <circle
          cx={arms[3][0]}
          cy={arms[3][1]}
          r="10"
          fill={skin}
          stroke={ink}
          strokeWidth="3"
        />
      </g>

      {mood === "stressed" && (
        <>
          <g className="home-ledger-drip">
            <path d="M72 36 q-6 10 0 14 q6-4 0-14z" fill="#7fd7ff" />
          </g>
          <g className="home-ledger-drip" style={{ animationDelay: ".6s" }}>
            <path d="M168 30 q-6 10 0 14 q6-4 0-14z" fill="#7fd7ff" />
          </g>
        </>
      )}

      {mood === "thinking" && (
        <>
          <circle
            className="home-ledger-pu"
            cx="176"
            cy="42"
            r="3"
            fill="#E2F0E4"
          />
          <circle
            className="home-ledger-pu"
            style={{ animationDelay: ".25s" }}
            cx="188"
            cy="28"
            r="4.5"
            fill="#E2F0E4"
          />
          <circle
            className="home-ledger-pu"
            style={{ animationDelay: ".5s" }}
            cx="204"
            cy="12"
            r="7"
            fill="#E2F0E4"
          />
        </>
      )}

      {mood === "happy" && (
        <>
          <path
            className="home-ledger-tw"
            d="M44 70 l3 7 7 3 -7 3 -3 7 -3-7 -7-3 7-3z"
            fill="rgb(200, 245, 90)"
          />
          <path
            className="home-ledger-tw"
            style={{ animationDelay: ".5s" }}
            d="M196 84 l3 7 7 3 -7 3 -3 7 -3-7 -7-3 7-3z"
            fill="#E2F0E4"
          />
        </>
      )}

      {mood === "party" &&
        confettiXs.map((x, i) => (
          <rect
            key={x}
            className="home-ledger-cf"
            x={x}
            y="0"
            width="8"
            height="12"
            rx="2"
            fill={confettiColors[i % 5]}
            style={{ animationDelay: `${i * 0.22}s` }}
          />
        ))}
    </svg>
  );
}

export default function LedgerSection() {
  const [yr, setYr] = useState(0);
  const [playing, setPlaying] = useState(false);
  const ctlRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const stop = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setPlaying(false);
  }, []);

  const play = useCallback(() => {
    if (timerRef.current) {
      stop();
      return;
    }
    setYr(0);
    setPlaying(true);
    let current = 0;
    timerRef.current = setInterval(() => {
      current += 1;
      if (current >= 5) {
        setYr(5);
        stop();
        return;
      }
      setYr(current);
    }, 1300);
  }, [stop]);

  useEffect(() => {
    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      const raf = requestAnimationFrame(() => setYr(5));
      return () => cancelAnimationFrame(raf);
    }
    const el = ctlRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          io.disconnect();
          play();
        }
      },
      { threshold: 0.9 }
    );
    io.observe(el);

    return () => {
      io.disconnect();
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [play]);

  const currentYear = YEARS[yr];
  const pl = getYearDisplay(yr);

  return (
    <section className="home-ledger-section" id="work">
      <div className="home-ledger-wrap">
        <div className="home-ledger-top">
          <div>
            <div className="home-ledger-eyebrow">
              Five years on one P&amp;L
            </div>
            <h2>
              Meet Meera.
              <br />
              <span className="home-ledger-it">Watch</span> her P&amp;L.
            </h2>
            <p className="home-ledger-intro">
              Meera is the second-generation MD of a family jewellery retailer,
              a composite of the engagement above. Press play and watch five
              years of transformation land on her numbers, and on her.
            </p>
          </div>

          <figure className="home-ledger-figure">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={MEERA_IMAGES[currentYear.mood]}
              alt="Meera, illustrated"
              className="home-ledger-portrait"
            />
            <figcaption className="home-ledger-figcaption">
              <b>{currentYear.moodLabel}</b> · “{currentYear.s1}{" "}
              {currentYear.s2}”
            </figcaption>
          </figure>
        </div>

        <div className="home-ledger-ctl" ref={ctlRef}>
          <button type="button" className="home-ledger-play" onClick={play}>
            {playing ? "Pause" : "Play five years"}
          </button>
          {YEARS.map((_, i) => (
            <button
              key={i}
              type="button"
              className="home-ledger-yb"
              aria-pressed={yr === i}
              onClick={() => {
                stop();
                setYr(i);
              }}
            >
              Year {i}
            </button>
          ))}
        </div>

        <div className="home-ledger-dash">
          <div className="home-ledger-mood-card">
            <div className="home-ledger-card-meta">
              <span>Meera · MD</span>
              <span>{pl.label}</span>
            </div>
            <div className="home-ledger-card-kicker">Meera this year</div>
            <div className="home-ledger-card-mood">{currentYear.moodLabel}</div>
            <p className="home-ledger-card-note">{currentYear.note}</p>
          </div>

          <div className="home-ledger-paper">
            <div className="home-ledger-cap">
              <span>P&amp;L snapshot · {pl.label}</span>
              <span>₹ Crore · illustrative</span>
            </div>

            <div className="home-ledger-kpis">
              <div className="home-ledger-kpi home-ledger-kpi-dark">
                <div className="home-ledger-kpi-label">Revenue</div>
                <div className="home-ledger-kpi-val">{pl.rev}</div>
                <div className="home-ledger-kpi-delta home-ledger-kpi-acc">
                  {pl.revD}
                </div>
              </div>
              <div className="home-ledger-kpi home-ledger-kpi-light">
                <div className="home-ledger-kpi-label">EBITDA margin</div>
                <div className="home-ledger-kpi-val">{pl.eb}</div>
                <div className="home-ledger-kpi-delta">{pl.ebD}</div>
              </div>
              <div className="home-ledger-kpi home-ledger-kpi-light">
                <div className="home-ledger-kpi-label">Working capital</div>
                <div className="home-ledger-kpi-val">{pl.wc}</div>
                <div className="home-ledger-kpi-delta">{pl.wcD}</div>
              </div>
            </div>

            <div className="home-ledger-body">
              <div className="home-ledger-bars">
                {YEARS.map((y, i) => {
                  const pct = Math.round((y.rev / 4000) * 100);
                  const active = i === yr;
                  return (
                    <button
                      key={i}
                      type="button"
                      className={`home-ledger-bar ${active ? "is-active" : i < yr ? "is-past" : ""
                        }`}
                      style={{ height: `${pct}%` }}
                      aria-label={`Year ${i} revenue ₹${fmt(y.rev)} crore`}
                      onClick={() => {
                        stop();
                        setYr(i);
                      }}
                    >
                      <span>Y{i}</span>
                    </button>
                  );
                })}
              </div>

              <table className="home-ledger-table">
                <thead>
                  <tr>
                    <th scope="col">Line</th>
                    <th scope="col">Now</th>
                    <th scope="col">vs Yr 0</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row">Revenue</th>
                    <td>{pl.rev}</td>
                    <td className="home-ledger-delta-cell">{pl.revDT}</td>
                  </tr>
                  <tr>
                    <th scope="row">Gross margin</th>
                    <td>{pl.gm}</td>
                    <td className="home-ledger-delta-cell">{pl.gmD}</td>
                  </tr>
                  <tr>
                    <th scope="row">EBITDA margin</th>
                    <td>{pl.eb}</td>
                    <td className="home-ledger-delta-cell">{pl.ebD}</td>
                  </tr>
                  <tr>
                    <th scope="row">Working capital days</th>
                    <td>{pl.wc}</td>
                    <td className="home-ledger-delta-cell">{pl.wcD}</td>
                  </tr>
                  <tr>
                    <th scope="row">Decisions needing the MD</th>
                    <td>{pl.dep}</td>
                    <td className="home-ledger-delta-cell">{pl.depD}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <p className="home-ledger-fine">
              Revenue path modelled on our jewellery retail engagement (₹1,200
              Cr → ₹4,000 Cr). Other lines are indicative, for illustration
              only.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

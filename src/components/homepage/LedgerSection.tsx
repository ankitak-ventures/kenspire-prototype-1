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
    rev: 600,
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
    rev: 1100,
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
    rev: 2000,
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
    rev: 3600,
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
    rev: 5800,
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
    rev: 8500,
    gm: 23.1,
    eb: 12.5,
    wc: 72,
    dep: 10,
    s1: "₹8,500 Cr!",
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
  yearIndex,
  s1,
  s2,
}: {
  yearIndex: number;
  s1: string;
  s2: string;
}) {
  const skin = "#C98B5E";
  const hair = "#1B120E";
  const blaz = "#F3EAD3";
  const ink = "#06130C";
  const gold = "#E8B93C";

  const armsList: [string, string, [number, number], [number, number]][] = [
    ["M68 116 Q28 112 84 56", "M172 116 Q212 112 156 56", [84, 56], [156, 56]],
    ["M68 118 Q38 162 96 104", "M172 118 Q202 150 168 180", [96, 102], [168, 180]],
    ["M68 118 Q48 160 80 184", "M172 118 Q192 160 160 184", [80, 186], [160, 186]],
    ["M68 118 Q48 160 80 184", "M172 118 Q192 160 160 184", [80, 186], [160, 186]],
    ["M68 118 Q48 160 80 184", "M172 118 Q192 160 160 184", [80, 186], [160, 186]],
    ["M68 116 Q22 92 40 38", "M172 116 Q218 92 200 38", [40, 36], [200, 36]],
  ];

  const arms = armsList[yearIndex] ?? armsList[0];
  const mood = YEARS[yearIndex]?.mood ?? "thinking";
  const groupClass =
    mood === "stressed"
      ? "home-ledger-shake"
      : mood === "party"
        ? "home-ledger-jump"
        : "home-ledger-bobm";

  const confettiColors = [
    "rgb(184, 216, 107)",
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

        {/* Year 0: Stressed — worried eyebrows, wide concerned eyes, anxious mouth */}
        {yearIndex === 0 && (
          <>
            <circle cx="104" cy="66" r="5" fill="#fff" />
            <circle cx="136" cy="66" r="5" fill="#fff" />
            <circle cx="104" cy="67" r="2.4" fill={ink} />
            <circle cx="136" cy="67" r="2.4" fill={ink} />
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

        {/* Year 1: Uncertain — raised eyebrows, thoughtful eyes, slightly open hesitant mouth */}
        {yearIndex === 1 && (
          <>
            <circle cx="107" cy="63" r="3.6" fill={ink} />
            <circle cx="139" cy="63" r="3.6" fill={ink} />
            <path
              d="M93 47 Q103 40 113 46"
              stroke={ink}
              strokeWidth="3.5"
              fill="none"
              strokeLinecap="round"
            />
            <path
              d="M127 49 Q137 44 147 49"
              stroke={ink}
              strokeWidth="3.5"
              fill="none"
              strokeLinecap="round"
            />
            <ellipse cx="122" cy="88" rx="6" ry="4" fill={ink} />
          </>
        )}

        {/* Year 2: Focused — narrowed attentive eyes, determined eyebrows, serious expression */}
        {yearIndex === 2 && (
          <>
            <path
              d="M97 64 Q105 61 113 64 M127 64 Q135 61 143 64"
              stroke={ink}
              strokeWidth="3.8"
              fill="none"
              strokeLinecap="round"
            />
            <circle cx="105" cy="64" r="2.6" fill={ink} />
            <circle cx="135" cy="64" r="2.6" fill={ink} />
            <path
              d="M94 52 L114 55 M126 55 L146 52"
              stroke={ink}
              strokeWidth="3.6"
              strokeLinecap="round"
            />
            <path
              d="M111 87 L129 87"
              stroke={ink}
              strokeWidth="3.4"
              strokeLinecap="round"
            />
          </>
        )}

        {/* Year 3: Relieved — relaxed eyes, lifted cheeks, clearly visible gentle smile */}
        {yearIndex === 3 && (
          <>
            <circle cx="104" cy="64" r="3.4" fill={ink} />
            <circle cx="136" cy="64" r="3.4" fill={ink} />
            <path
              d="M94 50 Q104 45 114 50 M126 50 Q136 45 146 50"
              stroke={ink}
              strokeWidth="3.2"
              fill="none"
              strokeLinecap="round"
            />
            <circle cx="96" cy="76" r="4.5" fill="rgba(220, 120, 110, 0.35)" />
            <circle cx="144" cy="76" r="4.5" fill="rgba(220, 120, 110, 0.35)" />
            <path
              d="M108 83 Q120 93 132 83"
              stroke={ink}
              strokeWidth="3.5"
              fill="none"
              strokeLinecap="round"
            />
          </>
        )}

        {/* Year 4: Confident — bright open eyes, raised cheeks, wider confident smile */}
        {yearIndex === 4 && (
          <>
            <circle cx="104" cy="63" r="4" fill={ink} />
            <circle cx="136" cy="63" r="4" fill={ink} />
            <path
              d="M94 49 Q104 44 114 49 M126 49 Q136 44 146 49"
              stroke={ink}
              strokeWidth="3.4"
              fill="none"
              strokeLinecap="round"
            />
            <circle cx="95" cy="75" r="5.5" fill="rgba(220, 120, 110, 0.42)" />
            <circle cx="145" cy="75" r="5.5" fill="rgba(220, 120, 110, 0.42)" />
            <path
              d="M104 81 Q120 97 136 81 Z"
              fill="#FFFFFF"
              stroke={ink}
              strokeWidth="3"
              strokeLinejoin="round"
            />
          </>
        )}

        {/* Year 5: Celebrating — joyful eyes, broad natural smile, happy expression */}
        {yearIndex === 5 && (
          <>
            <path
              d="M96 67 Q104 56 112 67 M128 67 Q136 56 144 67"
              stroke={ink}
              strokeWidth="3.8"
              fill="none"
              strokeLinecap="round"
            />
            <path
              d="M94 47 Q104 41 114 47 M126 47 Q136 41 146 47"
              stroke={ink}
              strokeWidth="3.4"
              fill="none"
              strokeLinecap="round"
            />
            <circle cx="94" cy="75" r="6" fill="rgba(220, 120, 110, 0.48)" />
            <circle cx="146" cy="75" r="6" fill="rgba(220, 120, 110, 0.48)" />
            <path
              d="M102 80 Q120 100 138 80 Z"
              fill="#FFFFFF"
              stroke={ink}
              strokeWidth="3"
              strokeLinejoin="round"
            />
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
            fill="rgb(184, 216, 107)"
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

function YearStoryGraphic({ yearIndex }: { yearIndex: number }) {
  const accent = "#c8f55a";
  const muted = "rgba(226, 240, 228, 0.24)";
  const soft = "rgba(200, 245, 90, 0.14)";

  return (
    <div
      key={yearIndex}
      className="home-ledger-story-graphic home-ledger-ig-enter"
      aria-hidden="true"
    >
      {yearIndex === 0 && (
        <svg viewBox="0 0 260 156" fill="none">
          <rect x="6" y="6" width="248" height="144" rx="14" fill="rgba(255,255,255,0.025)" stroke={muted} />
          {/* Scattered pending tasks */}
          <rect x="20" y="20" width="28" height="10" rx="4" fill="rgba(255,255,255,0.08)" />
          <rect x="212" y="22" width="28" height="10" rx="4" fill="rgba(255,255,255,0.08)" />
          <rect x="20" y="88" width="24" height="10" rx="4" fill="rgba(255,255,255,0.08)" />
          <rect x="216" y="86" width="24" height="10" rx="4" fill="rgba(255,255,255,0.08)" />
          {/* Converging bottleneck streams */}
          <path d="M48 25L102 58M44 93L102 68M212 27L158 58M216 91L158 68" stroke={muted} strokeWidth="1.5" strokeDasharray="4 4" className="home-ledger-ig-flow" />
          <circle cx="130" cy="64" r="24" fill={soft} stroke={accent} strokeWidth="1.5" className="home-ledger-ig-pulse" />
          <circle cx="130" cy="64" r="18" fill="#0b1f14" stroke={accent} strokeWidth="1.5" />
          <text x="130" y="68" textAnchor="middle" fill={accent} fontSize="11" fontWeight="700">MD</text>
          {/* Nearly flat stagnant revenue line */}
          <path d="M28 122 L76 121 L126 123 L178 120 L232 121" stroke="rgba(226,240,228,0.4)" strokeWidth="2" strokeLinecap="round" />
          <text x="130" y="140" textAnchor="middle" fill="rgba(226,240,228,0.68)" fontSize="9.5">Flat growth · 47 approvals on her desk</text>
        </svg>
      )}
      {yearIndex === 1 && (
        <svg viewBox="0 0 260 156" fill="none">
          <rect x="6" y="6" width="248" height="144" rx="14" fill="rgba(255,255,255,0.025)" stroke={muted} />
          {/* 5-year roadmap path */}
          <path d="M28 104 C68 104, 82 74, 124 72 C164 70, 180 40, 232 38" stroke={muted} strokeWidth="2" strokeDasharray="5 4" />
          <path d="M28 104 C56 104, 70 86, 86 78" stroke={accent} strokeWidth="2.8" strokeLinecap="round" className="home-ledger-ig-draw" />
          <circle cx="28" cy="104" r="4.5" fill={muted} />
          <circle cx="86" cy="78" r="11" fill={soft} className="home-ledger-ig-pulse" />
          <circle cx="86" cy="78" r="6" fill={accent} />
          <circle cx="134" cy="71" r="4.5" fill={muted} />
          <circle cx="182" cy="50" r="4.5" fill={muted} />
          <circle cx="232" cy="38" r="4.5" fill={muted} />
          <text x="86" y="124" textAnchor="middle" fill={accent} fontSize="10" fontWeight="600">Y1 Gap Analysis</text>
          <text x="206" y="25" textAnchor="middle" fill="rgba(226,240,228,0.6)" fontSize="9.5">5-Year Roadmap</text>
        </svg>
      )}
      {yearIndex === 2 && (
        <svg viewBox="0 0 260 156" fill="none">
          <rect x="6" y="6" width="248" height="144" rx="14" fill="rgba(255,255,255,0.025)" stroke={muted} />
          {/* Org structure + SOPs + Dashboards */}
          <rect x="96" y="18" width="68" height="22" rx="6" fill={soft} stroke={accent} strokeWidth="1.5" />
          <text x="130" y="33" textAnchor="middle" fill={accent} fontSize="9.5" fontWeight="700">OPERATING SYS</text>
          <path d="M130 40V56M58 56H202M58 56V68M130 56V68M202 56V68" stroke={accent} strokeWidth="1.5" strokeOpacity="0.6" />
          <rect x="32" y="68" width="52" height="24" rx="6" fill="rgba(255,255,255,0.05)" stroke={muted} />
          <text x="58" y="83" textAnchor="middle" fill="#e2f0e4" fontSize="8.5">SOPs</text>
          <rect x="104" y="68" width="52" height="24" rx="6" fill="rgba(255,255,255,0.05)" stroke={muted} />
          <text x="130" y="83" textAnchor="middle" fill="#e2f0e4" fontSize="8.5">Structure</text>
          <rect x="176" y="68" width="52" height="24" rx="6" fill="rgba(255,255,255,0.05)" stroke={muted} />
          <text x="202" y="83" textAnchor="middle" fill="#e2f0e4" fontSize="8.5">KPIs</text>
          <rect x="44" y="110" width="172" height="6" rx="3" fill={soft} />
          <rect x="44" y="110" width="112" height="6" rx="3" fill={accent} />
          <text x="130" y="136" textAnchor="middle" fill="rgba(226,240,228,0.7)" fontSize="9.5">Dashboards &amp; SOPs live · 50% MD</text>
        </svg>
      )}
      {yearIndex === 3 && (
        <svg viewBox="0 0 260 156" fill="none">
          <rect x="6" y="6" width="248" height="144" rx="14" fill="rgba(255,255,255,0.025)" stroke={muted} />
          {/* Steady cash flow + manager delegation */}
          <path d="M28 106 L80 92 L130 74 L180 54 L230 34" stroke={accent} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" className="home-ledger-ig-draw" />
          <path d="M28 106 L80 92 L130 74 L180 54 L230 34 V116 H28 Z" fill={soft} />
          <circle cx="180" cy="54" r="5" fill={accent} />
          <circle cx="230" cy="34" r="10" fill={soft} className="home-ledger-ig-pulse" />
          <circle cx="230" cy="34" r="5.5" fill={accent} />
          <text x="130" y="136" textAnchor="middle" fill="rgba(226,240,228,0.75)" fontSize="9.5">Managers lead · EBITDA 10.1% · 96d WC</text>
        </svg>
      )}
      {yearIndex === 4 && (
        <svg viewBox="0 0 260 156" fill="none">
          <rect x="6" y="6" width="248" height="144" rx="14" fill="rgba(255,255,255,0.025)" stroke={muted} />
          {/* Scalable hub & multi-branch network */}
          <path d="M130 70L58 40M130 70L202 40M130 70L58 100M130 70L202 100" stroke={accent} strokeWidth="1.6" strokeDasharray="4 3" className="home-ledger-ig-flow" />
          <circle cx="130" cy="70" r="22" fill={soft} className="home-ledger-ig-pulse" />
          <circle cx="130" cy="70" r="16" fill="#0b1f14" stroke={accent} strokeWidth="1.75" />
          <text x="130" y="74" textAnchor="middle" fill={accent} fontSize="10" fontWeight="700">SYS</text>
          <circle cx="58" cy="40" r="9" fill="rgba(255,255,255,0.06)" stroke={accent} strokeWidth="1.4" />
          <circle cx="202" cy="40" r="9" fill="rgba(255,255,255,0.06)" stroke={accent} strokeWidth="1.4" />
          <circle cx="58" cy="100" r="9" fill="rgba(255,255,255,0.06)" stroke={accent} strokeWidth="1.4" />
          <circle cx="202" cy="100" r="9" fill="rgba(255,255,255,0.06)" stroke={accent} strokeWidth="1.4" />
          <text x="130" y="136" textAnchor="middle" fill="rgba(226,240,228,0.75)" fontSize="9.5">System-driven expansion · 22% MD</text>
        </svg>
      )}
      {yearIndex === 5 && (
        <svg viewBox="0 0 260 156" fill="none">
          <rect x="6" y="6" width="248" height="144" rx="14" fill="rgba(255,255,255,0.025)" stroke={muted} />
          {/* Complete ecosystem & upward trajectory */}
          <rect x="40" y="90" width="22" height="26" rx="4" fill={muted} />
          <rect x="72" y="78" width="22" height="38" rx="4" fill={muted} />
          <rect x="104" y="64" width="22" height="52" rx="4" fill={muted} />
          <rect x="136" y="48" width="22" height="68" rx="4" fill={soft} stroke={accent} strokeWidth="1" />
          <rect x="168" y="30" width="26" height="86" rx="5" fill={accent} />
          <path d="M204 46L224 26M224 26H211M224 26V39" stroke={accent} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <text x="130" y="136" textAnchor="middle" fill={accent} fontSize="10" fontWeight="600">₹8,500 Cr · 10% MD dependency</text>
        </svg>
      )}
    </div>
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
              Let us take an example of a second generation entrepreneur who came
              to us.
            </h2>
            <p className="home-ledger-intro">
              Meera came to us with a familiar frustration: &lsquo;I&rsquo;m
              doing everything, but it&rsquo;s not reflecting in my numbers.
              Where am I going wrong?&rsquo;
            </p>
            <p className="home-ledger-intro" style={{ marginTop: "12px" }}>
              That was Meera&rsquo;s question. Here&rsquo;s how Kenspire
              answered it, year on year.
            </p>
          </div>

          <figure className="home-ledger-figure">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={
                yr === 1
                  ? "/images/meera/meera-1-y1.jpg"
                  : yr === 2
                    ? "/images/meera/meera-2-y2.jpg"
                    : yr === 3
                      ? "/images/meera/meera-3-y3.jpg"
                      : yr === 4
                        ? "/images/meera/meera-4-y4.jpg"
                        : yr === 5
                          ? "/images/meera/meera-5-y5.jpg"
                          : MEERA_IMAGES[currentYear.mood]
              }
              alt="Meera, illustrated"
              className="home-ledger-portrait"
            />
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
            <YearStoryGraphic yearIndex={yr} />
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
                  const pct = Math.round((y.rev / 8500) * 100);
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
              Revenue path modelled on our jewellery retail engagement (₹600
              Cr → ₹8,500 Cr). Other lines are indicative, for illustration
              only.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

import Link from "next/link";

const TAPE_TEXT =
  "GROWTH ✦ SCALE ✦ PROFIT ✦ LEGACY ✦ GROWTH ✦ SCALE ✦ PROFIT ✦ LEGACY ✦ GROWTH ✦ SCALE ✦ PROFIT ✦ LEGACY ✦ GROWTH ✦ SCALE ✦ PROFIT ✦ LEGACY ✦ GROWTH ✦ SCALE ✦ PROFIT ✦ LEGACY ✦ GROWTH ✦ SCALE ✦ PROFIT ✦ LEGACY ✦";

export default function HeroBanner() {
  return (
    <section className="home-hero-section">
      <div className="home-hero-in home-hero-topbar-wrap">
        <div className="home-hero-topbar">
          <div className="home-hero-topbar-left">
            <span aria-hidden="true" className="home-hero-dot" />
            <span>Strategy &amp; management consulting</span>
          </div>
          <div className="home-hero-cities">
            Chennai · Bangalore · Madurai · Tuticorin
          </div>
          <div className="home-hero-est">Est. 30 years ago</div>
        </div>
      </div>

      <div className="home-hero-main">
        <div className="home-hero-content">
          <h1 className="home-hero-title">
            <span className="home-hero-in home-hero-subtitle">
              Inspired by Knowledge.
            </span>
            <span className="home-hero-in home-hero-built">BUILT FOR</span>
            <span className="home-hero-in home-hero-word-wrap">
              <span className="home-hero-word home-hero-word-list">
                <span>GROWTH.</span>
                <span>SCALE.</span>
                <span>PROFIT.</span>
                <span>LEGACY.</span>
                <span aria-hidden="true">GROWTH.</span>
              </span>
            </span>
          </h1>

          <Link href="#contact" className="home-hero-in home-hero-cta">
            Request a call back ↗
          </Link>
        </div>

        <div className="home-hero-badge-wrap">
          <div className="home-hero-badge-inner">
            <svg
              className="home-hero-spin"
              viewBox="0 0 200 200"
              width="340"
              height="340"
              aria-hidden="true"
            >
              <defs>
                <path
                  id="home-hero-ring"
                  d="M100,100 m-80,0 a80,80 0 1,1 160,0 a80,80 0 1,1 -160,0"
                />
              </defs>
              <text fill="#39FF14" className="home-hero-badge-text">
                <textPath href="#home-hero-ring" textLength="496">
                  INSPIRED BY KNOWLEDGE • STRATEGY • GROWTH •
                </textPath>
              </text>
            </svg>
            <div className="home-hero-badge-center">↗</div>
          </div>
        </div>
      </div>

      <div className="home-hero-tape-wrap">
        <div className="home-hero-tape home-hero-tape-track">
          <span className="home-hero-tape-item">{TAPE_TEXT}</span>
          <span aria-hidden="true" className="home-hero-tape-item">
            {TAPE_TEXT}
          </span>
        </div>
      </div>
    </section>
  );
}

import "./CareersSection.css";
import Link from "next/link";

export default function CareersSection() {
  return (
    <section id="careers" className="cr-sec">
      <p className="cr-lb">Careers</p>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "16px",
        }}
      >
        <h2 className="cr-ct">Career at Kenspire</h2>
        <Link className="cr-ap" href="#" style={{ color: "#c8f55a" }}>
          Apply{" "}
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M4 12h16M14 6l6 6-6 6" />
          </svg>
        </Link>
      </div>
    </section>
  );
}

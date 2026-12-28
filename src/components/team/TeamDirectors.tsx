const DIRECTORS = [
  {
    no: "01",
    ini: "SK",
    name: "S. Krishnan",
    role: "Director",
    bio: "Business strategy and market development: positioning, go-to-market plans and complex market dynamics.",
  },
  {
    no: "02",
    ini: "SS",
    name: "Dr. S. Subhashini",
    role: "Director",
    bio: "Organisational transformation and change management, with structured frameworks and hands-on implementation.",
  },
  {
    no: "03",
    ini: "SN",
    name: "Santharam Nayak",
    role: "Director",
    bio: "Operational excellence and process optimisation. 50+ transformation programmes across manufacturing, retail and services.",
  },
];

export default function TeamDirectors() {
  return (
    <section className="tp-section" aria-labelledby="team-directors-heading">
      <div className="tp-sec-head">
        <p className="tp-eyebrow">Leadership</p>
        <h2 id="team-directors-heading">Directors</h2>
      </div>
      <div className="tp-dir-grid">
        {DIRECTORS.map((d) => (
          <article key={d.no} className="tp-dir-card">
            <div className="tp-dir-top">
              <div className="tp-avatar" aria-hidden="true">
                {d.ini}
              </div>
              <span className="tp-num" aria-hidden="true">
                {d.no}
              </span>
            </div>
            <h3>{d.name}</h3>
            <p className="tp-dir-role">{d.role}</p>
            <p className="tp-dir-bio">{d.bio}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

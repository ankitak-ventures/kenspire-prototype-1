const CONSULTANTS = [
  { ini: "Ka", name: "Kasturi", role: "Principal Consultant", pill: "CS · CMA" },
  { ini: "IP", name: "Indrra Priyadarsini", role: "Delivery Head", pill: "CA" },
  { ini: "DP", name: "Dhiraj Prasanna", role: "Consultant", pill: "ACCA" },
  {
    ini: "KR",
    name: "Krishna Rajkumar",
    role: "Manager, Process Consulting",
    pill: "Process",
  },
  {
    ini: "PR",
    name: "Pradeep Raj",
    role: "Deputy Manager, Mgmt Consulting",
    pill: "CMA",
  },
  {
    ini: "Su",
    name: "Subikshaa",
    role: "Deputy Manager, Strategy",
    pill: "MBA",
  },
  {
    ini: "BP",
    name: "Brejesh Paul",
    role: "Asst. Manager, Strategy",
    pill: "MBA",
  },
];

export default function TeamConsultants() {
  return (
    <section className="tp-section" aria-labelledby="team-crew-heading">
      <div className="tp-sec-head">
        <p className="tp-eyebrow">Practice &amp; Delivery</p>
        <h2 id="team-crew-heading">Consultants &amp; Specialists</h2>
      </div>
      <div className="tp-crew-grid">
        {CONSULTANTS.map((m) => (
          <article key={m.name} className="tp-crew-card">
            <div className="tp-crew-top">
              <div className="tp-crew-avatar" aria-hidden="true">
                {m.ini}
              </div>
              <span className="tp-pill">{m.pill}</span>
            </div>
            <h3>{m.name}</h3>
            <p className="tp-crew-role">{m.role}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

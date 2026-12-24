import "./TeamSection.css";

const DIRECTORS = [
  {
    no: "01",
    ini: "SK",
    name: "S. Krishnan",
    bio: "Business strategy and market development: positioning, go-to-market plans and complex market dynamics.",
  },
  {
    no: "02",
    ini: "SS",
    name: "Dr. S. Subhashini",
    bio: "Organisational transformation and change management, with structured frameworks and hands-on implementation.",
  },
  {
    no: "03",
    ini: "SN",
    name: "Santharam Nayak",
    bio: "Operational excellence and process optimisation. 50+ transformation programmes across manufacturing, retail and services.",
  },
];

const CREW = [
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

export default function TeamSection() {
  return (
    <section id="team" className="tm-section">
      <div className="tm-sec">
        <div className="tm-hd">
          <p className="tm-eb">Meet the team</p>
          <h2>The people in the room.</h2>
          <p className="tm-in">
            CAs, CMAs, CSs and MBAs who lead every Kenspire engagement, hands-on
            from day one.
          </p>
        </div>

        <div className="tm-dg">
          {DIRECTORS.map((d) => (
            <article key={d.no} className="tm-dc">
              <div className="tm-lb">
                <span>Director</span>
                <span>{d.no}</span>
              </div>
              <div className="tm-big">{d.ini}</div>
              <h3>{d.name}</h3>
              <p className="tm-b">{d.bio}</p>
            </article>
          ))}
        </div>

        <div className="tm-mq">
          <div className="tm-row">
            {[...CREW, ...CREW].map((c, idx) => (
              <div key={`${c.name}-${idx}`} className="tm-chip">
                <span className="tm-av">{c.ini}</span>
                <div>
                  <b>{c.name}</b>
                  <span className="tm-sub">{c.role}</span>
                </div>
                <span className="tm-pill">{c.pill}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

import Link from "next/link";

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
  { name: "Kasturi", role: "Principal Consultant", pill: "CS · CMA" },
  { name: "Indrra Priyadarsini", role: "Delivery Head", pill: "CA" },
  { name: "Dhiraj Prasanna", role: "Consultant", pill: "ACCA" },
  {
    name: "Krishna Rajkumar",
    role: "Manager, Process Consulting",
    pill: "Process",
  },
  {
    name: "Pradeep Raj",
    role: "Deputy Manager, Mgmt Consulting",
    pill: "CMA",
  },
  { name: "Subikshaa", role: "Deputy Manager, Strategy", pill: "MBA" },
  { name: "Brejesh Paul", role: "Asst. Manager, Strategy", pill: "MBA" },
];

function avatarUri(initials: string) {
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 500'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='#39FF14' stop-opacity='.5'/><stop offset='.6' stop-color='#1E7A4F'/><stop offset='1' stop-color='#07140E'/></linearGradient></defs><rect width='400' height='500' fill='url(#g)'/><circle cx='200' cy='190' r='78' fill='#07140E' fill-opacity='.85'/><path d='M40 500c10-130 80-175 160-175s150 45 160 175z' fill='#07140E' fill-opacity='.85'/><text x='200' y='215' text-anchor='middle' font-family='Georgia,serif' font-weight='800' font-size='64' fill='#39FF14'>${initials}</text></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

export default function TeamSection() {
  return (
    <section className="home-team-section" id="team">
      <div className="home-team-hd">
        <div>
          <div className="home-team-ey">Meet the team</div>
          <h2>
            The people
            <br />
            in the <em>room.</em>
          </h2>
        </div>
        <p className="home-team-ld">
          CAs, CMAs, CSs and MBAs who lead every Kenspire engagement, hands-on
          from day one.
        </p>
      </div>

      <div className="home-team-wrap">
        <div className="home-team-dirs">
          {DIRECTORS.map((d) => (
            <div key={d.no} className="home-team-b" tabIndex={0}>
              <div className="home-team-ph">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img alt="" src={avatarUri(d.ini)} />
              </div>
              <div className="home-team-z home-team-lb">
                <span>Director</span>
                <b>{d.no}</b>
              </div>
              <div className="home-team-z home-team-ini">{d.ini}</div>
              <div className="home-team-z home-team-nm">{d.name}</div>
              <p className="home-team-z home-team-bio">{d.bio}</p>
            </div>
          ))}
        </div>

        <div className="home-team-crew">
          {CREW.map((c) => {
            const ini = c.name
              .split(" ")
              .map((w) => w[0])
              .join("")
              .slice(0, 2);
            return (
              <div key={c.name} className="home-team-b" tabIndex={0}>
                <div className="home-team-ph">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img alt="" src={avatarUri(ini)} />
                </div>
                <div className="home-team-z">
                  <div className="home-team-nm">{c.name}</div>
                  <div className="home-team-rl">{c.role}</div>
                </div>
                <span className="home-team-z home-team-pill">{c.pill}</span>
              </div>
            );
          })}

          <Link className="home-team-b home-team-join" href="#contact">
            <div>
              <small>Meet our people</small>
              <b>Meet the team</b>
            </div>
            <span>↗</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

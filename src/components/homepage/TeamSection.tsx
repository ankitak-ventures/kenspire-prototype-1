import "./TeamSection.css";

const LEADERSHIP = [
  {
    name: "Krishnan Sankaran",
    role: "Director",
    bio: "Business strategy and market development: positioning, go-to-market plans and complex market dynamics.",
    tag: "B.Com · FCA · ACMA · DISA",
    img: "/images/team/krishnan-sankaran.jpg",
    linkedin: "https://www.linkedin.com/in/krishnan-sankaran-14500431/",
  },
  {
    name: "Dr. Subhashini Krishnan",
    role: "Director",
    bio: "Organisational transformation and change management, with structured frameworks and hands-on implementation.",
    tag: "M.Com · FCMA · M.Phil · FIII · PhD",
    img: "/images/team/subhashini-krishnan.png",
    linkedin: "https://www.linkedin.com/in/dr-cma-subhashini-krishnan-16182431/",
  },
  {
    name: "Santharam Nayak",
    role: "Director",
    bio: "Operational excellence and process optimisation. 50+ transformation programmes across manufacturing, retail and services.",
    tag: "B.Com · FCA",
    img: "/images/team/santharam-nayak.png",
    linkedin: "https://www.linkedin.com/in/santharam-nayak-2303a4423/",
  },
];

const MEMBERS = [
  {
    name: "Kasturi T",
    role: "Principal Consultant",
    tag: "CS · CMA",
    img: "/images/team/kasturi-t.png",
    linkedin: "https://www.linkedin.com/in/kasturi-t-36289233/",
  },
  {
    name: "Indrra Priyadarsini",
    role: "Delivery Head",
    tag: "CA",
    img: "/images/team/indrra-priyadarsini.png",
    linkedin: "https://www.linkedin.com/in/indrra-priyadarsini-235477286/",
  },
  {
    name: "Dhiraj Prasanna",
    role: "Consultant",
    tag: "ACCA",
    img: "/images/team/dhiraj-prasanna.png",
    linkedin: "https://www.linkedin.com/in/dhirajprasanna/",
  },
  {
    name: "Krishna Raja Kumar",
    role: "Manager, Process Consulting",
    tag: "Process",
    img: "/images/team/krishna-raja-kumar.png",
    linkedin: "https://www.linkedin.com/in/krishna-raja-kumar-681268221/",
  },
  {
    name: "Subikshaa V.L",
    role: "Deputy Manager, Strategy Consulting",
    tag: "MBA",
    img: "/images/team/subikshaa-vl.png",
    linkedin: "https://www.linkedin.com/in/subikshaa-v-l-a25500248/",
  },
  {
    name: "Pradeep Raj",
    role: "Deputy Manager, Management Consulting",
    tag: "CMA",
    img: "/images/team/pradeep-raj.png",
    linkedin: "https://www.linkedin.com/in/pradeep-raj-0844441b2/",
  },
  {
    name: "Brejesh Paul",
    role: "Assistant Manager, Strategy Consulting",
    tag: "MBA",
    img: "/images/team/brejesh-paul.jpg",
    linkedin: "https://www.linkedin.com/in/brejeshpaul/",
  },
];

export default function TeamSection() {
  return (
    <section className="ks-team" id="team">
      <div className="ks-wrap">
        <p className="ks-eyebrow">Meet the team</p>
        <h2>The people in the room.</h2>
        <p className="ks-intro">
          CAs, CMAs, CSs and MBAs who lead every Kenspire engagement, hands-on
          from day one.
        </p>

        <h3>Leadership</h3>
        <div className="ks-grid ks-lead">
          {LEADERSHIP.map((d) => (
            <article key={d.name} className="ks-card">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={d.img} alt={d.name} loading="lazy" />
              <div className="ks-body">
                <h4>{d.name}</h4>
                <p>{d.role}</p>
                <p>{d.bio}</p>
                <span className="ks-tag">{d.tag}</span>
                <a
                  href={d.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${d.name} on LinkedIn`}
                >
                  LinkedIn ↗
                </a>
              </div>
            </article>
          ))}
        </div>

        <h3>Core Team</h3>
        <div className="ks-grid ks-members">
          {MEMBERS.map((m) => (
            <article key={m.name} className="ks-card">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={m.img} alt={m.name} loading="lazy" />
              <div className="ks-body">
                <h4>{m.name}</h4>
                <p>{m.role}</p>
                <span className="ks-tag">{m.tag}</span>
                <a
                  href={m.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${m.name} on LinkedIn`}
                >
                  LinkedIn ↗
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

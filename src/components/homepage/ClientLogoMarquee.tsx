import "./ClientLogoMarquee.css";

const CLIENT_LOGOS = [
  "AGTE.png",
  "ALAGAR.png",
  "APEX.png",
  "astratech.png",
  "Avlaan.png",
  "besmak.png",
  "calcimag.png",
  "chella.png",
  "cmg.png",
  "Concretia.png",
  "DLI-IT.png",
  "gee-gee-kay.png",
  "idhayam.png",
  "IndianFoods.png",
  "JEF.png",
  "kasthuribai.png",
  "MAC.png",
  "MAJESTIC.png",
  "meyiyo.png",
  "minister-white.png",
  "navio.png",
  "otto.png",
  "perfect_calibration.png",
  "pothys.png",
  "ramajayam.png",
  "rmj-chamber.png",
  "RV.png",
  "S-lon.png",
  "Shifa_Hospitals.png",
  "subam-papers.png",
  "thangamayil.png",
  "Trellis.png",
  "TRINITY.png",
  "venus.png",
  "YES.png",
];

function formatAlt(filename: string) {
  return filename
    .replace(/\.[^.]+$/, "")
    .replace(/[-_]+/g, " ");
}

export default function ClientLogoMarquee() {
  return (
    <section className="clm-section" aria-label="Our clients">
      <div className="clm-track-wrap">
        <div className="clm-track">
          {[0, 1].map((copy) =>
            CLIENT_LOGOS.map((file) => (
              <div key={`${copy}-${file}`} className="clm-item">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`/client-logos/${file}`}
                  alt={copy === 0 ? formatAlt(file) : ""}
                  aria-hidden={copy === 1}
                  className="clm-logo"
                />
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
}

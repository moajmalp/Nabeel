import { ME } from "./site";
const portals = ["MOHRE","GDRFA","ICA","Tasheel","Amer","E-Channel","DED","SEWA","Civil Defense","Municipality","Ministry of Labour","Immigration"];
const services = [
  ["Visa processing","Employment, residence and visit visas filed through MOHRE, GDRFA and ICA, with renewals tracked so nothing lapses."],
  ["Emirates ID and labor cards","Renewals scheduled ahead of expiry, so staff never work with an expired document."],
  ["Trade licenses and legal papers","Renewals, amendments and supporting documents prepared and submitted to DED."],
  ["Government liaison","One contact for Labour, Immigration, SEWA, Civil Defense and the Municipality."],
  ["Document control","Every incoming and outgoing paper logged, filed, distributed to the right department and archived."],
  ["Confidential records","Secure storage and backups under company procedure. Nothing leaves without a trace."],
];
const steps = [["Receive","Log every document on arrival."],["Verify","Check it against company and regulatory rules."],["Submit","File on Tasheel, Amer or E-Channel."],["Track","Follow each application to approval."],["Archive","Store, back up and record the result."]];
const jobs = [
  { when: "July 2023 to now", role: "Document Controller & Typist", org: "Special Typing HR Consulting Group, Abu Dhabi", pts: ["Control all incoming and outgoing documents with a clear filing and tracking system.","Process employment, residence and visit visas; renew visas, Emirates IDs and labor cards on time.","Handle trade license renewals and amendments; keep accurate records of every government transaction.","Maintain confidentiality, security and backups in line with company procedure."] },
  { when: "June 2022 to April 2023", role: "Arabic Department Head", org: "Billiards International School, Kerala", pts: ["Led the Arabic department and assigned work to teaching staff.","Tracked each student's progress and worked closely with parents.","Coordinated school events such as annual day and talents day."] },
  { when: "June 2021 to April 2022", role: "Arabic Teacher", org: "Twaiba School of Skills and Values, Kerala", pts: ["Taught Arabic from Grade 1 to Grade 10 with lesson plans built on curriculum goals.","Gave extra support to students who needed it."] },
];
const skills = ["Document management and control","Regulatory and compliance knowledge","PRO services","UAE labor law and immigration","Confidentiality and security","Data entry and typing","Organization and coordination","Archiving and backup","Report preparation","Deadline management","Record keeping","Communication"];
const stats = [["3+","years handling UAE government paperwork"],["12","authorities and portals worked with"],["4","languages, Arabic fluent"],["192","hours of community service"]];
const langs = [["Malayalam","Native"],["Arabic","Fluent"],["English","Fluent"],["Hindi","Fluent"]];
const wins = ["A grade at the State Wafy Festival for Arabic speech, story and report writing","Several college awards for Arabic speech and story writing","Certified SKSSF Trend basic trainer","Completed life skills and learn-to-learn training for exam and career guidance"];

export default function Home() {
  return (<>
    <header className="nav"><a href="#top" className="logo">Nabeel<i>.</i></a>
      <nav aria-label="Main"><a href="#services">Services</a><a href="#process">Process</a><a href="#experience">Experience</a><a href="#about">About</a><a className="btn sm" href="#contact">Get in touch</a></nav></header>
    <main id="top">
      <section className="hero wrap">
        <div className="hero-text">
          <p className="hello">Document Controller and PRO, Abu Dhabi</p>
          <h1>Paperwork filed right, approved on time.</h1>
          <p className="lead">I'm <b>Muhammed Nabeel</b>. I run visas, licenses and records for businesses in the UAE, so deadlines stay met and files stay clean.</p>
          <div className="cta"><a className="btn" href="#contact">Work with me</a><a className="btn ghost" href={`mailto:${ME.email}`}>Email me</a></div>
        </div>
        <figure className="card" aria-label="Portrait of Muhammed Nabeel">
          <div className="ph"><span>MN</span><img src="/nabeel.jpg" alt="Muhammed Nabeel, Document Controller and PRO" width="520" height="620" fetchPriority="high" /></div>
          <div className="tab">File: M. Nabeel</div>
          <div className="stamp" aria-hidden="true">Approved</div>
          <figcaption><b>Muhammed Nabeel</b><span>PRO and Document Controller</span></figcaption>
        </figure>
      </section>
      <div className="marquee" aria-label="Authorities and portals I work with"><div>{[...portals,...portals].map((p,i)=><span key={i}>{p}</span>)}</div></div>
      <section className="wrap stats">{stats.map(([n,t])=><div key={t}><strong>{n}</strong><p>{t}</p></div>)}</section>

      <section id="services" className="wrap sec"><h2>What I handle</h2>
        <div className="grid">{services.map(([t,d],i)=><article key={t} className={`tile t${i}`}><h3>{t}</h3><p>{d}</p></article>)}</div></section>

      <section id="process" className="band"><div className="wrap"><h2>How a document moves through my desk</h2>
        <ol className="steps">{steps.map(([t,d],i)=><li key={t}><span>{i+1}</span><h3>{t}</h3><p>{d}</p></li>)}</ol></div></section>

      <section id="experience" className="wrap sec"><h2>Experience</h2>
        <div className="tl">{jobs.map(j=><article key={j.role}><p className="when">{j.when}</p><div><h3>{j.role}</h3><p className="org">{j.org}</p><ul>{j.pts.map(p=><li key={p}>{p}</li>)}</ul></div></article>)}</div></section>

      <section id="about" className="wrap sec two">
        <div><h2>Skills</h2><ul className="chips">{skills.map(s=><li key={s}>{s}</li>)}</ul>
          <h2 className="mt">Languages</h2><ul className="langs">{langs.map(([l,v])=><li key={l}><b>{l}</b><span>{v}</span></li>)}</ul></div>
        <div><h2>Education</h2>
          <ul className="edu"><li><b>BA Sociology, 2019</b><span>University of Calicut, Kerala</span></li>
          <li><b>Post-Graduation in Islamic History (Wafy), 2020</b><span>Coordination of Islamic Colleges, Kerala</span></li>
          <li><b>Diploma in Functional Arabic, 2022</b><span>National Council for Promotion of Urdu Language</span></li></ul>
          <h2 className="mt">Achievements</h2><ul className="wins">{wins.map(w=><li key={w}>{w}</li>)}</ul></div></section>

      <section id="contact" className="contact"><div className="wrap">
        <h2>Need a document controller who knows the UAE system?</h2>
        <p>Based in Abu Dhabi. Fluent in Arabic and English. References available on request.</p>
        <div className="cta"><a className="btn light" href={`mailto:${ME.email}`}>{ME.email}</a><a className="btn ghost-l" href={`tel:${ME.phone}`}>{ME.phoneShow}</a><a className="btn ghost-l" href={`https://wa.me/${ME.phone.replace("+","")}`}>WhatsApp</a></div>
      </div></section>
    </main>
    <footer className="wrap foot">© {new Date().getFullYear()} Muhammed Nabeel, Abu Dhabi, UAE</footer>
  </>);
}

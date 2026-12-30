import WhatIDo from "../components/home/WhatIDo";
import SiteHeader from "../components/site/SiteHeader";

const selectedWork = [
  {
    href: "/work/creator-campaign",
    src: "/work/campaign-stills.jpg",
    alt: "Four frames from a fashion creator campaign",
    label: "CREATOR CAMPAIGN",
    meta: "CREATOR STRATEGY / SOURCING",
    wide: true,
  },
  {
    href: "/work/haircare-ugc-campaign",
    src: "/work/haircare-shoot-02.jpg",
    alt: "Behind the scenes of a premium haircare content shoot",
    label: "PREMIUM HAIRCARE UGC",
    meta: "CONTENT / PRODUCTION",
    wide: false,
  },
  {
    href: "/work/afia",
    src: "/work/textiles/textile-22.jpg",
    alt: "Textile sample from the AFIA research archive",
    label: "AFIA",
    meta: "RESEARCH / BRAND",
    wide: false,
  },
];

const experience = [
  { role: "Account Executive, AI Augmentation", org: "Noise Media Group", dates: "2026 - 2027" },
  { role: "Freelance Digital Marketing", org: "Buttah London", dates: "2026 - NOW" },
  { role: "AI Research & Data Analyst", org: "Sensational-AI", dates: "2024 - 2025" },
  { role: "Marketing & Community", org: "Radical Readers", dates: "2020 - 2025" },
];

const numbers = [
  { figure: "3.2x", label: "QUALIFIED B2B LEADS" },
  { figure: "42%", label: "NEWSLETTER OPEN RATE" },
  { figure: "40%", label: "WEEKLY PARTICIPATION" },
  { figure: "15%", label: "COHORT INTAKE" },
];

export default function Home() {
  return (
    <>
      <SiteHeader />

      <main>
        <section className="hero" id="top">
          <p className="caps">LONDON / AVAILABLE FOR FREELANCE / NEW YORK FROM 2027</p>
          <h1 className="head">CREATOR MARKETING<br />AND AI AUGMENTATION.</h1>
          <p className="hero__fine fineprint">Account Executive for AI augmentation at Noise Media Group, freelance digital marketer for Buttah London. Campaigns, paid media and the systems that run them.</p>
        </section>

        <hr className="divider" />

        <section className="workstrip" id="work">
          <div className="workstrip__heading">
            <p className="caps">SELECTED WORK</p>
            <a className="caps" href="/work">ALL CASE STUDIES &rarr;</a>
          </div>
          <div className="workstrip__grid">
            {selectedWork.map((item) => (
              <a className={`workstrip__item${item.wide ? " workstrip__item--wide" : ""}`} href={item.href} key={item.href}>
                <img src={item.src} alt={item.alt} width={1440} height={item.wide ? 530 : 1080} loading="lazy" />
                <span className="workstrip__label">
                  <span className="caps">{item.label}</span>
                  <span className="caps workstrip__meta">{item.meta}</span>
                </span>
              </a>
            ))}
          </div>
        </section>

        <hr className="divider" />

        <section className="about" id="about">
          <h2 className="head">ABOUT ME</h2>
          <p className="about__strap caps">TECHNICAL DEPTH. COMMERCIAL INSTINCT. ONE JOINED-UP VIEW.</p>
          <div className="about__fine fineprint">
            <p>I grew up in New York and now work across New York and London. I started in software development and moved into marketing, where the product and the consumer finally met.</p>
            <p>That combination shapes how I work: I understand what needs to be built, how it should reach people and what commercial success should look like.</p>
            <p>Today I work across campaign strategy, paid media, creator partnerships, production, research, development and AI-enabled operations. Different disciplines, one joined-up view of how brands earn attention and grow.</p>
          </div>
        </section>

        <hr className="divider" />

        <section className="facts" id="facts">
          <h2 className="head">THE FACTS.</h2>
          <div className="facts__grid">
            <div className="facts__col">
              <p className="caps">EXPERIENCE</p>
              <ul className="facts__list">
                {experience.map((item) => (
                  <li key={item.role}>
                    <span className="facts__role">{item.role}</span>
                    <span className="facts__org">{item.org}</span>
                    <span className="caps facts__dates">{item.dates}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="facts__col">
              <p className="caps">NUMBERS</p>
              <dl className="facts__numbers">
                {numbers.map((item) => (
                  <div key={item.label}>
                    <dt>{item.figure}</dt>
                    <dd className="caps">{item.label}</dd>
                  </div>
                ))}
              </dl>
              <p className="caps facts__sub">EDUCATION</p>
              <p className="facts__edu">BA Psychology, 2:1 &mdash; Richmond American University London, 2021-2025</p>
            </div>
          </div>
          <p className="facts__cv caps">FULL CV AVAILABLE ON REQUEST</p>
        </section>

        <hr className="divider" />

        <WhatIDo />

        <hr className="divider" />

        <section className="afia-note" id="afia">
          <p className="caps">ALSO IN PROGRESS</p>
          <p className="afia-note__line">AFIA began with a question rooted in my Ghanaian heritage: how can African textile knowledge shape a contemporary product and brand system from the inside out, rather than being applied as surface decoration?</p>
          <a className="afia-note__link caps" href="/work/afia">READ THE AFIA STUDY &rarr;</a>
        </section>

        <hr className="divider" />

        <section className="contact" id="contact">
          <h2 className="head">WHAT DOES YOUR BRAND<br />NEED NEXT?</h2>
          <p className="contact__fine fineprint">Have a product to build, a campaign to improve or an ambitious problem that sits somewhere between the two? Let's talk.</p>
          <p className="references-note caps">REFERENCES FROM ACROSS LONDON AND NEW YORK ARE AVAILABLE ON REQUEST.</p>
          <div className="contact__links">
            <a href="mailto:obenewa@obenewa.co.uk">EMAIL ME</a>
            <a href="https://www.linkedin.com/in/obenewa" target="_blank" rel="noreferrer">LINKEDIN</a>
          </div>
          <span className="contact__sign" aria-hidden="true">obenewa xx</span>
        </section>
      </main>

      <footer>
        <span>&copy; 2026 OBENEWA ADU</span>
        <span>MARKETING / PAID MEDIA / DEVELOPMENT</span>
        <a href="#top">BACK TO TOP</a>
      </footer>
    </>
  );
}

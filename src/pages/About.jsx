import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import PageIntro from "../components/shared/PageIntro";
import Reveal from "../components/shared/Reveal";
import { experience } from "../data/experience";
import { usePageMeta } from "../components/shared/usePageMeta";

const values = [
  {
    number: "01",
    title: "Purpose before polish",
    description:
      "A good-looking interface only matters when it solves the right problem. The work starts with understanding what needs to be better.",
  },
  {
    number: "02",
    title: "Clarity in the details",
    description:
      "Good software should feel understandable - in how it looks, how it behaves, and how it's built underneath.",
  },
  {
    number: "03",
    title: "Built with care",
    description:
      "The goal is not just to ship something, but to make deliberate choices that hold up as the product grows.",
  },
];

export default function About() {
  usePageMeta({
    title: "About - Travisse Technologies",
    description:
      "About Travisse Technologies and Olaoluwa Lawal - a software developer building purposeful digital products in Lagos, Nigeria.",
  });

  return (
    <main className="page-main">
      <PageIntro
        eyebrow="About the studio"
        title={<>Built with curiosity,<br /><span className="serif">driven by purpose.</span></>}
        description="Travisse Technologies is an independent software studio focused on building useful digital products through thoughtful design and practical engineering."
        backgroundImage="/assets/about-hero-architecture.jpg"
      />

      <section className="section about-story-section">
        <div className="about-story-media" aria-hidden="true">
          <img
            src="/assets/about-story-structure.jpg"
            alt=""
            width="1600"
            height="1067"
            loading="lazy"
            decoding="async"
          />
        </div>
        <div className="container">
          <div className="about-layout">
            <Reveal className="about-layout-left">
              <div className="about-portrait-frame">
                <img
                  src="/assets/about-workspace.jpg"
                  alt="Moody, minimalist workspace with a laptop and coffee by a window"
                  width="1600"
                  height="1067"
                  loading="lazy"
                  decoding="async"
                />
                <div className="about-portrait-meta">
                  <p className="name">Olaoluwa Lawal</p>
                  <p className="role">Software Developer / Founder, Travisse Technologies</p>
                </div>
              </div>
            </Reveal>

            <div className="about-layout-right">
              <Reveal>
                <p className="lead">
                  I'm a software developer based in Lagos, Nigeria, building digital products that
                  balance thoughtful design with solid engineering.
                </p>
              </Reveal>
              <Reveal delay={0.05}>
                <p>
                  My work spans the full process of making a product - understanding the problem,
                  shaping the interface, writing the code, and refining the details until it feels
                  right. I'm most interested in software that is genuinely useful: tools that make
                  work easier, experiences that feel clear, and products that are built with care.
                </p>
              </Reveal>
              <Reveal delay={0.1}>
                <p>
                  Travisse Technologies is the studio name for that practice. It's a small,
                  hands-on setup, which means the thinking and the building stay close. That
                  closeness matters - it keeps decisions intentional and the work honest.
                </p>
              </Reveal>

              <Reveal delay={0.15}>
                <div className="about-detail-block">
                  <h3>What I work with</h3>
                  <ul>
                    <li>Frontend development with React, Next.js, and TypeScript</li>
                    <li>Backend systems with Node.js, Express, and REST APIs</li>
                    <li>Data with PostgreSQL, MongoDB, Prisma, and Supabase</li>
                    <li>Interface design with a focus on clarity and usability</li>
                  </ul>
                </div>
              </Reveal>

              <Reveal delay={0.2}>
                <div className="about-detail-block">
                  <h3>Currently</h3>
                  <ul>
                    <li>Available for selected freelance projects and collaborations</li>
                    <li>Building and refining full-stack web products</li>
                    <li>Based in Lagos, Nigeria - working remotely</li>
                  </ul>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-border-top" aria-labelledby="philosophy">
        <div className="container">
          <div className="section-header">
            <div className="section-header-left">
              <Reveal>
                <p className="eyebrow eyebrow-line">
                  <span className="section-index">01 /</span> Principles
                </p>
              </Reveal>
              <Reveal delay={0.05}>
                <h2 className="section-title" id="philosophy">
                  A few things I <span className="serif">believe in.</span>
                </h2>
              </Reveal>
            </div>
            <Reveal delay={0.1}>
              <p className="section-lead">
                The standards that guide how I approach product and engineering work.
              </p>
            </Reveal>
          </div>

          <div className="philosophy-grid">
            {values.map((item, index) => (
              <Reveal key={item.number} delay={index * 0.06}>
                <article className="philosophy-card">
                  <span className="num">{item.number}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-border-top" aria-labelledby="about-experience">
        <div className="container">
          <div className="section-header">
            <div className="section-header-left">
              <Reveal>
                <p className="eyebrow eyebrow-line">
                  <span className="section-index">02 /</span> Experience
                </p>
              </Reveal>
              <Reveal delay={0.05}>
                <h2 className="section-title" id="about-experience">
                  Experience shaped by <span className="serif">building.</span>
                </h2>
              </Reveal>
            </div>
            <Reveal delay={0.1}>
              <p className="section-lead">
                Hands-on experience across product development, teaching, and software engineering.
              </p>
            </Reveal>
          </div>

          <div className="experience-list">
            {experience.map((item, index) => (
              <Reveal key={item.id} delay={index * 0.05}>
                <div className="experience-row">
                  <p className="experience-period">{item.period}</p>
                  <div className="experience-role">
                    <h3>{item.role}</h3>
                    <p className="org">
                      {item.company}
                      {item.previousName ? ` (formerly ${item.previousName})` : ""}
                    </p>
                  </div>
                  <p className="experience-desc">{item.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="container">
          <div className="cta-band-inner">
            <div>
              <Reveal>
                <p className="eyebrow eyebrow-line">Let's work together</p>
              </Reveal>
              <Reveal delay={0.05}>
                <h2 className="section-title">
                  Got a project in <span className="serif">mind?</span>
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p>
                  I'm open to selected freelance work, collaborations, and interesting product ideas.
                </p>
              </Reveal>
            </div>
            <Reveal delay={0.15} className="cta-band-actions">
              <Link to="/contact" className="btn-primary">
                Get in touch <ArrowUpRight size={16} />
              </Link>
              <a href="mailto:olaoluwalawa011@gmail.com" className="text-link">
                olaoluwalawa011@gmail.com
              </a>
            </Reveal>
          </div>
        </div>
      </section>
    </main>
  );
}

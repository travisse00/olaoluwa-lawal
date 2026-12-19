import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import Reveal from "../components/shared/Reveal";
import { projects } from "../data/projects";
import { experience } from "../data/experience";
import { usePageMeta } from "../components/shared/usePageMeta";

const capabilities = [
  {
    number: "01",
    title: "Web applications",
    description: "Full-stack products built around real workflows, from interface to data layer.",
    tags: ["React", "Next.js", "Node.js"],
  },
  {
    number: "02",
    title: "Product engineering",
    description: "Reliable systems, APIs, and application architecture that can grow with the product.",
    tags: ["APIs", "Databases", "Auth"],
  },
  {
    number: "03",
    title: "Interface design",
    description: "Clear, considered interfaces that make complex product behaviour feel straightforward.",
    tags: ["UI/UX", "Design systems", "Prototyping"],
  },
];

export default function Home() {
  const reduce = useReducedMotion();
  const selected = projects.slice(0, 4);

  usePageMeta({
    title: "Travisse Technologies - Building purposeful digital products",
    description:
      "Independent software studio designing and engineering thoughtful web products, from concept to working software.",
  });

  return (
    <main className="page-main">
      <section className="hero">
        <div className="hero-media" aria-hidden="true">
          <img
            src="/assets/hero-architecture.jpg"
            alt=""
            width="1800"
            height="1200"
            fetchPriority="high"
            decoding="async"
          />
        </div>
        <div className="container">
          <div className="hero-top">
            <Reveal>
              <p className="hero-status">
                <span className="status-dot" aria-hidden="true" />
                Available for selected projects
              </p>
            </Reveal>
            <Reveal delay={0.05}>
              <p className="hero-location">Lagos, Nigeria</p>
            </Reveal>
          </div>

          <div className="hero-heading">
            <motion.h1
              className="hero-title"
              initial={{ opacity: 0, y: reduce ? 0 : 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduce ? 0 : 0.9, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="line">Building digital</span>
              <span className="line indent">
                products with <span className="serif">purpose.</span>
              </span>
            </motion.h1>
          </div>

          <div className="hero-bottom">
            <Reveal delay={0.15}>
              <p className="hero-intro">
                Travisse Technologies is an independent software studio designing and engineering
                thoughtful web products - from concept to working software.
              </p>
            </Reveal>

            <Reveal delay={0.2} className="hero-actions">
              <Link to="/projects" className="btn-primary">
                View projects <ArrowUpRight size={16} />
              </Link>
              <Link to="/about" className="text-link">
                About the studio <ArrowUpRight size={15} />
              </Link>
            </Reveal>

            <div className="hero-scroll" aria-hidden="true">
              <span className="hero-scroll-line" />
              <span>Scroll</span>
              <ArrowDown size={14} />
            </div>
          </div>
        </div>
      </section>

      <section className="intro-band">
        <div className="container">
          <div className="intro-band-grid">
            <Reveal>
              <p className="eyebrow eyebrow-line" style={{ marginBottom: 24 }}>The approach</p>
              <h2>
                Good software should be useful, clear, and <span className="serif">built to last.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1} className="intro-band-right">
              <p>
                Every project is an opportunity to solve a real problem with care - combining
                considered design, practical engineering, and attention to the details people
                actually feel.
              </p>
              <Link to="/contact" className="text-link">
                Start a conversation <ArrowUpRight size={15} />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="selected-work">
        <div className="container">
          <div className="section-header">
            <div className="section-header-left">
              <Reveal>
                <p className="eyebrow eyebrow-line">
                  <span className="section-index">01 /</span> Selected work
                </p>
              </Reveal>
              <Reveal delay={0.05}>
                <h2 className="section-title" id="selected-work">
                  Projects built to <span className="serif">matter.</span>
                </h2>
              </Reveal>
            </div>
            <Reveal delay={0.1}>
              <p className="section-lead">
                A selection of recent product builds across marketplaces, analytics, and web
                applications.
              </p>
            </Reveal>
          </div>

          <div className="project-list">
            {selected.map((project, index) => (
              <Reveal key={project.slug} delay={index * 0.04}>
                <article className="project-row">
                  <div className="project-index">{String(index + 1).padStart(2, "0")}</div>

                  <div className="project-name-wrap">
                    <div className="project-row-meta">
                      <span className="project-type">{project.type}</span>
                      <span className="project-status">{project.status}</span>
                    </div>
                    <h3 className="project-name">
                      <Link to={`/projects/${project.slug}`}>{project.title}</Link>
                    </h3>
                    <div className="project-tags">
                      {project.technologies.slice(0, 4).map((tech) => (
                        <span key={tech}>{tech}</span>
                      ))}
                    </div>
                  </div>

                  <div className="project-desc-col">
                    <p className="project-desc">{project.shortDescription}</p>
                    <div className="project-links">
                      <Link to={`/projects/${project.slug}`} className="arrow-link">
                        Case study <ArrowUpRight size={14} />
                      </Link>
                      {project.liveUrl && (
                        <a href={project.liveUrl} target="_blank" rel="noreferrer" className="arrow-link">
                          Live site <ArrowUpRight size={14} />
                        </a>
                      )}
                    </div>
                  </div>

                  <div className="project-arrow">
                    <Link to={`/projects/${project.slug}`} aria-label={`Open ${project.title}`}>
                      <ArrowUpRight size={20} />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <div className="section-footer-link">
            <Link to="/projects" className="text-link">
              View all projects <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      <section className="section section-border-top" aria-labelledby="about-preview">
        <div className="container">
          <div className="about-preview-grid">
            <div className="about-preview-left">
              <Reveal>
                <p className="eyebrow eyebrow-line">
                  <span className="section-index">02 /</span> About
                </p>
              </Reveal>
              <Reveal delay={0.05}>
                <h2 className="section-title" id="about-preview">
                  A small studio with a <span className="serif">hands-on</span> approach.
                </h2>
              </Reveal>
            </div>

            <div className="about-preview-right">
              <Reveal delay={0.1}>
                <p>
                  Travisse Technologies is the independent practice of Lawal Olaoluwa - a software
                  developer focused on building digital products that are useful, well-crafted, and
                  technically sound.
                </p>
              </Reveal>
              <Reveal delay={0.15}>
                <p>
                  The work sits at the intersection of product thinking, interface design, and
                  engineering. Whether it's a marketplace, a dashboard, or a business tool, the goal
                  is the same: make something that works well and feels considered.
                </p>
              </Reveal>
              <Reveal delay={0.2}>
                <Link to="/about" className="text-link">
                  More about the studio <ArrowUpRight size={15} />
                </Link>
                <div className="about-signature">
                  <span className="about-signature-mark">TT</span>
                  <span className="about-signature-meta">
                    Travisse Technologies
                    <br />
                    Lagos, Nigeria
                  </span>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-border-top section-capabilities" aria-labelledby="capabilities">
        <div className="capabilities-media" aria-hidden="true">
          <img
            src="/assets/capabilities-infra.jpg"
            alt=""
            width="1600"
            height="1067"
            loading="lazy"
            decoding="async"
          />
        </div>
        <div className="container">
          <div className="section-header">
            <div className="section-header-left">
              <Reveal>
                <p className="eyebrow eyebrow-line">
                  <span className="section-index">03 /</span> Capabilities
                </p>
              </Reveal>
              <Reveal delay={0.05}>
                <h2 className="section-title" id="capabilities">
                  From idea to <span className="serif">working product.</span>
                </h2>
              </Reveal>
            </div>
            <Reveal delay={0.1}>
              <p className="section-lead">
                A focused set of skills for designing and building useful digital experiences.
              </p>
            </Reveal>
          </div>

          <div className="capability-list">
            {capabilities.map((item, index) => (
              <Reveal key={item.number} delay={index * 0.05}>
                <div className="capability-row">
                  <span className="capability-num">{item.number}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <div className="capability-tags">
                    {item.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-border-top" aria-labelledby="experience">
        <div className="container">
          <div className="section-header">
            <div className="section-header-left">
              <Reveal>
                <p className="eyebrow eyebrow-line">
                  <span className="section-index">04 /</span> Experience
                </p>
              </Reveal>
              <Reveal delay={0.05}>
                <h2 className="section-title" id="experience">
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
                <p className="eyebrow eyebrow-line">Have an idea?</p>
              </Reveal>
              <Reveal delay={0.05}>
                <h2 className="section-title">
                  Let's build something <span className="serif">worth using.</span>
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p>
                  Have a product, idea, or problem that needs thoughtful execution? Let's talk.
                </p>
              </Reveal>
            </div>
            <Reveal delay={0.15} className="cta-band-actions">
              <Link to="/contact" className="btn-primary">
                Start a project <ArrowUpRight size={16} />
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

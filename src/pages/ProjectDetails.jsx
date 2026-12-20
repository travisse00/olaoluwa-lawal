import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, ExternalLink, Github } from "lucide-react";
import { projects } from "../data/projects";
import Reveal from "../components/shared/Reveal";
import NotFound from "./NotFound";
import { usePageMeta } from "../components/shared/usePageMeta";

export default function ProjectDetails() {
  const { slug } = useParams();
  const index = projects.findIndex((item) => item.slug === slug);
  const project = projects[index];

  usePageMeta({
    title: project ? `${project.title} - Travisse Technologies` : "Project - Travisse Technologies",
    description: project?.shortDescription || "Project details from Travisse Technologies.",
  });

  if (!project) return <NotFound />;

  const next = projects[(index + 1) % projects.length];

  return (
    <main className="page-main">
      <section className="detail-hero">
        <div className="container">
          <Link to="/projects" className="detail-back">
            <ArrowLeft size={14} /> Back to projects
          </Link>

          <div className="detail-hero-grid">
            <Reveal>
              <div>
                <p className="eyebrow eyebrow-line">{project.type}</p>
                <h1 className="detail-title">
                  {project.title}
                  <span>.</span>
                </h1>
                <p className="detail-lead">{project.description}</p>
                <div className="detail-meta">
                  <span className="meta-pill accent">{project.status}</span>
                  {project.technologies.slice(0, 6).map((tech) => (
                    <span className="meta-pill" key={tech}>{tech}</span>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="detail-hero-actions">
              {project.liveUrl && (
                <a href={project.liveUrl} target="_blank" rel="noreferrer" className="btn-primary">
                  Visit live site <ExternalLink size={16} />
                </a>
              )}
              {project.repoUrl && (
                <a href={project.repoUrl} target="_blank" rel="noreferrer" className="text-link">
                  View source code <Github size={15} />
                </a>
              )}
            </Reveal>
          </div>

          <Reveal delay={0.15}>
            <div className="detail-visual" aria-hidden="true">
              <div className="big-type">{project.title}</div>
              <div className="visual-caption">Project overview / {String(index + 1).padStart(2, "0")}</div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="detail-content">
        <div className="container">
          <Reveal>
            <div className="detail-two-col">
              <div className="detail-col-label">
                <p className="eyebrow eyebrow-line">The problem</p>
                <h2>What needed <span className="serif">solving.</span></h2>
              </div>
              <div className="detail-col-body">
                <p>{project.problem}</p>
              </div>
            </div>
          </Reveal>

          <Reveal>
            <div className="detail-two-col">
              <div className="detail-col-label">
                <p className="eyebrow eyebrow-line">The approach</p>
                <h2>How it was <span className="serif">built.</span></h2>
              </div>
              <div className="detail-col-body">
                <p>{project.solution}</p>
              </div>
            </div>
          </Reveal>

          <Reveal>
            <div className="detail-two-col">
              <div className="detail-col-label">
                <p className="eyebrow eyebrow-line">Key features</p>
                <h2>What it <span className="serif">does.</span></h2>
              </div>
              <div className="detail-col-body">
                <ul className="detail-list">
                  {project.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>

          <Reveal>
            <div className="detail-two-col">
              <div className="detail-col-label">
                <p className="eyebrow eyebrow-line">Under the hood</p>
                <h2>Technical <span className="serif">decisions.</span></h2>
              </div>
              <div className="detail-col-body">
                <ul className="detail-list">
                  {project.implementation.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>

          <Reveal>
            <div className="detail-next">
              <div>
                <span className="next-label">Next project</span>
                <h3>
                  <Link to={`/projects/${next.slug}`}>{next.title}</Link>
                </h3>
              </div>
              <Link to={`/projects/${next.slug}`} className="btn-primary">
                View project <ArrowUpRight size={16} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}

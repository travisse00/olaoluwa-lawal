import { Link, useParams, Navigate } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, ExternalLink, Github } from "lucide-react";
import { projects } from "../data/projects";
import Reveal from "../components/shared/Reveal";

export default function ProjectDetails() {
  const { slug } = useParams();
  const project = projects.find((item) => item.slug === slug);

  if (!project) return <Navigate to="/work" replace />;

  const currentIndex = projects.indexOf(project);
  const next = projects[(currentIndex + 1) % projects.length];
  const visualThemes = ["dark", "sand", "blue", "olive", "rose"];
  const theme = visualThemes[currentIndex % visualThemes.length];

  return (
    <main className="inner-page section-wrap project-detail-page">
      <Link to="/work" className="back-link"><ArrowLeft size={15} /> BACK TO WORK</Link>

      <div className="detail-heading">
        <span className="eyebrow">{project.type} / {project.status}</span>
        <h1>{project.title}<span>.</span></h1>
        <p>{project.description}</p>
        <div className="tag-list">
          {project.technologies.map((technology) => <span key={technology}>{technology}</span>)}
        </div>
        <div className="detail-actions">
          {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noreferrer" className="text-link">Visit live project <ExternalLink size={16} /></a>}
          {project.repoUrl && <a href={project.repoUrl} target="_blank" rel="noreferrer" className="text-link">View source code <Github size={16} /></a>}
        </div>
      </div>

      <div className={`detail-hero project-${theme}`}>
        <div className="detail-hero-mark">{project.title}</div>
        <span>PROJECT OVERVIEW / {String(currentIndex + 1).padStart(2, "0")}</span>
      </div>

      <div className="detail-content">
        <Reveal>
          <div><span className="eyebrow">THE PROBLEM</span><h2>The challenge<br /><em>to solve.</em></h2></div>
          <p>{project.problem}</p>
        </Reveal>
        <Reveal>
          <div><span className="eyebrow">THE SOLUTION</span><h2>Turning ideas<br /><em>into software.</em></h2></div>
          <p>{project.solution}</p>
        </Reveal>
      </div>

      <Reveal>
        <section className="detail-list-section">
          <span className="eyebrow">CORE FEATURES</span>
          <h2>What it <em>does.</em></h2>
          <ul className="detail-feature-list">
            {project.features.map((feature, index) => (
              <li key={feature}><span>{String(index + 1).padStart(2, "0")}</span>{feature}</li>
            ))}
          </ul>
        </section>
      </Reveal>

      <Reveal>
        <section className="detail-list-section implementation-section">
          <span className="eyebrow">UNDER THE HOOD</span>
          <h2>How it was <em>implemented.</em></h2>
          <ul className="implementation-list">
            {project.implementation.map((item, index) => (
              <li key={item}><span>{String(index + 1).padStart(2, "0")}</span><p>{item}</p></li>
            ))}
          </ul>
        </section>
      </Reveal>

      <Link to={`/work/${next.slug}`} className="next-project">
        <span className="eyebrow">NEXT PROJECT</span>
        <strong>{next.title} <ArrowUpRight /></strong>
      </Link>
    </main>
  );
}

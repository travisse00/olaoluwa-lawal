import { ArrowUpRight, Github, Globe } from "lucide-react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";

export default function ProjectCard({ project, index = 0, featured = false }) {
  const reduce = useReducedMotion();
  const technologies = project.technologies || [];

  return (
    <motion.article
      className={`project-card ${featured ? "is-featured" : ""}`}
      initial={{ opacity: 0, y: reduce ? 0 : 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ delay: reduce ? 0 : index * 0.06, duration: reduce ? 0 : 0.65, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link to={`/projects/${project.slug}`} className="project-card-visual" aria-label={`View ${project.title} details`}>
        <div className="project-card-visual-top">
          <span className="idx">{String(index + 1).padStart(2, "0")} / {project.type}</span>
          <ArrowUpRight size={20} className="open-icon" />
        </div>
        <div className="project-card-mock" aria-hidden="true">
          <div className="mock-bar">
            <i /><i /><i />
            <span>{project.slug}.app</span>
          </div>
          <div className="mock-body">
            <div className="mock-kicker">{project.type}</div>
            <div className="mock-title">{project.title}</div>
            <div className="mock-lines">
              <span />
              <span />
              <span />
            </div>
            <div className="mock-blocks">
              <span />
              <span />
              <span />
            </div>
          </div>
        </div>
        <span className="visual-label">{project.status}</span>
      </Link>

      <div className="project-card-body">
        <div className="project-card-meta">
          <div>
            <span className="type">{project.type}</span>
            <h3>
              <Link to={`/projects/${project.slug}`}>{project.title}</Link>
            </h3>
          </div>
          <span className="status">{project.status}</span>
        </div>

        <p className="project-card-desc">{project.shortDescription}</p>

        <div className="tag-list">
          {technologies.slice(0, 4).map((tech) => (
            <span key={tech}>{tech}</span>
          ))}
        </div>

        <div className="project-card-actions">
          <Link to={`/projects/${project.slug}`} className="arrow-link">
            View project <ArrowUpRight size={14} />
          </Link>
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noreferrer" className="arrow-link">
              <Globe size={13} /> Live
            </a>
          )}
          {project.repoUrl && (
            <a href={project.repoUrl} target="_blank" rel="noreferrer" className="arrow-link">
              <Github size={13} /> Source
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

import { ArrowUpRight, Github, Globe } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";

const visualThemes = ["dark", "sand", "blue", "olive", "rose"];

export default function ProjectCard({ project, index = 0 }) {
  const theme = visualThemes[index % visualThemes.length];
  const technologies = project.technologies ?? [];

  return (
    <motion.article
      className={`project-card project-${theme}`}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ delay: index * 0.07, duration: 0.65 }}
    >
      <Link
        to={`/work/${project.slug}`}
        className="project-visual"
        aria-label={`View ${project.title} case study`}
      >
        <div className="visual-top">
          <span>{String(index + 1).padStart(2, "0")} / SELECTED WORK</span>
          <ArrowUpRight size={19} />
        </div>
        <div className="mock-window">
          <div className="mock-bar">
            <i /><i /><i />
            <span>{project.slug}.app</span>
          </div>
          <div className="mock-content">
            <div className="mock-dashboard-title">
              {project.title}
              <span>{project.type}</span>
            </div>
            <div className="mock-stats"><i /><i /><i /></div>
            <div className="mock-chart"><span /><span /><span /><span /><span /><span /><span /></div>
          </div>
        </div>
        <span className="visual-index">{String(index + 1).padStart(2, "0")}</span>
      </Link>

      <div className="project-meta">
        <div>
          <span className="eyebrow">{project.type}</span>
          <h3>{project.title}</h3>
        </div>
        <span className="project-year">{project.status}</span>
      </div>
      <p>{project.shortDescription}</p>
      <div className="tag-list">
        {technologies.slice(0, 4).map((technology) => (
          <span key={technology}>{technology}</span>
        ))}
      </div>
      <div className="project-card-links">
        {project.liveUrl && (
          <a href={project.liveUrl} target="_blank" rel="noreferrer" aria-label={`${project.title} live website`}>
            <Globe size={14} /> Live site
          </a>
        )}
        {project.repoUrl && (
          <a href={project.repoUrl} target="_blank" rel="noreferrer" aria-label={`${project.title} source code`}>
            <Github size={14} /> Source
          </a>
        )}
      </div>
    </motion.article>
  );
}

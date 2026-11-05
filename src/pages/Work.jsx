import { useState } from "react";
import PageIntro from "../components/shared/PageIntro";
import ProjectCard from "../components/projects/ProjectCard";
import { projects } from "../data/projects";

export default function Work() {
  const [filter, setFilter] = useState("All");
  const filters = ["All", "Full-Stack", "Frontend"];
  const filtered = projects.filter((project) => {
    if (filter === "All") return true;
    if (filter === "Frontend") return project.type.toLowerCase().includes("frontend");
    return project.type.toLowerCase().includes("full-stack") || project.type.toLowerCase().includes("mern");
  });

  return (
    <main className="inner-page section-wrap">
      <PageIntro
        eyebrow="SELECTED WORK / 03"
        title={<>A collection of<br /><em>things we've built.</em></>}
        description="A selection of products, platforms and experiments. Each one is an opportunity to solve a problem and learn something worth carrying forward."
      />
      <div className="filter-bar" role="group" aria-label="Filter projects">
        {filters.map((item) => (
          <button key={item} onClick={() => setFilter(item)} className={filter === item ? "filter active" : "filter"}>{item}</button>
        ))}
      </div>
      <div className="project-grid work-grid">
        {filtered.map((project, index) => <ProjectCard key={project.slug} project={project} index={index} />)}
      </div>
    </main>
  );
}

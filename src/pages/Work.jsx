import { useMemo, useState } from "react";
import PageIntro from "../components/shared/PageIntro";
import ProjectCard from "../components/projects/ProjectCard";
import { projects } from "../data/projects";
import { usePageMeta } from "../components/shared/usePageMeta";

const filters = ["All", "Full-Stack", "Frontend"];

function matchesFilter(project, filter) {
  if (filter === "All") return true;
  const type = (project.type || "").toLowerCase();
  if (filter === "Frontend") return type.includes("frontend");
  if (filter === "Full-Stack") return type.includes("full-stack") || type.includes("mern");
  return true;
}

export default function Work() {
  const [filter, setFilter] = useState("All");
  usePageMeta({
    title: "Projects - Travisse Technologies",
    description: "Selected web and software projects built by Travisse Technologies, including full-stack and frontend applications.",
  });

  const filtered = useMemo(
    () => projects.filter((project) => matchesFilter(project, filter)),
    [filter]
  );

  const featuredSlugs = new Set(["gigflow", "tradevault"]);

  return (
    <main className="page-main">
      <PageIntro
        eyebrow="Selected work"
        title={<>Things I've <span className="serif">built.</span></>}
        description="A collection of products and applications built across full-stack and frontend development - each one a real problem, thoughtfully worked through."
      />

      <section className="section">
        <div className="container">
          <div className="filter-bar" aria-label="Project filters">
            {filters.map((item) => (
              <button
                key={item}
                type="button"
                className={`filter-btn ${filter === item ? "active" : ""}`}
                onClick={() => setFilter(item)}
                aria-pressed={filter === item}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="projects-grid">
            {filtered.map((project, index) => (
              <ProjectCard
                key={project.slug}
                project={project}
                index={index}
                featured={featuredSlugs.has(project.slug)}
              />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

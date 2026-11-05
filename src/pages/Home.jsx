import { ArrowDown, ArrowUpRight, MoveUpRight, Plus } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import Reveal from "../components/shared/Reveal";
import ProjectCard from "../components/projects/ProjectCard";
import { projects } from "../data/projects";
import { services } from "../data/services";

export default function Home() {
  return <>
    <section className="hero section-wrap">
      <div className="hero-kicker"><span className="status-dot"/> INDEPENDENT SOFTWARE STUDIO <span className="hero-location">LAGOS, NG</span></div>
      <div className="hero-title-wrap"><motion.h1 initial={{ opacity: 0, y: 70 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .9, ease: [.22, 1, .36, 1] }}>Ideas deserve<br/><em>good engineering.</em></motion.h1><motion.div className="hero-orbit" initial={{ scale: .6, opacity: 0, rotate: -35 }} animate={{ scale: 1, opacity: 1, rotate: 0 }} transition={{ duration: 1.2, delay: .2 }}><div className="orbit-ring"/><div className="orbit-core">TT<span>®</span></div><span className="orbit-label">BUILT WITH INTENT</span></motion.div></div>
      <div className="hero-bottom"><p>We design and engineer digital products that solve meaningful problems, make work better and move businesses forward.</p><Link to="/work" className="round-link">Explore our work <span><MoveUpRight size={17}/></span></Link></div>
      <div className="hero-scroll"><span>SCROLL TO EXPLORE</span><ArrowDown size={14}/></div>
    </section>
    <section className="manifesto section-wrap">
      <Reveal><div className="section-label"><span>01 / OUR POINT OF VIEW</span><span>THE WHY</span></div><h2>Technology is only powerful when it has <em>a purpose.</em></h2></Reveal>
      <Reveal delay={.12}><div className="manifesto-bottom"><p>We bring thoughtful design and solid engineering together to turn ambitious ideas into useful digital experiences. Every detail has a reason. Every line of code has a job.</p><Link to="/about" className="text-link">More about us <ArrowUpRight size={16}/></Link></div></Reveal>
    </section>
    <section className="work-section section-wrap">
      <div className="section-heading"><div><span className="eyebrow">02 / SELECTED WORK</span><h2>Made to <em>matter.</em></h2></div><Link to="/work" className="text-link">View all projects <ArrowUpRight size={16}/></Link></div>
      <div className="project-grid">{projects.slice(0, 4).map((project, i) => <ProjectCard key={project.slug} project={project} index={i}/>)}</div>
    </section>
    <section className="services-preview section-wrap">
      <div className="section-heading"><div><span className="eyebrow">03 / WHAT WE DO</span><h2>Good thinking.<br/><em>Better building.</em></h2></div><p>From first sketch to final deployment, we help turn complex ideas into clear, capable digital products.</p></div>
      <div className="service-list">{services.map(s => <Link to="/services" className="service-row" key={s.number}><span>{s.number}</span><h3>{s.title}</h3><p>{s.description}</p><Plus size={19}/></Link>)}</div>
    </section>
    <section className="cta-section"><div className="cta-inner"><span className="eyebrow">HAVE SOMETHING IN MIND?</span><h2>Let's build<br/><em>what's next.</em></h2><Link to="/contact" className="cta-button">Start a conversation <ArrowUpRight size={17}/></Link><span className="cta-stamp">WE BUILD<br/>WITH PURPOSE.</span></div></section>
  </>;
}
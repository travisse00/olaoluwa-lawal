import { ArrowUpRight } from "lucide-react";
import PageIntro from "../components/shared/PageIntro";
import Reveal from "../components/shared/Reveal";

const principles = [
  ["01", "Purpose before polish", "We start by understanding the problem. A beautiful interface means little if it doesn't make something better."],
  ["02", "Clarity is a feature", "Good software should be understandable: to the people using it, the people maintaining it and the people growing it."],
  ["03", "Build for the next step", "We make deliberate technical choices that solve today's needs without needlessly closing tomorrow's doors."]
];

export default function About() {
  return <main className="inner-page section-wrap">
    <PageIntro eyebrow="A LITTLE ABOUT US / 01" title={<>Built on curiosity.<br/><em>Driven by purpose.</em></>} description="Travisse Technologies is an independent software studio focused on building useful digital products through thoughtful design and practical engineering."/>
    <Reveal><div className="about-feature"><div className="about-symbol">TT<span>®</span></div><div><span className="eyebrow">OUR BELIEF</span><h2>Good technology should make things <em>work better.</em></h2><p>We believe the strongest digital experiences sit at the intersection of clear thinking, considered design and dependable engineering. That's the standard we aim for in every project.</p></div></div></Reveal>
    <section className="principles"><div className="section-label"><span>OUR PRINCIPLES</span><span>THE STANDARD</span></div>{principles.map(([n,t,d])=><Reveal key={n}><article className="principle-row"><span>{n}</span><h3>{t}</h3><p>{d}</p></article></Reveal>)}</section>
    <section className="about-note"><span className="eyebrow">THE STUDIO</span><h2>Small by design.<br/><em>Ambitious by nature.</em></h2><p>We operate with a focused, hands-on approach. That means fewer layers between an idea and the people building it, direct communication and an emphasis on doing the important things well.</p><a href="mailto:olaoluwalawa011@gmail.com" className="text-link">Say hello <ArrowUpRight size={16}/></a></section>
  </main>;
}
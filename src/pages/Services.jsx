import { ArrowUpRight, Code2, Layers3, PanelsTopLeft, Lightbulb } from "lucide-react";
import PageIntro from "../components/shared/PageIntro";
import Reveal from "../components/shared/Reveal";
import { services } from "../data/services";
const icons = [PanelsTopLeft, Code2, Layers3, Lightbulb];

export default function Services() {
  return <main className="inner-page section-wrap">
    <PageIntro eyebrow="CAPABILITIES / 02" title={<>From first thought<br/>to <em>finished product.</em></>} description="The right mix of product thinking, design and engineering to take a digital idea from possibility to reality."/>
    <div className="service-detail-list">{services.map((s, i)=>{const Icon=icons[i];return <Reveal key={s.number}><article className="service-detail"><div className="service-detail-top"><span>{s.number} / CAPABILITY</span><Icon size={25} strokeWidth={1.3}/></div><h2>{s.title}</h2><p>{s.description}</p><div className="tag-list">{s.tags.map(t=><span key={t}>{t}</span>)}</div></article></Reveal>})}</div>
    <section className="process-section"><span className="eyebrow">HOW WE WORK</span><h2>A clear process.<br/><em>No unnecessary noise.</em></h2><div className="process-grid">{[["01","Understand","Get close to the problem, users and desired outcome."],["02","Shape","Define the experience, scope and technical approach."],["03","Build","Develop in focused steps, testing the important things as we go."],["04","Refine","Polish, launch and learn from how the product performs."]].map(([n,t,d])=><div className="process-step" key={n}><span>{n}</span><h3>{t}</h3><p>{d}</p></div>)}</div></section>
    <div className="inline-cta"><div><span className="eyebrow">HAVE A PROJECT IN MIND?</span><h2>Let's find the right way <em>forward.</em></h2></div><a className="circle-arrow" href="/contact"><ArrowUpRight/></a></div>
  </main>;
}
import { ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import { Link } from "react-router-dom";
import TTLogo from "../TTLogo";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div><TTLogo light/><p className="footer-motto">We build with purpose.<br/>And we build for what comes next.</p></div>
        <div className="footer-right"><span className="eyebrow">HAVE A GOOD IDEA?</span><Link to="/contact" className="footer-big-link">Let's make it real <ArrowUpRight/></Link></div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Travisse Technologies</span>
        <span>Independent software studio · Lagos, Nigeria</span>
        <div className="social-links"><a href="https://github.com/travisse00" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={16}/></a><a href="https://linkedin.com/in/olaoluwa-lawal-476845389/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={16}/></a><a href="mailto:olaoluwalawa011@gmail.com" aria-label="Email"><Mail size={16}/></a></div>
      </div>
    </footer>
  );
}
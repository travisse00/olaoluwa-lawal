import { ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import { Link } from "react-router-dom";
import TTLogo from "../TTLogo";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <TTLogo />
            <p className="footer-tagline">
              Building purposeful digital products with thoughtful design and solid engineering.
            </p>
          </div>

          <div className="footer-nav">
            <div className="footer-nav-col">
              <span className="col-label">Navigate</span>
              <Link to="/">Home</Link>
              <Link to="/about">About</Link>
              <Link to="/projects">Projects</Link>
              <Link to="/contact">Contact</Link>
            </div>
            <div className="footer-nav-col">
              <span className="col-label">Connect</span>
              <a href="https://github.com/travisse00" target="_blank" rel="noreferrer">GitHub</a>
              <a href="https://linkedin.com/in/olaoluwa-lawal-476845389/" target="_blank" rel="noreferrer">LinkedIn</a>
              <a href="mailto:olaoluwalawa011@gmail.com">Email</a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span className="footer-copy">© {new Date().getFullYear()} Travisse Technologies. Lagos, Nigeria.</span>
          <div className="footer-socials">
            <a href="https://github.com/travisse00" target="_blank" rel="noreferrer" aria-label="GitHub">
              <Github size={17} />
            </a>
            <a href="https://linkedin.com/in/olaoluwa-lawal-476845389/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <Linkedin size={17} />
            </a>
            <a href="mailto:olaoluwalawa011@gmail.com" aria-label="Email">
              <Mail size={17} />
            </a>
            <Link to="/contact" aria-label="Contact page" style={{ marginLeft: 8, fontSize: 12, color: 'var(--muted)', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              Say hello <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

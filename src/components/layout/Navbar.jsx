import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { ArrowUpRight, Menu, X } from "lucide-react";
import TTLogo from "../TTLogo";

const links = [
  ["About", "/about"],
  ["Services", "/services"],
  ["Work", "/work"],
  ["Contact", "/contact"]
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="nav-inner">
        <TTLogo />
        <nav className="desktop-nav" aria-label="Main navigation">
          {links.map(([label, path]) => <NavLink key={path} to={path} className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>{label}</NavLink>)}
        </nav>
        <Link to="/contact" className="nav-cta">Start a project <ArrowUpRight size={15}/></Link>
        <button className="mobile-toggle" onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"}>{open ? <X/> : <Menu/>}</button>
      </div>
      {open && <nav className="mobile-nav">{links.map(([label, path]) => <NavLink key={path} to={path} onClick={() => setOpen(false)}>{label}</NavLink>)}<Link to="/contact" onClick={() => setOpen(false)}>Start a project <ArrowUpRight size={16}/></Link></nav>}
    </header>
  );
}
import { useState } from "react";
import { ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import PageIntro from "../components/shared/PageIntro";
import Reveal from "../components/shared/Reveal";
import { usePageMeta } from "../components/shared/usePageMeta";

export default function Contact() {
  usePageMeta({
    title: "Contact - Travisse Technologies",
    description: "Get in touch with Travisse Technologies about a project, collaboration, or product idea.",
  });
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    type: "Web application",
    message: "",
  });
  const [error, setError] = useState("");

  const onChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const onSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError("Please include your name, email, and a short project message.");
      return;
    }

    const subject = encodeURIComponent(`Project enquiry from ${form.name}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nCompany: ${form.company || "-"}\nProject type: ${form.type}\n\n${form.message}`
    );

    window.location.href = `mailto:olaoluwalawa011@gmail.com?subject=${subject}&body=${body}`;
    setError("");
  };

  return (
    <main className="page-main">
      <PageIntro
        eyebrow="Contact"
        title={<>Let's build something <span className="serif">meaningful.</span></>}
        description="Have a project, idea, or collaboration in mind? Send a message and I'll get back to you."
        backgroundImage="/assets/contact-hero-atmosphere.jpg"
      />

      <section className="section">
        <div className="container">
          <div className="contact-layout">
            <Reveal>
              <form className="contact-form" onSubmit={onSubmit}>
                <div className="field-row">
                  <div className="field">
                    <label htmlFor="name">Name</label>
                    <input id="name" name="name" value={form.name} onChange={onChange} placeholder="Your name" autoComplete="name" required />
                  </div>
                  <div className="field">
                    <label htmlFor="email">Email</label>
                    <input id="email" name="email" type="email" value={form.email} onChange={onChange} placeholder="you@example.com" autoComplete="email" required />
                  </div>
                </div>

                <div className="field">
                  <label htmlFor="company">Company / Organisation <span className="field-hint">(optional)</span></label>
                  <input id="company" name="company" value={form.company} onChange={onChange} placeholder="Where are you building from?" autoComplete="organization" />
                </div>

                <div className="field">
                  <label htmlFor="type">Project type</label>
                  <select id="type" name="type" value={form.type} onChange={onChange}>
                    <option>Web application</option>
                    <option>Business website</option>
                    <option>Full-stack product</option>
                    <option>UI/UX design</option>
                    <option>Collaboration</option>
                    <option>Something else</option>
                  </select>
                </div>

                <div className="field">
                  <label htmlFor="message">Message</label>
                  <textarea id="message" name="message" value={form.message} onChange={onChange} placeholder="Tell me a bit about the project, idea, or problem..." required />
                </div>

                {error && <p className="form-error" role="alert">{error}</p>}

                <div>
                  <button type="submit" className="btn-primary">
                    Send message <ArrowUpRight size={16} />
                  </button>
                </div>
                <p className="form-note">
                  This form opens your email app with the message pre-filled. No details are stored on this site.
                </p>
              </form>
            </Reveal>

            <Reveal delay={0.1}>
              <aside className="contact-aside">
                <div className="contact-aside-block">
                  <span className="label">Email</span>
                  <a className="contact-email" href="mailto:olaoluwalawa011@gmail.com">
                    olaoluwalawa011@gmail.com
                  </a>
                </div>

                <div className="contact-aside-block">
                  <span className="label">Location</span>
                  <p className="value">Lagos, Nigeria</p>
                  <p style={{ marginTop: 8, fontSize: 13, color: '#6E7176' }}>Available for remote work worldwide.</p>
                </div>

                <div className="contact-aside-block">
                  <span className="label">Social</span>
                  <div className="contact-socials">
                    <a href="https://github.com/travisse00" target="_blank" rel="noreferrer" aria-label="GitHub">
                      <Github size={18} />
                    </a>
                    <a href="https://linkedin.com/in/olaoluwa-lawal-476845389/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
                      <Linkedin size={18} />
                    </a>
                    <a href="mailto:olaoluwalawa011@gmail.com" aria-label="Email">
                      <Mail size={18} />
                    </a>
                  </div>
                </div>

                <div className="contact-aside-block">
                  <span className="label">A good fit for</span>
                  <p>Product websites, web applications, full-stack builds, and thoughtful interface work.</p>
                </div>
              </aside>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="contact-close" aria-label="Closing invitation">
        <div className="contact-close-media" aria-hidden="true">
          <img
            src="/assets/contact-architecture.jpg"
            alt=""
            width="1800"
            height="1125"
            loading="lazy"
            decoding="async"
          />
        </div>
        <div className="contact-close-inner">
          <div>
            <Reveal>
              <p className="eyebrow eyebrow-line">Based in Lagos</p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="section-title">
                Thoughtful software, built with <span className="serif">intent.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p>
                Available for remote collaborations and selected product builds where craft and clarity matter.
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.15} className="contact-close-actions">
            <a href="mailto:olaoluwalawa011@gmail.com" className="btn-primary">
              Email the studio <ArrowUpRight size={16} />
            </a>
          </Reveal>
        </div>
      </section>
    </main>
  );
}

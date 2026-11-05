import { useState } from "react";
import { ArrowUpRight, Mail, MapPin, Send } from "lucide-react";
import PageIntro from "../components/shared/PageIntro";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", company: "", type: "Web application", message: "" });
  const [error, setError] = useState("");
  const update = e => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = e => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) { setError("Please complete your name, email and project details."); return; }
    const subject = encodeURIComponent(`Project enquiry from ${form.name}`);
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\nCompany: ${form.company}\nProject type: ${form.type}\n\n${form.message}`);
    window.location.href = `mailto:olaoluwalawa011@gmail.com?subject=${subject}&body=${body}`;
    setError("");
  };
  return <main className="inner-page section-wrap contact-page">
    <PageIntro eyebrow="LET'S TALK / 04" title={<>Have a good idea?<br/><em>Let's give it shape.</em></>} description="Tell us what you're thinking about. A few details are enough to start a useful conversation."/>
    <div className="contact-layout">
      <form className="contact-form" onSubmit={submit}>
        <div className="form-row"><label>Your name<input name="name" value={form.name} onChange={update} placeholder="What should we call you?" required/></label><label>Email address<input type="email" name="email" value={form.email} onChange={update} placeholder="you@example.com" required/></label></div>
        <label>Company / organisation <span className="optional">OPTIONAL</span><input name="company" value={form.company} onChange={update} placeholder="Where are you building from?"/></label>
        <label>What do you need?<select name="type" value={form.type} onChange={update}><option>Web application</option><option>Business website</option><option>Software engineering</option><option>UI/UX design</option><option>Something else</option></select></label>
        <label>Tell us about the project<textarea name="message" value={form.message} onChange={update} rows="5" placeholder="A little context about the problem, idea or goal..." required/></label>
        {error && <p className="form-error">{error}</p>}
        <button className="submit-button" type="submit">Send project enquiry <Send size={16}/></button>
        <p className="form-note">This opens your email application with the enquiry details ready to send.</p>
      </form>
      <aside className="contact-aside"><span className="eyebrow">DIRECT LINE</span><a href="mailto:olaoluwalawa011@gmail.com" className="contact-email">olaoluwalawa011@gmail.com <ArrowUpRight size={17}/></a><div className="contact-info"><div><Mail size={17}/><span>EMAIL<br/><b>olaoluwalawa011@gmail.com</b></span></div><div><MapPin size={17}/><span>BASED IN<br/><b>Lagos, Nigeria</b></span></div></div><div className="contact-aside-note">Good work starts with a good conversation. No elaborate brief required.</div></aside>
    </div>
  </main>;
}
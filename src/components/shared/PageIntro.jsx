import Reveal from "./Reveal";

export default function PageIntro({ eyebrow, title, description, backgroundImage, backgroundAlt = "" }) {
  return (
    <section className={`page-hero ${backgroundImage ? "page-hero-has-media" : ""}`}>
      {backgroundImage && (
        <div className="page-hero-media" aria-hidden={backgroundAlt ? undefined : "true"}>
          <img
            src={backgroundImage}
            alt={backgroundAlt}
            width="1800"
            height="1100"
            fetchPriority="high"
            decoding="async"
          />
        </div>
      )}
      <div className="container">
        <div className="page-hero-inner">
          <Reveal className="page-hero-left">
            {eyebrow && <span className="eyebrow eyebrow-line">{eyebrow}</span>}
            <h1 className="page-title">{title}</h1>
          </Reveal>
          {description && (
            <Reveal delay={0.1} className="page-hero-desc">
              <p>{description}</p>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}

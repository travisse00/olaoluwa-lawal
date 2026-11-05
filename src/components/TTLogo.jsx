import { Link } from "react-router-dom";

export default function TTLogo({ light = false, compact = false }) {
  return (
    <Link to="/" className={`brand-lockup ${light ? "brand-light" : ""}`} aria-label="Travisse Technologies home">
      <span className="tt-mark" aria-hidden="true">
        <svg viewBox="0 0 48 48" fill="none">
          <path d="M5 8H43V15H28V40H20V15H5V8Z" fill="currentColor"/>
          <path d="M12 20H36V27H27.5V40H20.5V27H12V20Z" fill="currentColor" opacity=".42"/>
        </svg>
      </span>
      {!compact && <span className="brand-name"><strong>TRAVISSE<span>.</span></strong><small>TECHNOLOGIES</small></span>}
    </Link>
  );
}
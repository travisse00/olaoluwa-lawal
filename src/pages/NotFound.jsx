import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

export default function NotFound() {
  return (
    <main className="page-main">
      <div className="not-found-page">
        <div className="container">
          <div className="not-found-inner">
            <span className="not-found-code">404 / Page not found</span>
            <h1 className="not-found-title">
              This page doesn’t <span className="serif">exist.</span>
            </h1>
            <p>The page you’re looking for may have been moved, renamed, or never existed.</p>
            <Link to="/" className="btn-primary">
              Back to home <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}

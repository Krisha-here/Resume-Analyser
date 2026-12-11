import { ArrowUpRight, FileSearch } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';

export default function Navbar() {
  return (
    <header className="site-header">
      <div className="nav-wrap">
        <Link className="brand" to="/" aria-label="AI Resume Analyser home">
          <span className="brand-mark"><FileSearch size={20} strokeWidth={2.2} /></span>
          <span>resume<span className="brand-light">wise</span></span>
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          <a href="/#features">Features</a>
          <a href="/#how-it-works">How it works</a>
        </nav>
        <NavLink className="nav-cta" to="/analyse">
          Analyse resume <ArrowUpRight size={16} />
        </NavLink>
      </div>
    </header>
  );
}
import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [isCollapsed, setIsCollapsed] = useState(true);

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark fixed-top shadow-sm">
      <div className="container">
        <Link href="/" className="navbar-brand fw-bold text-info">VianneyDev</Link>
        <button
          className="navbar-toggler"
          type="button"
          onClick={() => setIsCollapsed(!isCollapsed)}
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className={`collapse navbar-collapse ${isCollapsed ? '' : 'show'}`}>
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
            <li className="nav-item"><Link href="/" className="nav-link">Accueil</Link></li>
            <li className="nav-item"><Link href="/about" className="nav-link">À propos</Link></li>
            <li className="nav-item"><Link href="/projects" className="nav-link">Projets</Link></li>
            <li className="nav-item"><Link href="/contact" className="nav-link">Contact</Link></li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

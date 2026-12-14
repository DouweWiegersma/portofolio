import { NavLink } from "react-router-dom";

const links = [
  { to: "/", label: "Home", end: true },
  { to: "/over-mij", label: "Over mij" },
  { to: "/projecten", label: "Projecten" },
  { to: "/contact", label: "Contact" },
];

export function Header({ menuOpen, onToggle, onNavigate }) {
  return (
    <header className="site-header">
      <div className="wrap header-bar">
        <NavLink to="/" end className="brand" onClick={onNavigate}>
          Douwe Wiegersma
        </NavLink>
        <button
          type="button"
          className="nav-toggle"
          aria-expanded={menuOpen}
          aria-controls="site-nav"
          onClick={onToggle}
        >
          {menuOpen ? "Sluit" : "Menu"}
        </button>
        <nav id="site-nav" className={menuOpen ? "nav is-open" : "nav"}>
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              onClick={onNavigate}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}

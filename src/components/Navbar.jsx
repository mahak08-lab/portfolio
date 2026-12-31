import { useEffect, useState } from "react";
import { Download, Menu, X } from "lucide-react";
import { navLinks, personalInfo } from "../data/portfolioData";
import "./Navbar.css";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [active, setActive] = useState("");
  const close = () => setIsOpen(false);

  // Highlight the link of the section currently on screen
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -55% 0px" },
    );
    document.querySelectorAll("main section[id]").forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="navbar">
      <nav className="container navbar-inner">
        <a href="#home" className="navbar-brand" onClick={close}>
          <span className="navbar-logo">MG</span>
          {personalInfo.name}
        </a>

        <button
          type="button"
          className="navbar-toggle"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
        >
          {isOpen ? <X /> : <Menu />}
        </button>

        <ul className={isOpen ? "navbar-links open" : "navbar-links"}>
          {navLinks.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                className={active === link.id ? "nav-link active" : "nav-link"}
                onClick={close}
              >
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a href={personalInfo.resume} download className="btn btn-primary" onClick={close}>
              <Download size={18} /> Resume
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Navbar;

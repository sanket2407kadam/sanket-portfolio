import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiArrowUpRight, FiDownload, FiMenu, FiX } from "react-icons/fi";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Contact", href: "#contact" },
];

function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("#home");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
      const currentSection = navLinks
        .map(({ href }) => document.querySelector(href))
        .filter(Boolean)
        .filter((section) => section.getBoundingClientRect().top <= 130)
        .pop();

      setActive(currentSection ? `#${currentSection.id}` : "#home");
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
    return () => document.body.classList.remove("menu-open");
  }, [open]);

  const closeMenu = () => setOpen(false);

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
      <nav className="nav-shell" aria-label="Main navigation">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="Sanket Kadam, home">
          <span className="brand-mark">SK</span>
          <span>Sanket <span className="brand-last">Kadam</span></span>
        </a>

        <ul className="nav-links">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                className={active === link.href ? "active" : ""}
                href={link.href}
                onClick={closeMenu}
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>

        <a className="nav-resume" href="/resume.pdf" download="Sanket_Kadam_Resume.pdf">
          <FiDownload aria-hidden="true" />
          <span>Resume</span>
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen((isOpen) => !isOpen)}
        >
          {open ? <FiX /> : <FiMenu />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-navigation"
            className="mobile-navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                className={active === link.href ? "active" : ""}
                href={link.href}
                onClick={closeMenu}
              >
                {link.name}
                <FiArrowUpRight aria-hidden="true" />
              </a>
            ))}
            <a className="mobile-resume" href="/resume.pdf" download="Sanket_Kadam_Resume.pdf">
              <FiDownload aria-hidden="true" />
              Download resume
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export default Navbar;

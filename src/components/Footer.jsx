import { FiArrowUpRight, FiGithub, FiLinkedin } from "react-icons/fi";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="page-container footer-inner">
        <a className="footer-brand" href="#home">
          Sanket Kadam
          <span>Java Full Stack Developer</span>
        </a>
        <p className="footer-note">Building useful things for the web.</p>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Sanket Kadam. All rights reserved.</span>
          <div className="footer-links">
            <a href="https://github.com/sanket2407kadam" target="_blank" rel="noopener noreferrer">
              <FiGithub aria-hidden="true" /> GitHub <FiArrowUpRight aria-hidden="true" />
            </a>
            <a href="https://www.linkedin.com/in/sanket-kadam2004" target="_blank" rel="noopener noreferrer">
              <FiLinkedin aria-hidden="true" /> LinkedIn <FiArrowUpRight aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;

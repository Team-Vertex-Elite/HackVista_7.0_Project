import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <div className="logo" style={{ fontSize: "1.1rem" }}>
          <span className="logo-mark" style={{ width: 30, height: 30, fontSize: "1rem" }}>
            🐍
          </span>
          <span>PyKids</span>
        </div>
        <ul className="footer-links">
          <li>
            <Link to="/about">About</Link>
          </li>
          <li>
            <Link to="/lessons">Lessons</Link>
          </li>
          <li>
            <Link to="/faq">FAQ</Link>
          </li>
          <li>
            <Link to="/contact">Contact</Link>
          </li>
        </ul>
        <span className="footer-note">© 2026 PyKids. Made with 🐍 for young coders.</span>
      </div>
    </footer>
  );
}

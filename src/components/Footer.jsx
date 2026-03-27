import { Link } from "react-router-dom";
import "../styles/footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* BRAND */}
        <div className="footer-brand">
          <h2>&lt;/&gt; Prem</h2>
          <p>
            Frontend Developer passionate about building modern, responsive,
            and user-focused web experiences.
          </p>
        </div>

        {/* QUICK LINKS */}
        <div className="footer-links">
          <h4>Quick Links</h4>
          <Link to="/">Home</Link>
          <Link to="/projects">Projects</Link>
          <Link to="/blogs">Blogs</Link>
        </div>

        {/* CONTACT */}
        <div className="footer-contact">
          <h4>Contact</h4>
          <p>Email: prem74884@gmail.com</p>
          <p>Phone: 9123124075</p>

          <div className="footer-social">
            <a href="#" target="_blank">GitHub</a>
            <a href="#" target="_blank">LinkedIn</a>
          </div>
        </div>

      </div>

      <div className="footer-bottom">
        © 2026 Prem Sah. All rights reserved.
      </div>
    </footer>
  );
}

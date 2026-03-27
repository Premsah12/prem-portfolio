import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="nav">
      <h2>
        <Link to="/" className="logo">
          &lt;/&gt; Prem
        </Link>
      </h2>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/projects">Projects</Link>
        <Link to="/blogs">Blogs</Link>
      </div>

      <div className="nav-contact">
        <a href="mailto:prem74884@gmail.com">Email</a>
        <a href="https://www.linkedin.com/in/prem-kumar-sah-9a416a303/" target="_blank">
          LinkedIn
        </a>
        <a href="tel:9123124075">Call</a>
      </div>
    </nav>
  );
}
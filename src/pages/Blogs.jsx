import { Link } from "react-router-dom";
import { blogs } from "../data/blogs";

export default function Blogs() {
  return (
    <section className="container reveal">
      <h1 style={{ color: "#22f3c3" }}>Blogs</h1>

      {blogs.map(blog => (
        <Link key={blog.id} to={`/blogs/${blog.id}`}>
          <div className="card">
            <h3>{blog.title}</h3>
            <p>Read full article</p>
          </div>
        </Link>
      ))}
    </section>
  );
}

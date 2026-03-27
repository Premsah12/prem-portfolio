import { useParams } from "react-router-dom";
import { blogs } from "../data/blogs";

export default function BlogDetail() {
  const { id } = useParams();
  const blog = blogs.find(b => b.id === id);

  if (!blog) return <p>Blog not found</p>;

  return (
    <section className="container">
      <h1>{blog.title}</h1>
      <p style={{ whiteSpace: "pre-line", marginTop: "20px" }}>
        {blog.content}
      </p>
    </section>
  );
}

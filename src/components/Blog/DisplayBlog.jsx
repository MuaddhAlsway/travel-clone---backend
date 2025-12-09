import { useEffect, useState } from "react";
import axios from "axios";

function DisplayBlog() {
  const [blogs, setBlogs] = useState([]);
  const [editingBlog, setEditingBlog] = useState(null);
  const [updatedContent, setUpdatedContent] = useState("");

  // Fetch blogs
  const fetchBlogs = () => {
    axios.get("http://localhost:5000/api/blogs")
      .then(res => setBlogs(res.data))
      .catch(err => console.error(err));
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  // Delete blog
  const handleDelete = (id) => {
    if (!window.confirm("Are you sure you want to delete this blog?")) return;

    axios.delete(`http://localhost:5000/api/blogs/${id}`)
      .then(() => fetchBlogs())
      .catch(err => console.error(err));
  };

  // Start editing a blog
  const startEditing = (blog) => {
    setEditingBlog(blog);
    setUpdatedContent(blog.content);
  };

  // Submit edit
  const handleEditSubmit = (e) => {
    e.preventDefault();
    if (!editingBlog) return;

    axios.put(`http://localhost:5000/api/blogs/${editingBlog._id}`, { content: updatedContent })
      .then(() => {
        setEditingBlog(null);
        fetchBlogs();
      })
      .catch(err => console.error(err));
  };

  if (blogs.length === 0) return <p>No blogs available.</p>;

  return (
    <div className="blog-container">
      {blogs.map(blog => (
        <div key={blog._id} className="blog-card">
          {blog.image && <img src={blog.image} alt={blog.title} />}
          <h3>{blog.title}</h3>
          <p><strong>Author:</strong> {blog.author}</p>
          <p><strong>Date:</strong> {blog.date}</p>
          <p>{blog.content}</p>

          <button onClick={() => startEditing(blog)}>Edit</button>
          <button onClick={() => handleDelete(blog._id)}>Delete</button>
        </div>
      ))}

      {/* Edit Modal / Inline form */}
      {editingBlog && (
        <div className="editModal">
          <h3>Editing: {editingBlog.title}</h3>
          <form onSubmit={handleEditSubmit}>
            <textarea
              value={updatedContent}
              onChange={(e) => setUpdatedContent(e.target.value)}
              rows="6"
            />
            <button type="submit">Save Changes</button>
            <button type="button" onClick={() => setEditingBlog(null)}>Cancel</button>
          </form>
        </div>
      )}
    </div>
  );
}

export default DisplayBlog;

import { useState, useEffect } from "react";
import "./Admin.css";

function BlogAdminPanel() {
  const [blogs, setBlogs] = useState([]);
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [date, setDate] = useState("");
  const [description, setDescription] = useState("");
  const [content, setContent] = useState("");
  const [image, setImage] = useState(null);
  const [popup, setPopup] = useState(false);
  const [popupMessage, setPopupMessage] = useState("");
  const [selectedBlog, setSelectedBlog] = useState(null);
  const [editingId, setEditingId] = useState(null);

  // Load blogs
  useEffect(() => {
    const savedBlogs = JSON.parse(localStorage.getItem("blogPosts")) || [];
    setBlogs(savedBlogs);
  }, []);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => setImage(reader.result);
    reader.readAsDataURL(file);
  };

  // Add or Edit Blog
  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingId) {
      const updatedBlogs = blogs.map((blog) =>
        blog.id === editingId
          ? { ...blog, title, author, date, description, content, image }
          : blog
      );
      setBlogs(updatedBlogs);
      localStorage.setItem("blogPosts", JSON.stringify(updatedBlogs));
      setPopupMessage("Blog Updated Successfully ✅");
      setEditingId(null);
    } else {
      const newBlog = { id: Date.now(), title, author, date, description, content, image };
      const updatedBlogs = [newBlog, ...blogs];
      setBlogs(updatedBlogs);
      localStorage.setItem("blogPosts", JSON.stringify(updatedBlogs));
      setPopupMessage("Blog Added Successfully ✅");
    }

    // Reset form
    setTitle(""); setAuthor(""); setDate(""); setDescription(""); setContent(""); setImage(null);
    setPopup(true);
    setTimeout(() => setPopup(false), 2000);
  };

  // Edit blog
  const handleEdit = (blog) => {
    setEditingId(blog.id);
    setTitle(blog.title);
    setAuthor(blog.author);
    setDate(blog.date);
    setDescription(blog.description);
    setContent(blog.content);
    setImage(blog.image);
  };

  // Delete blog with confirmation
  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this blog? ❌")) {
      const updatedBlogs = blogs.filter((blog) => blog.id !== id);
      setBlogs(updatedBlogs);
      localStorage.setItem("blogPosts", JSON.stringify(updatedBlogs));
      setPopupMessage("Blog Deleted ✅");
      setPopup(true);
      setTimeout(() => setPopup(false), 2000);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Manage Blogs</h2>
      {popup && <div className="popup">{popupMessage}</div>}

      {/* Blog Form */}
      <form className="blogForm" onSubmit={handleSubmit}>
        <input type="text" placeholder="Blog Title" value={title} onChange={(e) => setTitle(e.target.value)} required />
        <input type="text" placeholder="Author" value={author} onChange={(e) => setAuthor(e.target.value)} required />
        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} required />
        <input type="text" placeholder="Short Description" value={description} onChange={(e) => setDescription(e.target.value)} required />
        <input type="file" accept="image/*" onChange={handleImageUpload} />
        <textarea placeholder="Blog Content..." value={content} onChange={(e) => setContent(e.target.value)} rows="6" required />
        <button type="submit">{editingId ? "Update Blog" : "Add Blog"}</button>
      </form>

      {/* Existing Blogs */}
      <div className="adminPostsPreview">
        <h3>Existing Blogs</h3>
        <div className="previewGrid">
          {blogs.length === 0 && <p>No blogs added yet.</p>}
          {blogs.map((blog) => (
            <div className="previewCard" key={blog.id}>
              {blog.image && <img src={blog.image} alt={blog.title} />}
              <h4>{blog.title}</h4>
              <p>{blog.description}</p>
              <p>{blog.author}</p>
              <div className="adminButtons">
                <button className="editBtn" onClick={() => handleEdit(blog)}>Edit</button>
                <button className="deleteBtn" onClick={() => handleDelete(blog.id)}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default BlogAdminPanel;

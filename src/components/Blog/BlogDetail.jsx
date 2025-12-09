import { useParams, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import './TravelBlog.css';

function BlogDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);

  useEffect(() => {
    const savedPosts = JSON.parse(localStorage.getItem('blogPosts')) || [];
    const currentPost = savedPosts.find(p => p.id === parseInt(id));
    setPost(currentPost);
  }, [id]);

  if (!post) return <p className="notFound">Blog not found!</p>;

  return (
    <div className="blogDetailContainer">
      <button className="backButton" onClick={() => navigate(-1)}>← Back</button>
      <div className="blogHeader">
        <h2 className="blogTitle">{post.title}</h2>
        <p className="blogMeta">
          <span className="author">{post.author}</span> | <span className="date">{post.date}</span>
        </p>
      </div>
      <img src={post.image} alt={post.title} className="blogImage" />
      <div className="blogContent">
        {post.content.split('\n').map((para, i) => (
          <p key={i}>{para}</p>
        ))}
      </div>
    </div>
  );
}

export default BlogDetail;

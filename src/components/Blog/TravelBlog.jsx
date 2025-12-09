import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './TravelBlog.css';

function TravelBlog() {
  const [posts, setPosts] = useState([]);
  const navigate = useNavigate();

 useEffect(() => {
  const savedPosts = localStorage.getItem('blogPosts');
  try {
    const parsedPosts = savedPosts ? JSON.parse(savedPosts) : [];
    setPosts(parsedPosts);
  } catch (err) {
    console.error('Failed to parse blogPosts from localStorage:', err);
    setPosts([]);
  }
}, []);


  const handleReadMore = (id) => {
    navigate(`/blog/${id}`);
  };

  return (
    <div className="blogContainer">
      <h2 className="blogTitle">Travel Blog</h2>
      <div className="blogGrid">
        {posts.map((post) => (
          <div key={post.id} className="blogCard">
            <img src={post.image} alt={post.title} className="blogImage" />
            <h3>{post.title}</h3>
            <p>{post.description}</p>
            <button onClick={() => handleReadMore(post.id)}>Read More</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TravelBlog;

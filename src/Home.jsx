// Home.jsx
import { useState, useEffect } from "react";
import BlogList from "./BlogList";

function Home() {
  const [blogs, setBlogs] = useState([]);
  const [error, setError] = useState(null);
  const [isPending, setIsPending] = useState(true);

  useEffect(() => {
    setIsPending(true);
    fetch("/blogs")
      .then((response) => response.json())
      .then((data) => {
        setBlogs(data);
        setIsPending(false);
      })
      .catch((error) => {
        console.error("Error fetching blogs:", error);
        setError(error.message);
        setIsPending(false);
      });
  }, []);

  return (
    <div>
      <div className="hero">
        <h1>Welcome to Khushi's Blog</h1>
        <p>Discover stories, ideas, and perspectives from creative minds. Read, share, and create your own.</p>
      </div>

      {error && (
        <div className="error-banner">
          <span>⚠️</span>
          <span>{error}</span>
        </div>
      )}

      {isPending && (
        <div className="loading-container">
          <div className="spinner"></div>
          <p className="loading-text">Loading blogs...</p>
        </div>
      )}

      {blogs.length > 0 && <BlogList blogs={blogs} />}

      {!isPending && blogs.length === 0 && (
        <div className="empty-state">
          <div className="empty-state-icon">📝</div>
          <h3>No blogs found</h3>
          <p>Be the first to create a blog post!</p>
        </div>
      )}
    </div>
  )
}

export default Home;
// export { LikesContext };

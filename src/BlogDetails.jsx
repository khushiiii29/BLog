import { useNavigate, useParams, Link } from "react-router";
import { useState, useEffect } from "react";

function BlogDetails() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [blog, setBlog] = useState(null);
    const [error, setError] = useState(null);
    const [isPending, setIsPending] = useState(true);

    const handleClick = () => {
        if (window.confirm("Are you sure you want to delete this blog?")) {
            fetch(`/blogs/${id}`, {
                method: "DELETE"
            }).then(() => {
                navigate("/");
            }).catch((error) => {
                console.error("Error deleting blog:", error);
            });
        }
    }

    useEffect(() => {
        setIsPending(true);
        fetch(`/blogs/${id}`)
            .then((response) => {
                if (!response.ok) {
                    throw new Error('Blog not found');
                }
                return response.json();
            })
            .then((data) => {
                setBlog(data);
                setIsPending(false);
            })
            .catch((error) => {
                setError(error.message);
                setIsPending(false);
            });
    }, [id]);

    return (
        <div className="blog-details">
            <Link to="/" className="back-link">← Back to all blogs</Link>

            {isPending && (
                <div className="loading-container">
                    <div className="spinner"></div>
                    <p className="loading-text">Loading blog...</p>
                </div>
            )}

            {error && (
                <div className="error-banner">
                    <span>⚠️</span>
                    <span>{error}</span>
                </div>
            )}

            {blog && (
                <article>
                    {blog.img && <img className="blog-details-cover" src={blog.img} alt={blog.title} />}
                    <div className="blog-details-body">
                        <h2>{blog.title}</h2>
                        <div className="blog-details-meta">
                            <div className="blog-details-author">
                                <div className="blog-details-avatar">
                                    {blog.author?.charAt(0) || '?'}
                                </div>
                                <span>{blog.author}</span>
                            </div>
                        </div>
                        <div className="blog-details-text">{blog.body}</div>
                        <div className="blog-details-actions">
                            <button className="btn btn-secondary" onClick={() => navigate(`/blogs/${id}/edit`)}>
                                ✏️ Edit
                            </button>
                            <button className="btn btn-danger" onClick={handleClick}>
                                🗑️ Delete
                            </button>
                        </div>
                    </div>
                </article>
            )}
        </div>
    );
}

export default BlogDetails;

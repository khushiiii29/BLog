// Blog.jsx
function Blog({ blog }) {
    return (
        <div className="blog-card">
            {blog.img && (
                <div className="blog-card-image-wrapper">
                    <img className="blog-card-image" src={blog.img} alt={blog.title} />
                </div>
            )}
            <div className="blog-card-content">
                <h2 className="blog-card-title">{blog.title}</h2>
                <div className="blog-card-meta">
                    <span className="author-badge">{blog.author}</span>
                    <span>Click to read more →</span>
                </div>
            </div>
        </div>
    );
}

export default Blog;

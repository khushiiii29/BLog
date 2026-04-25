import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router';

function UpdateBlog() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [img, setImg] = useState('');
  const [author, setAuthor] = useState('mario');
  const [isPending, setIsPending] = useState(false);

  useEffect(() => {
    fetch(`/blogs/${id}`)
      .then(res => res.json())
      .then(data => {
        setTitle(data.title);
        setBody(data.body);
        setImg(data.img);
        setAuthor(data.author);
      })
      .catch(err => console.error("Error:", err));
  }, [id]);

  function handleUpdate(e) {
    e.preventDefault();
    setIsPending(true);

    const updatedBlog = { title, body, img, author };

    fetch(`/blogs/${id}`, {
      method: 'PUT',
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(updatedBlog)
    })
      .then(() => {
        setIsPending(false);
        navigate(`/blogs/${id}`);
      })
      .catch(err => {
        setIsPending(false);
        console.error("Error updating:", err);
      });
  }

  return (
    <div className="update-blog">
      <Link to={`/blogs/${id}`} className="back-link">← Back to blog</Link>
      <div className="form-header">
        <h2>Update Blog</h2>
        <p>Make changes to your blog post below.</p>
      </div>
      <div className="form-card">
        <form onSubmit={handleUpdate}>
          <div className="form-group">
            <label>Blog Title</label>
            <input
              type="text"
              required
              placeholder="Enter an engaging title..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label>Cover Image URL</label>
            <input
              type="text"
              required
              placeholder="https://example.com/image.jpg"
              value={img}
              onChange={(e) => setImg(e.target.value)}
            />
            <p className="form-hint">Paste a direct link to an image. Unsplash is a great source!</p>
          </div>
          <div className="form-group">
            <label>Blog Body</label>
            <textarea
              required
              placeholder="Write your story here..."
              value={body}
              onChange={(e) => setBody(e.target.value)}
            ></textarea>
          </div>
          <div className="form-group">
            <label>Author</label>
            <select
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
            >
              <option value="mario">mario</option>
              <option value="yoshi">yoshi</option>
            </select>
          </div>
          <div className="form-actions">
            <button className="btn btn-primary" disabled={isPending}>
              {isPending ? 'Updating...' : 'Update Blog'}
            </button>
            <Link to={`/blogs/${id}`} className="btn btn-secondary">Cancel</Link>
          </div>
        </form>
      </div>
    </div>
  );
}

export default UpdateBlog;


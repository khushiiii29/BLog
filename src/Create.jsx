// Create.jsx
// Create a form with:
//     Blog Title (input)
//     Blog Body (textarea)
//     Author (dropdown)
// Manage form data using:
//     useState
// Handle form submission:
//     Prevent default reload
//     Create a blog object
// Send data to backend:
//     Use fetch()
// POST request to:
//     http://localhost:5000/blogs/
// Redirect user:
//     Use useNavigate
//     Redirect to homepage (/)

import { useState } from "react";
import { useNavigate, Link } from "react-router";

function Create() {
    const [title, setTitle] = useState('');
    const [img, setImg] = useState('');
    const [body, setBody] = useState('');
    const [author, setAuthor] = useState('mario');
    const [isPending, setIsPending] = useState(false);
    const navigate = useNavigate();

    const handlesubmit = (e) => {
        e.preventDefault();
        setIsPending(true);
        const blog = { title, img, body, author };
        fetch('/blogs', {
            method: 'POST',
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(blog)
        }).then(() => {
            setIsPending(false);
            navigate('/');
        }).catch((error) => {
            setIsPending(false);
            console.error("Error adding blog:", error);
        });
    }

    return (
        <div className="create">
            <Link to="/" className="back-link">← Back to all blogs</Link>
            <div className="form-header">
                <h2>Add a New Blog</h2>
                <p>Share your thoughts with the world. Fill in the details below.</p>
            </div>
            <div className="form-card">
                <form onSubmit={handlesubmit}>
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
                        <button className="btn btn-primary" type="submit" disabled={isPending}>
                            {isPending ? 'Adding Blog...' : 'Add Blog'}
                        </button>
                        <Link to="/" className="btn btn-secondary">Cancel</Link>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default Create;

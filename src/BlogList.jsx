// BlogList.jsx
import { Link } from "react-router";
import Blog from "./Blog";
function BlogList({blogs}) {
    return(
        <div className="blog-list">
            {blogs.map((blog) => (
                <div className="blog-preview" key={blog.id}>
                    <Link to={`/blogs/${blog.id}`}>
                        <Blog blog={blog} /> 
                    </Link>
                </div>
            ))}
        </div>
    );
}
export default BlogList;
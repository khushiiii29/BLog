// PageNotFound.jsx
import { Link } from "react-router";

function PageNotFound() {
    return (
        <div className="page-not-found">
            <h2>404</h2>
            <h3>Page Not Found</h3>
            <p>The page you are looking for does not exist. It might have been moved or deleted.</p>
            <Link to="/">← Go Back Home</Link>
        </div>
    );
}

export default PageNotFound;

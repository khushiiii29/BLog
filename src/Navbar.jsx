// Navbar.jsx
import { NavLink } from "react-router";

const Navbar = () => {
  return (
    <nav className="navbar">
      <h1>Khushi's Blog</h1>
      <div className="links">
        <NavLink to="/" className={({ isActive }) => isActive ? 'active' : ''}>Home</NavLink>
        <NavLink to="/create" className={({ isActive }) => isActive ? 'active' : ''}>New Blog</NavLink>
      </div>
    </nav>
  );
}

export default Navbar;

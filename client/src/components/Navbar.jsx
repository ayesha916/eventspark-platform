
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
     <h2>EventSpark</h2>

      <div className="nav-links">
        <Link to="/">Events</Link>
        <Link to="/register">Register</Link>
        <Link to="/admin">Admin Dashboard</Link>
      </div>
    </nav>
  );
}

export default Navbar;

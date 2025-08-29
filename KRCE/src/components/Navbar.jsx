import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <h1>My Website</h1>
      <div className="space-x-4">
        <Link to="/">Home</Link>
        <Link to="/about">About Us</Link>
        <Link to="/contact">Contact</Link>
      </div>
    </nav>
  );
}

export default Navbar;

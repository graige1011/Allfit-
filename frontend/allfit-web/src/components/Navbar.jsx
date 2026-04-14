import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <NavLink to="/" className="logo">
        AllFit
      </NavLink>

      <div className="nav-links">
        <NavLink to="/aanbod">Aanbod</NavLink>
        <NavLink to="/locaties">Locaties</NavLink>
        <NavLink to="/community">Community</NavLink>
        <NavLink to="/lid-worden">Lid worden</NavLink>
        <NavLink to="/contact">Contact</NavLink>
        <NavLink to="/login">Login</NavLink>
        <NavLink to="/dashboard">Dashboard</NavLink>
      </div>
    </nav>
  );
}

export default Navbar;
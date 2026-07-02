import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
const NavBar = ({ toggle, setToggle }) => {
  const { user } = useSelector((state) => state.auth);
  return (
    <nav
      className="navbar"
      style={{
        clipPath: toggle && "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
      }}
    >
      <ul className="nav-links">
        <Link to="/" onClick={() => setToggle(false)} className="nav-link">
          Home
        </Link>
        <Link to="posts" onClick={() => setToggle(false)} className="nav-link">
          Posts
        </Link>
        {user && (
          <Link
            to="posts/create"
            onClick={() => setToggle(false)}
            className="nav-link"
          >
            Create
          </Link>
        )}
        {user?.isAdmin && (
          <Link
            to="dashboard"
            onClick={() => setToggle(false)}
            className="nav-link"
          >
            Dashboard
          </Link>
        )}
      </ul>
    </nav>
  );
};
export default NavBar;

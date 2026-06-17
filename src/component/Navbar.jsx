import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <nav>
      <Link to="/dashboard">Books</Link>
      <Link to="/add-book">Add Book</Link>

      <button onClick={logout}>Logout</button>
    </nav>
  );
}

export default Navbar;
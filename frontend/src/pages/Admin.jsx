import { NavLink, Outlet, useNavigate, Link } from "react-router";
import { logoutAdmin } from "../utils/adminAuth";
import "./Admin.css";

/** Show the admin page layout and navigation. */
const Admin = () => {
  const navigate = useNavigate();

  /** Log out the admin user and go to the homepage. */
  const handleLogout = () => {
    logoutAdmin();
    navigate("/");
  };

  return (
    <div className="admin">
      <aside className="admin-sidebar">
        <div className="admin-brand">
          <Link to="/" className="admin-logo-link">
            <img
              src="/lazypomlogo.png"
              alt="Lazy Pom Cafe"
              className="admin-logo"
            />
          </Link>
        </div>

        <NavLink to="/admin" end className="admin-link">
          Dashboard
        </NavLink>
        <NavLink to="/admin/products" className="admin-link">
          Products
        </NavLink>
        <NavLink to="/admin/gallery" className="admin-link">
          Gallery
        </NavLink>
        <NavLink to="/admin/orders" className="admin-link">
          Orders
        </NavLink>
        <NavLink to="/admin/feedbacks" className="admin-link">
          Feedbacks
        </NavLink>
        <Link to="/" className="admin-link admin-home-link">
          Back to homepage
        </Link>
      </aside>

      <main className="admin-main">
        <div className="admin-header">
          <h1>Dashboard</h1>
          <div className="admin-user">
            <span>admin</span>
            <button
              type="button"
              className="admin-button secondary"
              onClick={handleLogout}
            >
              Log out
            </button>
          </div>
        </div>
        <Outlet />
      </main>
    </div>
  );
};

export default Admin;

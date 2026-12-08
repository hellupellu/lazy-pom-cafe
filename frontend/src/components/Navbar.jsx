import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router";
import "./Navbar.css";
import { isAdminLoggedIn } from "../utils/adminAuth";

const logo = "/lazypomlogo.png";

const Navbar = () => {
  useLocation();

  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const isAdmin = isAdminLoggedIn();
  const isLoggedIn = !!localStorage.getItem("customerToken");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <>
      <div className="navbar-placeholder"></div>

      <header className={isScrolled ? "navbar navbar-scrolled" : "navbar"}>
        <nav
          className={`navbar-left ${menuOpen ? "navbar-mobile-open" : ""}`}
          onClick={() => setMenuOpen(false)}
        >
          <Link
            to="/"
            className="underline"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            Home
          </Link>

          <a href="/#menu" className="underline">
            Menu
          </a>

          <a href="/#gallery" className="underline">
            Gallery
          </a>

          <a href="/#contact" className="underline">
            Contact
          </a>

          <a href="/#location" className="underline">
            Location
          </a>
        </nav>

        <Link
          to="/"
          className="navbar-logo"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <img
            src={logo}
            alt="Lazy Pom Cafe logo"
            width="159"
            height="193"
          ></img>
        </Link>

        <button
          type="button"
          className="navbar-menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? "x" : "≡"}
        </button>

        <nav
          className={`navbar-right ${menuOpen ? "navbar-mobile-open" : ""}`}
          onClick={() => setMenuOpen(false)}
        >
          <Link
            to="/shop"
            className="underline"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            Shop
          </Link>

          <Link
            to="/cart"
            className="underline"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            View cart
          </Link>

          {isAdmin ? (
            <Link to="/admin" className="login-button">
              ADMIN
            </Link>
          ) : isLoggedIn ? (
            <Link
              to="/profile"
              className="login-button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            >
              My Profile
            </Link>
          ) : (
            <Link to="/login" className="login-button">
              Log in
            </Link>
          )}
        </nav>
      </header>
    </>
  );
};

export default Navbar;

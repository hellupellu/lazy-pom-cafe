import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router";
import "./Navbar.css";

const logo = "/lazypomlogo.png";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  useLocation();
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
        <nav className="navbar-left">
          <Link to="/" className="underline">
            Home
          </Link>

          <a href="#gallery" className="underline">
            Gallery
          </a>

          <a href="#contact" className="underline">
            Contact
          </a>
        </nav>

        <Link to="/" className="navbar-logo">
          <img src={logo} alt="Lazy Pom Cafe logo"></img>
        </Link>

        <nav className="navbar-right">
          <Link to="/shop" className="underline">
            Shop
          </Link>

          <Link to="/cart" className="underline">
            View cart
          </Link>

          {isLoggedIn ? (
            <Link to="/profile" className="login-button">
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

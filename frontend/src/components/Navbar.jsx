import { useState, useEffect } from "react";
import { Link } from "react-router";
import "./Navbar.css";

const logo = "/lazypomlogo.png";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header className={`navbar ${isScrolled ? "scrolled" : ""}`}>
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
        <Link to="/login" className="login-button">
          Log in
        </Link>
      </nav>
    </header>
  );
};

export default Navbar;

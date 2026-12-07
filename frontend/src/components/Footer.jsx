import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-logo">
          <img
            src="/lazypomlogo.png"
            alt="Lazy Pom Cafe logo"
            width="159"
            height="193"
          />
        </div>

        <div className="footer-links">
          <a href="/">Home</a>
          <a href="/#menu">Menu</a>
          <a href="/#gallery">Gallery</a>
          <a href="/#contact">Contact</a>
          <a href="/#location">Location</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;

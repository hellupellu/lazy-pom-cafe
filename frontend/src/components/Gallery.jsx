import { useState } from "react";
import "./Gallery.css";

function Gallery() {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <section className="gallery" id="gallery">
      <h2>Gallery</h2>
      <p className="gallery-subtitle">Meet our paw-some regulars!</p>

      <div className="gallery-container">
        <button onClick={() => setSelectedImage("/dog1.jpg")}>
          <img src="/dog1.jpg" alt="One of our furry regulars" />
        </button>

        <button onClick={() => setSelectedImage("/dog2.jpg")}>
          <img src="/dog2.jpg" alt="One of our furry regulars" />
        </button>

        <button onClick={() => setSelectedImage("/dog3.jpg")}>
          <img src="/dog3.jpg" alt="One of our furry regulars" />
        </button>

        <button onClick={() => setSelectedImage("/dog4.jpg")}>
          <img src="/dog4.jpg" alt="One of our furry regulars" />
        </button>
      </div>

      <div className="gallery-invitation">
        <h4>Want to be featured in our gallery?</h4>
        <p>
          {" "}
          We'd love to have your furry friend! Just give one of our staff
          members a little wave during your visit, and we'd be happy to snap a
          photo of your pup!
        </p>
      </div>

      {selectedImage && (
        <div className="image-popup" onClick={() => setSelectedImage(null)}>
          <div
            className="popup-content"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="popup-close"
              onClick={() => setSelectedImage(null)}
              aria-label="Close image"
            >
              &times;
            </button>

            <img src={selectedImage} alt="Enlarged gallery image" />
          </div>
        </div>
      )}
    </section>
  );
}

export default Gallery;

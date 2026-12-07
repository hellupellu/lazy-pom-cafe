import { useEffect, useState } from "react";
import fetchData from "../utils/fetchData";
import "./Gallery.css";

function Gallery() {
  const [selectedImage, setSelectedImage] = useState(null);

  const [images, setImages] = useState([
    { image_id: 1, image_url: "/dog1.jpg" },
    { image_id: 2, image_url: "/dog2.jpg" },
    { image_id: 3, image_url: "/dog3.jpg" },
    { image_id: 4, image_url: "/dog4.jpg" },
  ]);

  useEffect(() => {
    fetchData("/gallery")
      .then(setImages)
      .catch((error) => console.log(error));
  }, []);

  return (
    <section className="gallery" id="gallery">
      <h2>Gallery</h2>
      <p className="gallery-subtitle">Meet our paw-some regulars!</p>

      <div className="gallery-container">
        {images.map((image) => (
          <button
            key={image.image_id}
            onClick={() => setSelectedImage(image.image_url)}
          >
            <img
              src={image.image_url}
              alt="One of our furry regulars"
              loading="lazy"
            />
          </button>
        ))}
      </div>

      <div className="gallery-invitation">
        <h3>Want to be featured in our gallery?</h3>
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

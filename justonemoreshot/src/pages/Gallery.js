import { useState, useEffect } from "react";
import Card from "../components/Card";
//import "./Gallery.css";

function Gallery() {
 const photos = [
  { id: 25, img: "/images/pava25.jpg", text: "The Golden Pup", category: "Life", size: "small" },
  { id: 12, img: "/images/pava12.jpg", text: "Lunar Stillness", category: "Astronomy", size: "large" },
  { id: 13, img: "/images/pava13.jpg", text: "Crimson Petals", category: "Nature", size: "small" },
  { id: 14, img: "/images/pava14.jpg", text: "Urban Muse", category: "Portrait", size: "tall" },
  { id: 20, img: "/images/pava20.webp", text: "Liquid Play", category: "Wildlife", size: "wide" },
  { id: 9, img: "/images/pava9.webp", text: "Floral Bloom", category: "Nature", size: "small" },
  { id: 21, img: "/images/pava21.jpg", text: "Sun-Drenched Bloom", category: "Nature", size: "tall" },
  { id: 22, img: "/images/pava22.avif", text: "The Observer", category: "Wildlife", size: "small" },
  { id: 24, img: "/images/pava24.avif", text: "Noir Elegance", category: "Editorial", size: "tall" },
  { id: 26, img: "/images/pava26.jpg", text: "Quiet Float", category: "Wildlife", size: "small" },
  { id: 27, img: "/images/pava27.jpg", text: "Violet Dream", category: "Nature", size: "small" },
  { id: 28, img: "/images/pava28.webp", text: "The Human Touch", category: "Abstract", size: "wide" }
];
  const [selectedImg, setSelectedImg] = useState(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setSelectedImg(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <div className="gallery-wrapper">
      <header className="gallery-intro">
        <div className="reveal-text">
          <span className="overline">Exhibition 2024</span>
          <h1>Selected Works</h1>
          <p>Exploring the intersection of light, emotion, and timing.</p>
        </div>
      </header>

      <main className="gallery-container">
        <div className="gallery-masonry">
          {photos.map((photo, index) => (
            <div 
              key={photo.id} 
              className="gallery-block"
              onClick={() => setSelectedImg(photo)}
            >
              <div className="image-wrapper">
                <img src={photo.img} alt={photo.text} loading="lazy" />
                <div className="image-overlay">
                  <div className="overlay-content">
                    <span className="category">{photo.category}</span>
                    <h3>{photo.text}</h3>
                    <span className="view-link">View Fullscreen</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      {selectedImg && (
        <div className="gallery-lightbox" onClick={() => setSelectedImg(null)}>
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <img src={selectedImg.img} alt={selectedImg.text} />
            <div className="lightbox-info">
              <h3>{selectedImg.text}</h3>
              <p>{selectedImg.category} — JustOneMoreShot Collection</p>
            </div>
            <button className="close-lightbox" onClick={() => setSelectedImg(null)}>&times;</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Gallery;
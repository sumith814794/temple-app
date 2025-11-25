import React from "react";
import "./Gallery.css";

function Gallery() {
  const images = [
    process.env.PUBLIC_URL + "/gallery/temple1.jpg",
    process.env.PUBLIC_URL + "/gallery/temple2.jpg",
    process.env.PUBLIC_URL + "/gallery/temple3.jpg",
    process.env.PUBLIC_URL + "/gallery/temple4.jpg",
    process.env.PUBLIC_URL + "/gallery/temple5.jpg",
    process.env.PUBLIC_URL + "/gallery/temple6.jpg"
  ];

  return (
    <section id="gallery">
      <h2>ISKCON Temple Gallery</h2>
      <div className="gallery">
        {images.map((img, index) => (
          <div key={index} className="img-card">
            <img src={img} alt={`Temple ${index + 1}`} />
          </div>
        ))}
      </div>
    </section>
  );
}

export default Gallery;

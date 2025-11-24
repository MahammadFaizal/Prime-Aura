import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { products } from "./Collection";

const ProductPage = () => {
  const { id } = useParams();
  const product = products.find(p => p.id === parseInt(id));
  const [currentIndex, setCurrentIndex] = useState(0);

  // Touch positions for swipe
  let touchStartX = 0;
  let touchEndX = 0;

  if (!product) return <p>Product not found</p>;

  const nextImage = () => {
    setCurrentIndex((currentIndex + 1) % product.img.length);
  };

  const prevImage = () => {
    setCurrentIndex((currentIndex - 1 + product.img.length) % product.img.length);
  };

  const handleTouchStart = (e) => {
    touchStartX = e.changedTouches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    touchEndX = e.changedTouches[0].clientX;

    // Detect swipe distance  
    const swipeDistance = touchStartX - touchEndX;

    if (swipeDistance > 60) {
      nextImage(); // swipe left
    } else if (swipeDistance < -60) {
      prevImage(); // swipe right
    }
  };

  return (
    <section className="section">
      <h2 className="section-title">{product.name}</h2>

      <div style={{ display: "flex", gap: "40px", flexWrap: "wrap" }}>
        <div
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <img
            src={product.img[currentIndex]}
            alt={product.name}
            style={{
              width: "100%",
              maxWidth: "500px",
              borderRadius: "20px",
              boxShadow: "0 12px 30px rgba(0,0,0,0.6)"
            }}
          />

          <div style={{ marginTop: "10px", display: "flex", justifyContent: "center", gap: "10px" }}>
            <button onClick={prevImage}>◀</button>
            <span>{currentIndex + 1}/{product.img.length}</span>
            <button onClick={nextImage}>▶</button>
          </div>
        </div>

        <div style={{ maxWidth: "500px" }}>
          <p className="pdesc">{product.fullDesc}</p>
          <p style={{ fontWeight: "bold", marginBottom: "20px" }}>{product.price}</p>

          <a className="buy" href={product.instaLink} target="_blank">
            Buy on Instagram
          </a>

          <div style={{ marginTop: "20px" }}>
            <Link to="/" className="cta">Back to Home</Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductPage;


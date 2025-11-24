import React from "react";
import { Link } from "react-router-dom";

const products = [
  {
    id: 1,
    name: "Arabic Aura",
    desc: "40% off",
    fullDesc: "Arabic Aura watch — 40% off. Premium finish, stylish and modern Arabic Aura design.",
    img: ["/images/image.png","/images/back.png","/images/Screenshot 2025-11-24 192704.png"],
    price: "₹999",
    instaLink: "https://instagram.com/primeaura.hub/",
  },
  {
    id: 2,
    name: "Premium Rolex",
    desc: "Launching Soon",
    fullDesc: "PrimeAura Aura — premium Arabic Aura style watch. Perfect for confident daily wear.",
    img: ["images/Screenshot 2025-11-24 184822.png","images/hero_watch2.png"],
    price: "₹5,999",
    instaLink: "https://instagram.com/primeaura.hub/",
  },
  {
    id: 3,
    name: "Rolex",
    desc: "Launching Soon",
    fullDesc: "PrimeAura Bold — modern, bold style for everyday wear with luxury finishing.",
    img: ["images/Screenshot 2025-11-24 184743.png","images/hero_watch2.png"],
    price: "₹6,499",
    instaLink: "https://instagram.com/primeaura.hub/",
  },
  {
    id: 4,
    name: "Hublot",
    desc: "Launching Soon",
    fullDesc: "PrimeAura Minimal — minimalistic watch with elegant design, wearable daily.",
    img: ["images/Screenshot 2025-11-24 184707.png","images/hero_watch2.png"],
    price: "₹4,499",
    instaLink: "https://instagram.com/primeaura.hub/",
  },
];

const Collection = () => (
  <section id="collection" className="section">
    <h2 className="section-title">Collection</h2>
    <div className="grid">
      {products.map((product) => (
        <article className="card" key={product.id}>
          <img src={product.img[0]} alt={product.name} />
          <h3 className="pname">{product.name}</h3>
          <p className="pdesc">{product.desc}</p>
          <Link className="buy" to={`/product/${product.id}`}>
            Buy Now
          </Link>
        </article>
      ))}
    </div>
  </section>
);

export default Collection;
export { products };

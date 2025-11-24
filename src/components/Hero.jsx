import React from "react";

const Hero = () => (
  <section id="home" className="hero">
    <div>
      <h1 className="headline">
        PrimeAura: Timeless Style, Modern Craftsmanship.
      </h1>
      <p className="lead">
        Discover our premium collection of watches, blending stylish Arabic Aura
        design with contemporary elegance. Built for daily wear with a sharp,
        confident look.
      </p>
      <div>
        <a className="cta" href="#collection">
          Shop Collection <span className="accent">Shop</span>
        </a>
        <a className="cta" href="https://instagram.com/primeaura.hub/" target="_blank">
          <span className="accent">Chat on Instagram</span>
        </a>
      </div>
    </div>

    <div>
      <img className="hero-img" src="images/logo.png" alt="PrimeAura watch" />
    </div>
  </section>
);

export default Hero;

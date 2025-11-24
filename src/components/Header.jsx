import React from "react";

const Header = () => (
  <header className="header">
    <div className="brand">
      <div style={{ lineHeight: 1 }}>
        <div className="brand-title">PrimeAura</div>
        <div className="brand-sub">A perfect blend of tradition & modern minimalism</div>
      </div>
    </div>

    <nav>
      <a href="#home">Home</a>
      <a href="#collection">Collection</a>
      <a href="#about">About</a>
      <a href="#contact">Contact</a>
    </nav>
  </header>
);

export default Header;

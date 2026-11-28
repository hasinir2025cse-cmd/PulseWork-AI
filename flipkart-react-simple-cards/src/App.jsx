import React from "react";
import "./App.css";

// Four small cards at the top
const popularCards = [
  {
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500",
    title: "Comfy Feels",
    offer: "From ₹199"
  },
  {
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
    title: "Deal of the Day",
    offer: "From ₹99"
  },
  {
    image: "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=500",
    title: "Earbuds & Audio",
    offer: "Min. 50% Off"
  },
  {
    image: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=500",
    title: "Best Deal Ever",
    offer: "From ₹199"
  }
];

// Three large cards in the middle
const largeCards = [
  {
    image: "https://images.unsplash.com/photo-1591189863430-ab87e120f312?w=800",
    title: "Kitchen Choppers",
    offer: "Under ₹299"
  },
  {
    image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=800",
    title: "Home Essentials",
    offer: "Min. 55% Off"
  },
  {
    image: "https://images.unsplash.com/photo-1584990347449-a3d7bca8d5c4?w=800",
    title: "Kitchen & Cookware",
    offer: "Min. 50% Off"
  }
];

// Four small cards at the bottom
const bottomCards = [
  {
    image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=500",
    title: "Made for Motion",
    offer: "Min. 55% Off"
  },
  {
    image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=500",
    title: "Beauty Essentials",
    offer: "From ₹155"
  },
  {
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500",
    title: "Sports Shoes",
    offer: "Min. 60% Off"
  },
  {
    image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=500",
    title: "Personal Care",
    offer: "Special Offers"
  }
];

// Small card design
function SmallCard({ card }) {
  return (
    <div className="small-card">
      <img src={card.image} alt={card.title} />
      <p>{card.title}</p>
      <strong>{card.offer}</strong>
    </div>
  );
}

// Large card design
function LargeCard({ card }) {
  return (
    <div className="large-card">
      <img src={card.image} alt={card.title} />
      <div className="offer">{card.offer}</div>
      <p>{card.title}</p>
    </div>
  );
}

function App() {
  return (
    <div className="page">

      <section>
        <h2>Popular Picks</h2>
        <div className="small-grid">
          {popularCards.map((card) => (
            <SmallCard key={card.title} card={card} />
          ))}
        </div>
      </section>

      <section>
        <h2>Value 365</h2>
        <div className="large-grid">
          {largeCards.map((card) => (
            <LargeCard key={card.title} card={card} />
          ))}
        </div>
      </section>

      <section>
        <h2>Brands in Spotlight</h2>
        <div className="small-grid">
          {bottomCards.map((card) => (
            <SmallCard key={card.title} card={card} />
          ))}
        </div>
      </section>

    </div>
  );
}

export default App;

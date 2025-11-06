import React from "react";
import "../home.css";

const Home = () => {
  return (
    <div className="home">
      <section className="hero">
        <div className="overlay">
          <h1>Welcome to Twilling Tastes</h1>
          <p>Where fine dining meets cozy stays. Taste the craft, feel the comfort.</p>
          <div className="hero-buttons">
            <button>Explore Menu</button>
            <button>Book a Table</button>
            <button>Book a Suite</button>
            <button>Private Events</button>
          </div>
        </div>
      </section>

      <section className="why">
        <h2>Why Guests Love Us</h2>
        <p>Farm-to-table ingredients, seasonal menus, and suites designed for unwinding.</p>
        <div className="cards">
          <img src="/food1.jpg" alt="Dish 1" />
          <img src="/food2.jpg" alt="Dish 2" />
          <img src="/drink1.jpg" alt="Drink" />
        </div>
      </section>
    </div>
  );
};

export default Home;

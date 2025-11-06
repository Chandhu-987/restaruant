import React from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import "../home.css";

function Main() {
  const navigate = useNavigate();

  return (
    <>
      <Navbar />
      <main className="home">
        <section className="hero-section" role="banner" aria-label="Welcome">
          <div className="hero-overlay"></div>
          <div className="hero">
            <div className="hero-content">
              <h1>Welcome to Twilling Tastes</h1>
              <p>Where fine dining meets cozy stays. Taste the craft, feel the comfort.</p>
              <div className="buttons">
                <button onClick={() => navigate("/menu")}>Explore Menu</button>
                <button className="outline" onClick={() => navigate("/book/table")}>Book a Table</button>
                <button className="outline" onClick={() => navigate("/book/suite")}>Book a Suite</button>
                <button className="outline" onClick={() => navigate("/events")}>Private Events</button>
              </div>
            </div>
          </div>
        </section>

        <section className="why">
          <h2>Why Guests Love Us</h2>
          <p>Farm-to-table ingredients, seasonal menus, and suites designed for unwinding.</p>
          <div className="grid">
            <div className="card c1"><span>Signature Dishes</span></div>
            <div className="card c2"><span>Fresh Greens</span></div>
            <div className="card c3"><span>Crafted Drinks</span></div>
            <div className="card c4"><span>Cozy Suites</span></div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

export default Main;

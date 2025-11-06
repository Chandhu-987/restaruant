import React from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";

function Menu() {
  return (
    <>
      <Navbar />
      <div style={{ padding: 40, textAlign: "center" }}>
        <h1>Menu</h1>
        <p>Explore our seasonal dishes and signature specials.</p>
      </div>
      <Footer />
    </>
  );
}

export default Menu;

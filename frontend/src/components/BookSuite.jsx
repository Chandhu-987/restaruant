import React from "react";

function BookSuite() {
  const section = {
    minHeight: "80vh",
    background: "linear-gradient(135deg, #fefcf8, #fff2e6)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    textAlign: "center",
    padding: "40px",
  };

  const heading = {
    fontSize: "36px",
    color: "#333",
    marginBottom: "10px",
  };

  const form = {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    width: "100%",
    maxWidth: "400px",
  };

  const input = {
    width: "100%",
    padding: "10px",
    margin: "8px 0",
    border: "1px solid #ccc",
    borderRadius: "6px",
    fontSize: "15px",
  };

  const button = {
    backgroundColor: "#ff9800",
    color: "#fff",
    border: "none",
    padding: "10px 20px",
    borderRadius: "6px",
    marginTop: "10px",
    fontWeight: "bold",
    cursor: "pointer",
  };

  return (
    <section style={section}>
      <h1 style={heading}>Book Your Luxury Suite</h1>
      <p style={{ color: "#666", marginBottom: "20px" }}>
        Relax in style. Choose your stay dates below.
      </p>
      <form style={form}>
        <input style={input} type="text" placeholder="Full Name" />
        <input style={input} type="email" placeholder="Email Address" />
        <input style={input} type="text" placeholder="Check-in Date" />
        <input style={input} type="text" placeholder="Check-out Date" />
        <select style={input}>
          <option>Deluxe Suite</option>
          <option>Premium Suite</option>
          <option>Executive Suite</option>
        </select>
        <button style={button}>Confirm Booking</button>
      </form>
    </section>
  );
}

export default BookSuite;

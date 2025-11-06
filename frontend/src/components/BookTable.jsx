import React from "react";

function BookTable() {
  const section = {
    minHeight: "80vh",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    background: "linear-gradient(135deg, #fff8f0, #ffe5c3)",
    padding: "40px",
  };

  const heading = {
    fontSize: "36px",
    color: "#333",
    marginBottom: "15px",
  };

  const input = {
    width: "300px",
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
      <h1 style={heading}>Reserve Your Table</h1>
      <p style={{ color: "#666", marginBottom: "20px" }}>
        Enjoy an unforgettable dining experience. Book your table now!
      </p>
      <form style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
        <input style={input} type="text" placeholder="Full Name" />
        <input style={input} type="email" placeholder="Email Address" />
        <input style={input} type="text" placeholder="Date (DD-MM-YYYY)" />
        <input style={input} type="number" placeholder="No. of Guests" />
        <button style={button}>Confirm Booking</button>
      </form>
    </section>
  );
}

export default BookTable;

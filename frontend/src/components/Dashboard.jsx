import React from "react";

function Dashboard() {
  const section = {
    minHeight: "80vh",
    background: "#fefbf6",
    padding: "50px 30px",
  };

  const heading = {
    fontSize: "36px",
    color: "#333",
    textAlign: "center",
    marginBottom: "30px",
  };

  const grid = {
    display: "flex",
    justifyContent: "center",
    flexWrap: "wrap",
    gap: "25px",
  };

  const card = {
    width: "250px",
    backgroundColor: "#fff",
    borderRadius: "12px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
    padding: "20px",
    textAlign: "center",
  };

  const title = {
    fontSize: "18px",
    color: "#ff9800",
    marginBottom: "10px",
  };

  const value = {
    fontSize: "28px",
    color: "#333",
    fontWeight: "bold",
  };

  return (
    <section style={section}>
      <h1 style={heading}>Dashboard Overview</h1>
      <div style={grid}>
        <div style={card}>
          <div style={title}>Total Bookings</div>
          <div style={value}>120</div>
        </div>
        <div style={card}>
          <div style={title}>Ongoing Orders</div>
          <div style={value}>36</div>
        </div>
        <div style={card}>
          <div style={title}>Events Hosted</div>
          <div style={value}>18</div>
        </div>
        <div style={card}>
          <div style={title}>Happy Guests</div>
          <div style={value}>350+</div>
        </div>
      </div>
    </section>
  );
}

export default Dashboard;

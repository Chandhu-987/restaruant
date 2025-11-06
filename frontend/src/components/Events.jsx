import React from "react";

function Events() {
  const section = {
    minHeight: "80vh",
    padding: "60px 40px",
    backgroundColor: "#fffdf8",
    textAlign: "center",
  };

  const heading = {
    fontSize: "36px",
    color: "#333",
    marginBottom: "15px",
  };

  const cardContainer = {
    display: "flex",
    justifyContent: "center",
    gap: "20px",
    flexWrap: "wrap",
    marginTop: "30px",
  };

  const card = {
    width: "300px",
    borderRadius: "10px",
    overflow: "hidden",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    backgroundColor: "#fff",
  };

  const img = {
    width: "100%",
    height: "200px",
    objectFit: "cover",
  };

  const text = {
    padding: "15px",
    color: "#555",
  };

  return (
    <section style={section}>
      <h1 style={heading}>Private Events & Celebrations</h1>
      <p style={{ color: "#666", maxWidth: "600px", margin: "0 auto" }}>
        Host your special occasions with us — weddings, birthdays, and corporate gatherings.
      </p>

      <div style={cardContainer}>
        <div style={card}>
          <img
            style={img}
            src="https://images.unsplash.com/photo-1519677100203-a0e668c92439?auto=format&fit=crop&w=600&q=60"
            alt="wedding"
          />
          <div style={text}>Elegant Wedding Receptions</div>
        </div>

        <div style={card}>
          <img
            style={img}
            src="https://images.unsplash.com/photo-1528715471579-d1bcf0ba5e38?auto=format&fit=crop&w=600&q=60"
            alt="birthday"
          />
          <div style={text}>Fun Birthday Parties</div>
        </div>

        <div style={card}>
          <img
            style={img}
            src="https://images.unsplash.com/photo-1598970434795-0c54fe7c0642?auto=format&fit=crop&w=600&q=60"
            alt="corporate"
          />
          <div style={text}>Professional Corporate Events</div>
        </div>
      </div>
    </section>
  );
}

export default Events;

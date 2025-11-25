import React, { useState } from "react";
import "./BookingSystem.css";

function BookingSystem() {
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [confirmed, setConfirmed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setConfirmed(true);
  };

  return (
    <section id="booking">
      <h2>Book a Visit</h2>

      {!confirmed ? (
        <form onSubmit={handleSubmit} className="booking-form">
          <input
            type="text"
            placeholder="Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
          />

          <button type="submit">Confirm Booking</button>
        </form>
      ) : (
        <div className="confirmation-card">
          <h3>Booking Confirmed 🎉</h3>
          <p><strong>Name:</strong> {name}</p>
          <p><strong>Date:</strong> {date}</p>

          <div className="badge">See You Soon at the Temple 🙏</div>

          <button 
            className="new-booking-btn" 
            onClick={() => setConfirmed(false)}
          >
            Book Again
          </button>
        </div>
      )}
    </section>
  );
}

export default BookingSystem;

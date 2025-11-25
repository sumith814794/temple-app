import React, { useState } from "react";
import "./DonationPortal.css";

function DonationPortal() {
  const [amount, setAmount] = useState("");

  const handleDonate = () => {
    if (!amount) {
      alert("Please select or enter a donation amount.");
      return;
    }
    alert(`Thank you for donating ₹${amount}! Your support is appreciated.`);
  };

  return (
    <section id="donation" className="donation-section">
      <h2 className="donation-title">Donation Portal</h2>
      <p className="donation-text">
        Your generous contribution helps in temple maintenance, prasadam distribution,
        and spiritual programs.
      </p>

      <div className="donation-card">
        <h3>Select Donation Amount</h3>

        <div className="amount-buttons">
          {["100", "500", "1000", "2000"].map((amt) => (
            <button 
              key={amt}
              className={`amt-btn ${amount === amt ? "active" : ""}`}
              onClick={() => setAmount(amt)}
            >
              ₹{amt}
            </button>
          ))}
        </div>

        <input 
          type="number"
          placeholder="Enter custom amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="amount-input"
        />

        <button className="donate-btn" onClick={handleDonate}>
          Donate Now
        </button>
      </div>
    </section>
  );
}

export default DonationPortal;
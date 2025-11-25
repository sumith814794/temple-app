import React, { useState } from "react";
import Navbar from "./components/Navbar";
import TempleInfo from "./components/TempleInfo";
import BookingSystem from "./components/BookingSystem";
import Gallery from "./components/Gallery";
import VirtualTour from "./components/VirtualTour";
import DonationPortal from "./components/DonationPortal";
import EventCalendar from "./components/EventCalendar";
import ContactUs from "./components/ContactUs";
import Login from "./Login";  // ✅ Import Login component
import "./App.css";

function App() {
  const [activeTab, setActiveTab] = useState("info");
  const [loggedIn, setLoggedIn] = useState(false); // ✅ Login state

  // 👉 If not logged in → show only Login page
  if (!loggedIn) {
    return <Login onLogin={setLoggedIn} />;
  }

  // 👉 If logged in → show the temple website
  const renderTab = () => {
    switch (activeTab) {
      case "info": return <TempleInfo />;
      case "booking": return <BookingSystem />;
      case "gallery": return <Gallery />;
      case "tour": return <VirtualTour />;
      case "donation": return <DonationPortal />;
      case "events": return <EventCalendar />;
      case "contact": return <ContactUs />;
      default: return <TempleInfo />;
    }
  };

  return (
    <div>
      <Navbar />

      <div className="tabs">
        <button className={activeTab === "info" ? "active" : ""} onClick={() => setActiveTab("info")}>Info</button>
        <button className={activeTab === "booking" ? "active" : ""} onClick={() => setActiveTab("booking")}>Book Visit</button>
        <button className={activeTab === "gallery" ? "active" : ""} onClick={() => setActiveTab("gallery")}>Gallery</button>
        <button className={activeTab === "tour" ? "active" : ""} onClick={() => setActiveTab("tour")}>Virtual Tour</button>
        <button className={activeTab === "donation" ? "active" : ""} onClick={() => setActiveTab("donation")}>Donate</button>
        <button className={activeTab === "events" ? "active" : ""} onClick={() => setActiveTab("events")}>Events</button>
        <button className={activeTab === "contact" ? "active" : ""} onClick={() => setActiveTab("contact")}>Contact</button>

        {/* Logout button */}
        <button className="logout-btn" onClick={() => setLoggedIn(false)}>Logout</button>
      </div>

      <div className="tab-content">
        {renderTab()}
      </div>
    </div>
  );
}

export default App;

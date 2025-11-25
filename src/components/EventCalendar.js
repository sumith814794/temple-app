import React from "react";
import "./EventCalendar.css";

function EventCalendar() {
  const events = [
    { date: "2025-12-01", name: "Festival of Lights" },
    { date: "2025-12-15", name: "Community Gathering" },
  ];

  return (
    <section id="events" className="event-section">
      <h2 className="event-title">📅 Upcoming Events</h2>

      <div className="event-list">
        {events.map((event, index) => (
          <div className="event-card" key={index}>
            <div className="event-date">
              {new Date(event.date).toLocaleDateString("en-IN", {
                day: "2-digit",
                month: "short",
                year: "numeric",
              })}
            </div>
            <div className="event-name">{event.name}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default EventCalendar;

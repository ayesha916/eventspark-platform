
import { useEffect, useState } from "react";

function Events() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL || ""}/api/events`)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Unable to fetch events.");
        }
        return response.json();
      })
      .then((data) => {
        setEvents(data);
        setLoading(false);
      })
      .catch(() => {
        setError("Unable to load events. Please try again later.");
        setLoading(false);
      });
  }, []);

  return (
    <div className="page">
      <div className="hero">
        <span className="hero-tag">YOUR NEXT EXPERIENCE STARTS HERE</span>
        <h1>
          Discover Events.
          <br />
          Create Memories.
        </h1>
        <p>
          Find exciting events, connect with people and reserve your spot.
        </p>
        <a href="/register" className="hero-button">
          Book Your Tickets →
        </a>
      </div>

      <div className="section-heading">
        <div>
          <h2>Explore Upcoming Events</h2>
          <p>Find something exciting to be part of.</p>
        </div>
      </div>

      {loading && <p>Loading events...</p>}
      {error && <p>{error}</p>}

      {!loading && !error && events.length === 0 && (
        <p>No events available right now.</p>
      )}

      {!loading && !error && (
        <div className="event-grid">
          {events.map((event) => {
            const seats = Number(event.available_seats) || 0;
            const status = seats > 0 ? "Available" : "Waitlist";

            const eventDate = new Date(event.event_date);
            const formattedDate = isNaN(eventDate.getTime())
              ? event.event_date
              : eventDate.toLocaleDateString("en-IN", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                });

            return (
              <div className="event-card" key={event.id}>
                <div className="event-image">
                  <span>EVENT</span>
                  <div className="event-symbol">✦</div>
                </div>

                <div className="event-content">
                  <span className={`status ${status.toLowerCase()}`}>
                    {status}
                  </span>
                  <h3>{event.title}</h3>
                  <p>📅 {formattedDate}</p>
                  <p>📍 {event.location}</p>
                  <p>🎟️ {seats} seats available</p>
                  <a href={`/register?event=${event.id}`} className="event-button">
                    {status === "Available" ? "Register Now" : "Join Waitlist"}
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default Events;

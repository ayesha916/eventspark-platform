
import { useEffect, useState } from "react";

const API_URL = import.meta.env.VITE_API_URL || "";

function Register() {
  const [events, setEvents] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [eventId, setEventId] = useState("");
  const [ticketCount, setTicketCount] = useState("1");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);

  useEffect(() => {
    fetch(`${API_URL}/api/events`)
      .then((response) => {
        if (!response.ok) throw new Error("Failed to load events");
        return response.json();
      })
      .then((data) => {
        setEvents(data);
        if (data.length > 0) {
          const requested = new URLSearchParams(window.location.search).get("event");
          const match = data.find((event) => String(event.id) === requested);
          setEventId(String((match || data[0]).id));
        }
        setLoading(false);
      })
      .catch(() => {
        setError("Unable to load events. Please try again.");
        setLoading(false);
      });
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setResult(null);
    setSubmitting(true);

    try {
      const response = await fetch(`${API_URL}/api/bookings`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          event_id: Number(eventId),
          attendee_name: name,
          attendee_email: email,
          ticket_count: Number(ticketCount),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Registration failed");
      }

      setResult(data);
      setName("");
      setEmail("");
      setTicketCount("1");
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="page register-page">
      <div className="register-heading">
        <span className="hero-tag">SECURE YOUR SPOT</span>
        <h1>Book Your Tickets</h1>
        <p>You're just a few steps away from an amazing experience.</p>
      </div>

      <div className="booking-layout">
        <div className="booking-form">
          <h2>Attendee Details</h2>
          <p className="form-description">
            Enter your details to reserve your tickets.
          </p>

          <form onSubmit={handleSubmit}>
            <label>Full Name</label>
            <input
              type="text"
              placeholder="Enter your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />

            <label>Email Address</label>
            <input
              type="email"
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <label>Select Event</label>
            <select
              value={eventId}
              onChange={(e) => setEventId(e.target.value)}
              required
              disabled={loading || events.length === 0}
            >
              {loading && <option value="">Loading events...</option>}
              {!loading && events.length === 0 && (
                <option value="">No events available</option>
              )}
              {events.map((event) => (
                <option key={event.id} value={event.id}>
                  {event.title}
                </option>
              ))}
            </select>

            <label>Number of Tickets</label>
            <select
              value={ticketCount}
              onChange={(e) => setTicketCount(e.target.value)}
            >
              <option value="1">1 Ticket</option>
              <option value="2">2 Tickets</option>
            </select>

            {error && <p className="error-message">{error}</p>}

            {result && (
              <div className="success-message">
                <h3>
                  {result.bookingStatus === "confirmed"
                    ? "Booking Confirmed!"
                    : "Added to Waitlist!"}
                </h3>
                <p>{result.message}</p>
                {result.ticketCode && (
                  <p>
                    Your Ticket Code: <strong>{result.ticketCode}</strong>
                  </p>
                )}
                <p>Booking ID: {result.bookingId}</p>
              </div>
            )}

            <button
              type="submit"
              className="booking-button"
              disabled={submitting || loading || events.length === 0}
            >
              {submitting ? "Processing..." : "Confirm Registration →"}
            </button>

            <p className="secure-note">
              🔒 Your booking details are kept secure.
            </p>
          </form>
        </div>

        <div className="booking-summary">
          <div className="summary-icon">🎟️</div>
          <span>YOUR NEXT EXPERIENCE</span>
          <h2>Make memories that last.</h2>
          <p>
            Reserve your place, meet new people and enjoy unforgettable
            experiences.
          </p>

          <div className="summary-divider"></div>

          <p>✓ Simple registration</p>
          <p>✓ Booking confirmation</p>
          <p>✓ Automatic waitlist updates</p>
        </div>
      </div>
    </div>
  );
}

export default Register;

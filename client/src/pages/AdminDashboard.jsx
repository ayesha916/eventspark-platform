
import { useEffect, useState } from "react";

const API_URL = import.meta.env.VITE_API_URL || "";

function AdminDashboard() {
  const [events, setEvents] = useState([]);
  const [registrants, setRegistrants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    event_date: "",
    location: "",
    seat_limit: 30,
  });

  async function fetchDashboardData() {
    try {
      setError("");

      const response = await fetch(`${API_URL}/api/events`);

      if (!response.ok) {
        throw new Error("Unable to load events.");
      }

      const eventData = await response.json();
      setEvents(eventData);

      const bookingResponses = await Promise.all(
        eventData.map(async (event) => {
          const res = await fetch(
            `${API_URL}/api/events/${event.id}/bookings`
          );

          if (!res.ok) {
            throw new Error("Unable to load bookings.");
          }

          return res.json();
        })
      );

      const allRegistrants = bookingResponses.flatMap((data) =>
        data.registrants.map((person) => ({
          ...person,
          event:
            eventData.find(
              (event) => String(event.id) === String(data.eventId)
            )?.title || "Unknown Event",
        }))
      );

      setRegistrants(allRegistrants);
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchDashboardData();
    }, 0);

    return () => clearTimeout(timer);
  }, []);

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }

  async function handleCreateEvent(e) {
    e.preventDefault();

    try {
      setSaving(true);
      setError("");

      const response = await fetch(`${API_URL}/api/events`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          seat_limit: Number(formData.seat_limit),
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Event creation failed.");
      }

      alert("Event created successfully!");

      setFormData({
        title: "",
        description: "",
        event_date: "",
        location: "",
        seat_limit: 30,
      });

      setShowForm(false);
      await fetchDashboardData();
    } catch (err) {
      setError(err.message || "Unable to create event.");
    } finally {
      setSaving(false);
    }
  }

  const confirmedTickets = registrants
    .filter((person) => person.booking_status === "confirmed")
    .reduce(
      (total, person) => total + Number(person.ticket_count),
      0
    );

  const waitlistCount = registrants.filter(
    (person) => person.booking_status === "waitlisted"
  ).length;

  const formatStatus = (status) =>
    status.charAt(0).toUpperCase() + status.slice(1);

  return (
    <div className="page admin-page">
      <div className="admin-heading">
        <div>
          <span className="hero-tag">EVENT MANAGEMENT</span>
          <h1>Admin Dashboard</h1>
          <p>Monitor your events and manage attendee registrations.</p>
        </div>

        <button
          type="button"
          className="create-event-btn"
          onClick={() => setShowForm((previous) => !previous)}
        >
          {showForm ? "Close Form" : "+ Create New Event"}
        </button>
      </div>

      {showForm && (
        <div className="registrants-section">
          <h2>Create New Event</h2>

          <form onSubmit={handleCreateEvent}>
            <p>
              <label>Event Title</label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="Enter event title"
                required
              />
            </p>

            <p>
              <label>Description</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Enter event description"
                required
              />
            </p>

            <p>
              <label>Event Date and Time</label>
              <input
                type="datetime-local"
                name="event_date"
                value={formData.event_date}
                onChange={handleChange}
                required
              />
            </p>

            <p>
              <label>Location</label>
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                placeholder="Enter location"
                required
              />
            </p>

            <p>
              <label>Seat Limit</label>
              <input
                type="number"
                name="seat_limit"
                min="1"
                value={formData.seat_limit}
                onChange={handleChange}
                required
              />
            </p>

            <button type="submit" disabled={saving}>
              {saving ? "Creating..." : "Create Event"}
            </button>
          </form>
        </div>
      )}

      {error && <p className="error-message">{error}</p>}

      {loading ? (
        <p>Loading dashboard data...</p>
      ) : (
        <>
          <div className="stats-grid">
            <div className="stat-card">
              <span>Total Events</span>
              <h2>{events.length}</h2>
              <p>Events created</p>
            </div>

            <div className="stat-card">
              <span>Total Registrations</span>
              <h2>{registrants.length}</h2>
              <p>Attendee registrations</p>
            </div>

            <div className="stat-card">
              <span>Confirmed Tickets</span>
              <h2>{confirmedTickets}</h2>
              <p>Seats reserved</p>
            </div>

            <div className="stat-card">
              <span>Waitlist</span>
              <h2>{waitlistCount}</h2>
              <p>Waiting for seats</p>
            </div>
          </div>

          <div className="registrants-section">
            <h2>Recent Registrants</h2>
            <p>View attendee information and booking status.</p>

            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th>Attendee</th>
                    <th>Email</th>
                    <th>Event</th>
                    <th>Tickets</th>
                    <th>Status</th>
                  </tr>
                </thead>

                <tbody>
                  {registrants.length > 0 ? (
                    registrants.map((person) => (
                      <tr key={person.id}>
                        <td>{person.attendee_name}</td>
                        <td>{person.attendee_email}</td>
                        <td>{person.event}</td>
                        <td>{person.ticket_count}</td>
                        <td>
                          <span
                            className={`admin-status ${person.booking_status}`}
                          >
                            {formatStatus(person.booking_status)}
                          </span>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="5">No registrations found.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default AdminDashboard;

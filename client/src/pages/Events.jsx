
function Events() {
  const events = [
    {
      id: 1,
      title: "Tech Innovation Summit 2027",
      date: "15 January 2027",
      location: "Bangalore, India",
      seats: 50,
      status: "Available",
      category: "TECHNOLOGY",
    },
    {
      id: 2,
      title: "Creative Design Conference",
      date: "22 January 2027",
      location: "Bangalore, India",
      seats: 0,
      status: "Waitlist",
      category: "DESIGN",
    },
    {
      id: 3,
      title: "Startup Founders Meetup",
      date: "5 February 2027",
      location: "Bangalore, India",
      seats: 0,
      status: "Full",
      category: "BUSINESS",
    },
  ];

  return (
    <div className="page">
      <div className="hero">
        <span className="hero-tag">YOUR NEXT EXPERIENCE STARTS HERE</span>
        <h1>Discover Events.<br />Create Memories.</h1>
        <p>Find exciting events, connect with people and reserve your spot.</p>
        <a href="/register" className="hero-button">Book Your Tickets →</a>
      </div>

      <div className="section-heading">
        <div>
          <h2>Explore Upcoming Events</h2>
          <p>Find something exciting to be part of.</p>
        </div>
      </div>

      <div className="event-grid">
        {events.map((event) => (
          <div className="event-card" key={event.id}>
            <div className="event-image">
              <span>{event.category}</span>
              <div className="event-symbol">✦</div>
            </div>

            <div className="event-content">
              <span className={`status ${event.status.toLowerCase()}`}>
                {event.status}
              </span>

              <h3>{event.title}</h3>

              <p>📅 {event.date}</p>
              <p>📍 {event.location}</p>
              <p>🎟️ {event.seats} seats available</p>

              <a href="/register" className="event-button">
{event.status === "Available" ? "Register Now" : "Join Waitlist"}              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Events;

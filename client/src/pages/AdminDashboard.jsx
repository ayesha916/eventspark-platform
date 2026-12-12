
function AdminDashboard() {
  const registrants = [
    {
      id: 1,
      name: "Ayesha Siddika",
      email: "ayesha@example.com",
      event: "Tech Innovation Summit",
      tickets: 2,
      status: "Confirmed",
    },
    {
      id: 2,
      name: "Rahul Kumar",
      email: "rahul@example.com",
      event: "Creative Design Conference",
      tickets: 1,
      status: "Waitlist",
    },
    {
      id: 3,
      name: "Priya Sharma",
      email: "priya@example.com",
      event: "Startup Founders Meetup",
      tickets: 1,
      status: "Confirmed",
    },
  ];

  return (
    <div className="page admin-page">
      <div className="admin-heading">
        <div>
          <span className="hero-tag">EVENT MANAGEMENT</span>
          <h1>Admin Dashboard</h1>
          <p>Monitor your events and manage attendee registrations.</p>
        </div>

        <button type="button" className="create-event-btn">
          + Create New Event
        </button>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <span>Total Events</span>
          <h2>3</h2>
          <p>Events created</p>
        </div>

        <div className="stat-card">
          <span>Total Registrations</span>
          <h2>3</h2>
          <p>Attendee registrations</p>
        </div>

        <div className="stat-card">
          <span>Confirmed Tickets</span>
          <h2>3</h2>
          <p>Seats reserved</p>
        </div>

        <div className="stat-card">
          <span>Waitlist</span>
          <h2>1</h2>
          <p>Waiting for seats</p>
        </div>
      </div>

      <div className="registrants-section">
        <h2>Recent Registrants</h2>
        <p>View and manage attendee information.</p>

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
              {registrants.map((person) => (
                <tr key={person.id}>
                  <td>{person.name}</td>
                  <td>{person.email}</td>
                  <td>{person.event}</td>
                  <td>{person.tickets}</td>
                  <td>
                    <span className={`admin-status ${person.status.toLowerCase()}`}>
                      {person.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;

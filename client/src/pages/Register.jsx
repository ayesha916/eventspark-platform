
function Register() {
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

          <form>
            <label>Full Name</label>
            <input
              type="text"
              placeholder="Enter your full name"
              required
            />

            <label>Email Address</label>
            <input
              type="email"
              placeholder="Enter your email address"
              required
            />

            <label>Select Event</label>
            <select required defaultValue="Tech Innovation Summit 2027">
              <option>Tech Innovation Summit 2027</option>
              <option>Creative Design Conference</option>
              <option>Startup Founders Meetup</option>
            </select>

            <label>Number of Tickets</label>
            <select required defaultValue="1">
              <option value="1">1 Ticket</option>
              <option value="2">2 Tickets</option>
            </select>

            <button type="button" className="booking-button">
              Confirm Registration →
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
          <p>✓ Booking confirmation by email</p>
          <p>✓ Automatic waitlist updates</p>
        </div>
      </div>
    </div>
  );
}

export default Register;

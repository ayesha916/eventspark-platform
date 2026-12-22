
const fs = require("fs");
const path = require("path");
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const db = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

// Health check
app.get("/api/health", (req, res) => {
  res.json({
    message: "Event Ticketing API is running!"
  });
});

// Get all events
app.get("/api/events", async (req, res) => {
  try {
    const [events] = await db.query(
      "SELECT * FROM events ORDER BY event_date ASC"
    );

    res.json(events);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Failed to fetch events"
    });
  }
});

// Create a new event
app.post("/api/events", async (req, res) => {
  try {
    const {
      title,
      description,
      event_date,
      location,
      seat_limit
    } = req.body;

    if (!title || !event_date || !location || !seat_limit) {
      return res.status(400).json({
        message: "Please provide all required event details"
      });
    }

    if (!Number.isInteger(Number(seat_limit)) || Number(seat_limit) <= 0) {
      return res.status(400).json({
        message: "Seat limit must be a positive whole number"
      });
    }

    const [result] = await db.query(
      `INSERT INTO events
       (title, description, event_date, location, seat_limit, available_seats)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [
        title,
        description || null,
        event_date,
        location,
        Number(seat_limit),
        Number(seat_limit)
      ]
    );

    res.status(201).json({
      message: "Event created successfully",
      eventId: result.insertId
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Failed to create event"
    });
  }
});

// Create a booking
app.post("/api/bookings", async (req, res) => {
  const { event_id, attendee_name, attendee_email, ticket_count } = req.body;

  if (!event_id || !attendee_name || !attendee_email || !ticket_count) {
    return res.status(400).json({
      message: "Please provide all booking details"
    });
  }

  if (![1, 2].includes(Number(ticket_count))) {
    return res.status(400).json({
      message: "You can book a maximum of 2 tickets"
    });
  }

  const connection = await db.getConnection();

  try {
    await connection.beginTransaction();

    // Lock the event row to prevent overbooking
    const [events] = await connection.query(
      "SELECT * FROM events WHERE id = ? FOR UPDATE",
      [event_id]
    );

    if (events.length === 0) {
      await connection.rollback();
      return res.status(404).json({
        message: "Event not found"
      });
    }

    const event = events[0];

    // Check if attendee already has a booking
    const [existingBookings] = await connection.query(
      `SELECT SUM(ticket_count) AS total
       FROM bookings
       WHERE event_id = ? AND attendee_email = ?
       AND booking_status IN ('confirmed', 'waitlisted')`,
      [event_id, attendee_email]
    );

    const alreadyBooked = Number(existingBookings[0].total || 0);

    if (alreadyBooked + Number(ticket_count) > 2) {
      await connection.rollback();
      return res.status(400).json({
        message: "Maximum 2 tickets allowed per person for this event"
      });
    }

    let status = "confirmed";
    let ticketCode = null;

    if (event.available_seats >= Number(ticket_count)) {
      await connection.query(
        "UPDATE events SET available_seats = available_seats - ? WHERE id = ?",
        [Number(ticket_count), event_id]
      );

      ticketCode = "EVT-" + Date.now();
    } else {
      status = "waitlisted";
    }

    const [result] = await connection.query(
      `INSERT INTO bookings
       (event_id, attendee_name, attendee_email, ticket_count, booking_status, ticket_code)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [event_id, attendee_name, attendee_email, Number(ticket_count), status, ticketCode]
    );

    await connection.commit();

    res.status(201).json({
      message: status === "confirmed"
        ? "Booking confirmed successfully"
        : "Event is full. You have been added to the waitlist.",
      bookingId: result.insertId,
      bookingStatus: status,
      ticketCode
    });

  } catch (error) {
    await connection.rollback();
    console.error(error);

    res.status(500).json({
      message: "Booking failed"
    });
  } finally {
    connection.release();
  }
});

// Cancel a booking and promote waitlisted attendees
app.post("/api/bookings/:id/cancel", async (req, res) => {
  const connection = await db.getConnection();

  try {
    await connection.beginTransaction();

    const [bookings] = await connection.query(
      "SELECT * FROM bookings WHERE id = ? FOR UPDATE",
      [req.params.id]
    );

    if (bookings.length === 0) {
      await connection.rollback();
      return res.status(404).json({
        message: "Booking not found"
      });
    }

    const booking = bookings[0];

    if (booking.booking_status === "cancelled") {
      await connection.rollback();
      return res.status(400).json({
        message: "Booking is already cancelled"
      });
    }

    // Lock the event row
    const [events] = await connection.query(
      "SELECT * FROM events WHERE id = ? FOR UPDATE",
      [booking.event_id]
    );

    if (booking.booking_status === "confirmed") {
      await connection.query(
        "UPDATE events SET available_seats = available_seats + ? WHERE id = ?",
        [booking.ticket_count, booking.event_id]
      );
    }

    await connection.query(
      "UPDATE bookings SET booking_status = 'cancelled' WHERE id = ?",
      [booking.id]
    );

    // Check the waitlist in registration order
    const [waitlisted] = await connection.query(
      `SELECT * FROM bookings
       WHERE event_id = ? AND booking_status = 'waitlisted'
       ORDER BY created_at ASC, id ASC
       FOR UPDATE`,
      [booking.event_id]
    );

    let promotedCount = 0;
    let availableSeats = Number(events[0].available_seats);

    if (booking.booking_status === "confirmed") {
      availableSeats += Number(booking.ticket_count);
    }

    for (const waitingBooking of waitlisted) {
      if (availableSeats >= Number(waitingBooking.ticket_count)) {
        const ticketCode = "EVT-" + Date.now() + "-" + waitingBooking.id;

        await connection.query(
          `UPDATE bookings
           SET booking_status = 'confirmed', ticket_code = ?
           WHERE id = ?`,
          [ticketCode, waitingBooking.id]
        );

        availableSeats -= Number(waitingBooking.ticket_count);
        promotedCount++;
      }
    }

    await connection.query(
      "UPDATE events SET available_seats = ? WHERE id = ?",
      [availableSeats, booking.event_id]
    );

    await connection.commit();

    res.json({
      message: "Booking cancelled successfully",
      promotedAttendees: promotedCount
    });

  } catch (error) {
    await connection.rollback();
    console.error(error);

    res.status(500).json({
      message: "Failed to cancel booking"
    });
  } finally {
    connection.release();
  }
});

// Get all registrants for an event (Admin)
app.get("/api/events/:id/bookings", async (req, res) => {
  try {
    const [bookings] = await db.query(
      `SELECT id, attendee_name, attendee_email,
              ticket_count, booking_status, ticket_code, created_at
       FROM bookings
       WHERE event_id = ?
       ORDER BY created_at ASC`,
      [req.params.id]
    );

    res.json({
      eventId: req.params.id,
      totalRegistrations: bookings.length,
      registrants: bookings
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Failed to fetch registrants"
    });
  }
});
// Serve the built frontend, so one service hosts both the site and the API
const clientDist = path.join(__dirname, "..", "client", "dist");

app.use(express.static(clientDist));
app.get(/^(?!\/api(\/|$)).*/, (req, res, next) => {
  res.sendFile(path.join(clientDist, "index.html"), (error) => {
    if (error) next();
  });
});

// Create any missing tables. Existing tables are left untouched.
async function createTables() {
  const schema = fs.readFileSync(path.join(__dirname, "schema.sql"), "utf8");

  for (const statement of schema.split(";")) {
    if (statement.trim()) await db.query(statement);
  }
}

const PORT = process.env.PORT || 5000;

if (require.main === module) {
  createTables()
    .catch((error) => {
      console.error(
        "Database is not reachable. Check DB_HOST, DB_USER, DB_PASSWORD, DB_NAME and DB_PORT.",
        error.message
      );
    })
    .finally(() => {
      app.listen(PORT, () => {
        console.log(`Server running at http://localhost:${PORT}`);
      });
    });
}

module.exports = app;
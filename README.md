# EventSpark – Event Ticketing Platform

EventSpark is a full-stack event ticketing mini-platform where organisers can create events and attendees can register for available seats or join a waitlist.

## Features

- View all available events.
- Create new events with seat limits.
- Register attendees for events.
- Maximum 2 tickets per person per event.
- Automatic waitlisting when an event is full.
- Server-side seat management using MySQL transactions.
- Cancel bookings and restore available seats.
- Automatically promote waitlisted attendees when seats become available.
- Admin API to view event registrants.

## Technologies Used

**Frontend:** React, Vite, CSS

**Backend:** Node.js, Express.js

**Database:** MySQL

**Testing:** Jest, Supertest

**Other Tools:** Git, GitHub, Thunder Client

## Project Structure

```text
event-ticketing-platform/
├── client/
├── server/
│   ├── tests/
│   │   └── api.test.js
│   ├── db.js
│   ├── index.js
│   ├── package.json
│   └── .env
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/ayesha916/eventspark-platform.git
cd event-ticketing-platform
```

### 2. Setup Frontend

```bash
cd client
npm install
npm run dev
```

Frontend runs at `http://localhost:5173`.

### 3. Setup Backend

Open another terminal:

```bash
cd server
npm install
```

Create a `.env` file inside the server folder:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=eventspark
DB_PORT=3306
PORT=5000
```

Replace `your_mysql_password` with your own MySQL password.

Start the backend:

```bash
node index.js
```

Backend runs at `http://localhost:5000`.

### 4. Run Tests

Inside the server folder:

```bash
npm test
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Check API status |
| GET | `/api/events` | Get all events |
| POST | `/api/events` | Create an event |
| POST | `/api/bookings` | Register for an event |
| POST | `/api/bookings/:id/cancel` | Cancel a booking |
| GET | `/api/events/:id/bookings` | View event registrants |

## Testing

Automated API tests are written using Jest and Supertest.

Current tests cover:
- API health check.
- Event creation validation.

## Developer

Developed as part of the Cynaris Solutions internship project.
# EventSpark – Event Ticketing Platform

## 1. Project Overview

EventSpark is a full-stack event ticketing platform developed as part of the Cynaris Solutions internship project.

The application allows organisers to create and manage events while attendees can browse events, register for tickets, and join a waitlist when an event reaches its seating capacity.

The platform uses React for the frontend, Node.js and Express.js for backend services, and MySQL for data storage.

## 2. Key Features

### Attendee Features
- Browse available events.
- View event details, dates, locations, and available seats.
- Register for events.
- Book a maximum of 2 tickets per person per event.
- Receive booking confirmation and ticket codes.
- Automatically join the waitlist when an event is full.

### Organiser Features
- Create new events.
- Set event details and seat limits.
- View event registrations through the Admin Dashboard.
- Monitor confirmed, cancelled, and waitlisted bookings.

### Booking Management
- Manage seat availability using MySQL transactions.
- Prevent overbooking during concurrent registrations.
- Cancel bookings and restore available seats.
- Automatically promote waitlisted attendees when seats become available.

### User Interface
- Responsive event listing page.
- Dynamic registration form.
- Admin Dashboard.
- Loading and error handling.
- Mobile-friendly layouts.

## 3. Technologies Used

| Component | Technology |
|---|---|
| Frontend | React.js, Vite, CSS |
| Backend | Node.js, Express.js |
| Database | MySQL |
| Testing | Jest, Supertest |
| API Testing | Thunder Client |
| Version Control | Git and GitHub |
| Development Environment | Visual Studio Code |

## 4. Project Structure

```text
event-ticketing-platform/
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   │   ├── Events.jsx
│   │   │   ├── Register.jsx
│   │   │   └── AdminDashboard.jsx
│   │   ├── App.jsx
│   │   └── App.css
│   └── package.json
│
├── server/
│   ├── tests/
│   │   └── api.test.js
│   ├── db.js
│   ├── index.js
│   ├── package.json
│   └── .env
│
└── README.md
```

## 5. Installation and Setup

### Prerequisites

Install the following:
- Node.js and npm
- MySQL Server
- Visual Studio Code
- Git

### Step 1: Clone the Repository

```bash
git clone https://github.com/ayesha916/eventspark-platform.git
cd event-ticketing-platform
```

### Step 2: Configure the Database

Create a MySQL database named:

```sql
CREATE DATABASE eventspark;
```

The server creates any missing tables from `server/schema.sql` when it starts.

### Step 3: Setup the Backend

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
DB_SSL=false
PORT=5000
```

Replace the password with your local MySQL password.

Start the backend:

```bash
node index.js
```

Backend URL: `http://localhost:5000`

### Step 4: Setup the Frontend

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Frontend URL: `http://localhost:5173`

### Deploying

The root `package.json` builds the frontend and starts the server, which serves both on one port. Set `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD` and `DB_NAME` on the service. Set `DB_SSL=false` for a private-network MySQL.

## 6. API Documentation

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Check API status |
| GET | `/api/events` | Retrieve all events |
| POST | `/api/events` | Create a new event |
| POST | `/api/bookings` | Register an attendee |
| POST | `/api/bookings/:id/cancel` | Cancel a booking |
| GET | `/api/events/:id/bookings` | Retrieve event registrants |

### Booking Request Example

```json
{
  "event_id": 1,
  "attendee_name": "Ayesha",
  "attendee_email": "ayesha@example.com",
  "ticket_count": 1
}
```

The booking API processes the registration and returns the booking status and ticket information.

Possible booking statuses include:
- Confirmed
- Waitlisted


## 7. Testing

EventSpark includes automated frontend and backend testing.

### Frontend Testing

The frontend uses Vitest and React Testing Library.

Run the tests from the client directory:

```bash
npx vitest run
```

Frontend test coverage includes:

| Component | Tests |
|---|---:|
| Navbar | 2 |
| Events Page | 4 |
| Registration Page | 4 |
| Admin Dashboard | 3 |
| **Total** | **13** |

All 13 frontend tests passed successfully.

### Backend Testing

The backend uses Jest and Supertest for automated API testing.

Run the tests from the server directory:

```bash
npm test
```

The current backend automated tests cover:
- API health check.
- Event creation validation.

API functionality can also be tested using Thunder Client in Visual Studio Code.

Additional backend test scenarios can be added to improve automated coverage.



## 8. Responsive Design

The frontend was tested using Chrome Developer Tools with the iPhone 16 device emulator.

The following pages were tested:

- Events Page.
- Registration Page.
- Admin Dashboard.

Testing checks included:
- Mobile layout fitting.
- Text and content visibility.
- Button and form alignment.
- Horizontal scrolling.
- Responsive dashboard layout.

All three pages passed the mobile responsiveness checks.

Supporting screenshots and testing evidence are available in the `screenshots/` folder.

The detailed testing report is documented in `MOBILE_TESTING.md`.


## 9. Error Handling

The application includes:
- Loading indicators while fetching data.
- Error messages when API requests fail.
- Form validation for user input.
- Booking success and waitlist feedback.

## 10. Future Improvements

- Add authentication and role-based access.
- Expand automated frontend and backend tests.
- Add downloadable tickets.
- Improve reporting and analytics.
- Add more detailed booking notifications.

## 11. Developer

Developed as part of the Cynaris Solutions internship project.

**Project:** EventSpark – Event Ticketing Platform

**GitHub Repository:**  
https://github.com/ayesha916/eventspark-platform
</
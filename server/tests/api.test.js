const request = require("supertest");
const app = require("../index");

describe("EventSpark API Tests", () => {

  // Test 1: Check whether the server API is running
  test("GET /api/health should return API running message", async () => {
    const response = await request(app).get("/api/health");

    expect(response.statusCode).toBe(200);
    expect(response.body.message).toBe(
      "Event Ticketing API is running!"
    );
  });

  // Test 2: Check event validation
  test("POST /api/events should reject missing details", async () => {
    const response = await request(app)
      .post("/api/events")
      .send({
        title: "Test Event"
      });

    expect(response.statusCode).toBe(400);
    expect(response.body.message).toBe(
      "Please provide all required event details"
    );
  });

});
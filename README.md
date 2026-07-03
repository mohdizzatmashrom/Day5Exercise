# NFS_JAVA_C2_2026 | Full-Stack Development with Java, React & MongoDB



## Programme Description



This 20-day programme is designed to help participants build a complete full-stack web application using Java, Spring Boot, React, and MongoDB.



The programme takes learners from programming and web fundamentals to backend API development, frontend interface design, database modelling, authentication, testing, performance improvement, and final capstone presentation.



Throughout the programme, participants will work on practical exercises and gradually build a small but production-like web application. The final outcome is a working capstone project that demonstrates the use of a React frontend, Spring Boot backend, MongoDB database, secure authentication, API documentation, testing practices, and deployment-readiness basics.



AI tools such as Gemini are used as learning accelerators to help scaffold examples, suggest refactoring ideas, draft tests, generate sample data, and support MongoDB query or aggregation design. However, participants are expected to review, verify, understand, and take ownership of all generated code.



---



## Programme Duration



* Duration: 20 training days

* Daily Duration: 7 hours per day

* Total Training Hours: 140 hours

* Mode: Instructor-led training with guided labs, team build activities, review sessions, quizzes, and capstone development



---



## Programme Objectives



By the end of this programme, participants will be able to:



* Understand web fundamentals, HTTP, REST, and JSON.

* Write basic to intermediate Java and JavaScript code.

* Build REST APIs using Spring Boot.

* Apply validation, authentication, authorisation, and error-handling practices.

* Model data effectively using MongoDB.

* Use MongoDB indexes, queries, pagination, and aggregation pipelines.

* Build accessible React user interfaces with routing, forms, state, and data fetching.

* Apply testing practices for backend and frontend development.

* Use AI coding assistants responsibly for learning, refactoring, testing, and documentation.

* Design, build, document, and present a full-stack capstone project.



---





---



## AI-Assisted Learning Guidelines



Participants may use AI tools to:



* Generate README drafts and documentation sections.

* Create API call examples and JSON payload samples.

* Suggest method signatures and edge cases.

* Propose refactoring options.

* Draft test scenarios for backend and frontend features.

* Suggest MongoDB document structures, queries, indexes, and aggregation pipelines.

* Improve demo scripts and presentation notes.



Participants must always review, verify, test, and understand any AI-generated output. No passwords, API keys, tokens, private keys, or confidential data should be placed into AI prompts.

## Answer Day 5 Exercise 01

### Investigation Table

| Method | URL | Status Code | Response Type | What Happened? |
|---|---|---:|---|---|
| GET | `http://localhost:8081/api/course-offerings` | 200 | List | The server returned all course offerings as a JSON array. Two items were returned (Java Fundamentals and React Basics). This means the request was successful and the resource exists. |
| GET | `http://localhost:8081/api/course-offerings/CO001` | 200 | Single object | The server returned one specific course offering with id CO001 (Java Fundamentals). This means the requested resource was found successfully. |
| GET | `http://localhost:8081/api/course-offerings/C999` | 404 | Error object | The server returned an error message: `"Course offering C999 was not found"`. This means the requested resource does not exist in the database. |
| POST | `http://localhost:8081/api/course-offerings` | 201 | Single object | A new course offering (Spring Boot Fundamentals) was successfully created. The server assigned it id CO003 and returned the full created object with status "OPEN". Status 201 confirms the resource was created. |
| POST | `http://localhost:8081/api/course-offerings` | 400 | Error object | The create request failed because the request body contained empty strings for required fields (courseTitle, instructorName, startDate) and an invalid capacity value (0). The server returned a validation error with details for each failed field. |

---

### Answers to Questions

**1. Which request returned a successful list response?**

The `GET http://localhost:8081/api/course-offerings` request returned a successful list response with status code 200. The response body was a JSON array containing all available course offerings.

**2. Which request returned a not-found response?**

The `GET http://localhost:8081/api/course-offerings/C999` request returned a not-found response with status code 404. The response body contained an error message explaining that course offering C999 was not found.

**3. Which request returned a validation error?**

The `POST http://localhost:8081/api/course-offerings` request with empty/invalid field values returned a validation error with status code 400. The response body included a `"Validation failed"` message along with a list of specific field-level errors (e.g., "Course title is required", "Capacity must be a whole number greater than 0").

**4. What is the difference between a successful response and an error response?**

A successful response (status codes 200 or 201) returns the requested data or the newly created resource in the response body. An error response (status codes 400 or 404) returns an error message explaining what went wrong. Successful responses use 2xx status codes to indicate the operation completed as expected, while error responses use 4xx status codes to indicate the client sent an invalid or incomplete request.

**5. Why is the status code important for frontend developers?**

Status codes allow frontend developers to programmatically determine how to handle the API response. For example, a 200 or 201 status code means the UI should display the returned data, a 404 means the UI should show a "not found" message, and a 400 means the UI should display validation error messages to the user so they can correct their input. Without status codes, the frontend would have to parse the response body to guess whether the request succeeded or failed, which is unreliable.

---

### Reflection

One thing I understand better about REST after this exercise is how the HTTP status code acts as a standardized communication layer between the server and the client. Before this exercise, I mainly focused on the response body to understand what happened. Now I see that the status code is the first signal a frontend developer should check — it tells you the category of the result (success, client error, server error) before you even look at the response body. This makes building error handling logic in the frontend much more straightforward and consistent.

---

## Answer Day 5 Exercise 02

### 1. API Specification Table

| Resource | Method | Endpoint | Purpose | Request Body Needed? | Success Status | Possible Error Status |
|---|---|---|---|---|---:|---:|
| Event | GET | `/api/events` | Retrieve all available events | No | 200 | 500 |
| Event | GET | `/api/events/{eventId}` | Retrieve details of one specific event | No | 200 | 404 |
| Booking | POST | `/api/bookings` | Create a new booking for an event | Yes | 201 | 400, 404, 409 |
| Booking | GET | `/api/bookings` | Retrieve all bookings | No | 200 | 500 |
| Booking | GET | `/api/bookings/{bookingId}` | Retrieve details of one specific booking | No | 200 | 404 |
| Booking | DELETE | `/api/bookings/{bookingId}` | Cancel an existing booking | No | 200 | 404, 409 |

---

### 2. Request Body Planning

| Endpoint | Request Body Description |
|---|---|
| `POST /api/bookings` | The request body should contain: `eventId` (the ID of the event to book, required), `attendeeName` (full name of the person booking, required), `attendeeEmail` (contact email, required), and `numberOfSeats` (how many seats to reserve, required, must be a positive whole number). |

---

### 3. Error Planning

| Error Case | Related Endpoint | Suitable Status Code | Explanation |
|---|---|---:|---|
| Event does not exist | `POST /api/bookings` | 404 | The client tries to create a booking for an `eventId` that does not exist in the system. The server cannot create a booking for a non-existent event, so it returns a 404 Not Found with a message like `"Event E999 was not found"`. |
| Event is fully booked | `POST /api/bookings` | 409 | The event exists but all seats have already been reserved. The server returns a 409 Conflict because the request conflicts with the current state of the resource. The response message could be `"Event E001 is fully booked"`. |
| Required field is missing | `POST /api/bookings` | 400 | The client sends a POST request but omits a required field such as `attendeeName` or provides an invalid value like `numberOfSeats: 0`. The server returns a 400 Bad Request with validation error details for each failed field. |
| Booking does not exist | `DELETE /api/bookings/{bookingId}` | 404 | The client tries to cancel a booking with an ID that does not exist. The server returns a 404 Not Found with a message like `"Booking B999 was not found"`. |
| Booking is already cancelled | `DELETE /api/bookings/{bookingId}` | 409 | The booking exists but has already been cancelled previously. The server returns a 409 Conflict because the resource is already in the requested state. The response message could be `"Booking B001 is already cancelled"`. |

---

### 4. Why These Endpoint Names Follow REST Principles

All endpoint names in this design follow REST principles because they use **nouns (resources)** instead of verbs (actions). In REST, the URL identifies the resource, and the HTTP method defines what action to perform on that resource.

For example, `/api/events` represents the "events" resource collection. Using `GET` on it means "read all events", while using `GET` on `/api/events/{eventId}` means "read one specific event". The URL itself never says "get" or "fetch" — the HTTP method carries that meaning.

Similarly, `/api/bookings` represents the "bookings" resource. Creating a booking uses `POST /api/bookings` (the method says "create"), viewing bookings uses `GET /api/bookings` (the method says "read"), and cancelling a booking uses `DELETE /api/bookings/{bookingId}` (the method says "remove/cancel"). This avoids action-style URLs like `/cancelBooking` or `/getAllEvents`, which mix the action into the URL and violate REST conventions.

Using resource-style URLs also makes the API predictable and scalable. When a new developer sees `/api/bookings`, they can immediately guess that `GET` retrieves bookings, `POST` creates one, and `DELETE` removes one, without needing to read documentation for every endpoint.
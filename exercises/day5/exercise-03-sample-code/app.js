const events = [
    {
        id: "EV001",
        title: "Tech Career Fair",
        date: "2026-08-10",
        venue: "Kuala Lumpur Convention Centre",
        availableSeats: 120
    },
    {
        id: "EV002",
        title: "Web Development Bootcamp",
        date: "2026-08-15",
        venue: "Digital Learning Hub",
        availableSeats: 35
    },
    {
        id: "EV003",
        title: "AI for Business Workshop",
        date: "2026-08-20",
        venue: "Innovation Centre",
        availableSeats: 50
    }
];

// Write your code below this line

// Step 1: Select the event list element from the HTML
const eventListElement = document.getElementById("eventList");

// Step 2: Select the status text element from the HTML
const statusTextElement = document.getElementById("statusText");

// Step 3 & 4: Loop through every event and display it inside the unordered list
for (let i = 0; i < events.length; i++) {
    const event = events[i];

    // Create a new <li> element
    const li = document.createElement("li");

    // Build the text showing title, date, venue and available seats
    let eventText = `${event.title} - ${event.date} - ${event.venue} - ${event.availableSeats} seats available`;

    // Challenge task: show "Limited seats" for events with fewer than 50 available seats
    if (event.availableSeats < 50) {
        eventText += " - Limited seats";
    }

    // Set the text content of the <li> element
    li.textContent = eventText;

    // Append the <li> to the <ul>
    eventListElement.appendChild(li);
}

// Step 5: Update the status text after all events are displayed
statusTextElement.textContent = `${events.length} event(s) displayed.`;
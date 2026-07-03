const API_BASE_URL = "http://localhost:8081/api";

// Step 1: Select HTML elements
const statusText = document.getElementById("statusText");
const eventList = document.getElementById("eventList");
const loadButton = document.getElementById("loadButton");
const searchButton = document.getElementById("searchButton");
const eventIdInput = document.getElementById("eventIdInput");
const searchResult = document.getElementById("searchResult");

// Step 2: Helper function to update the status message
function showStatus(message) {
    statusText.textContent = message;
}

// Step 3: Render a list of events on the page
function renderEvents(events) {
    eventList.innerHTML = "";

    for (let i = 0; i < events.length; i++) {
        const event = events[i];
        const li = document.createElement("li");

        let text = `${event.title} - ${event.date} - ${event.venue} - ${event.availableSeats} seats available`;

        if (event.availableSeats < 50) {
            text += " - Limited seats";
        }

        li.textContent = text;
        eventList.appendChild(li);
    }
}

// Step 4: Load all events from the REST API
async function loadEvents() {
    showStatus("Loading events...");
    eventList.innerHTML = "";

    try {
        const response = await fetch(`${API_BASE_URL}/events`);

        if (!response.ok) {
            throw new Error("Failed to load events. Status: " + response.status);
        }

        const data = await response.json();

        renderEvents(data);
        showStatus(`Loaded ${data.length} event(s) successfully.`);
    } catch (error) {
        showStatus("Error: " + error.message);
    }
}

// Step 5: Search for one event by ID (Challenge task)
async function searchEventById() {
    const eventId = eventIdInput.value.trim();

    if (eventId === "") {
        searchResult.textContent = "Please enter an event ID.";
        return;
    }

    searchResult.textContent = "Searching...";

    try {
        const response = await fetch(`${API_BASE_URL}/events/${eventId}`);

        if (!response.ok) {
            const errorData = await response.json();
            searchResult.textContent = errorData.message || `Event ${eventId} was not found.`;
            return;
        }

        const event = await response.json();

        let text = `${event.title} - ${event.date} - ${event.venue} - ${event.availableSeats} seats available`;

        if (event.availableSeats < 50) {
            text += " - Limited seats";
        }

        searchResult.textContent = text;
    } catch (error) {
        searchResult.textContent = "Error: " + error.message;
    }
}

// Step 6: Connect button click events
loadButton.addEventListener("click", loadEvents);
searchButton.addEventListener("click", searchEventById);

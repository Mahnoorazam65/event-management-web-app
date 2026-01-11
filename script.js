// Get DOM Elements
const eventList = document.getElementById("eventList");
const eventForm = document.getElementById("eventForm");
const eventName = document.getElementById("eventName");
const eventDate = document.getElementById("eventDate");
const eventDesc = document.getElementById("eventDesc");
const warning = document.getElementById("warning");
const searchInput = document.getElementById("searchInput");
const yearSpan = document.getElementById("year");

// Set current year in footer
yearSpan.textContent = new Date().getFullYear();

// Predefined events
let events = [
  {
    name: "Music Concert",
    date: "2026-02-20",
    desc: "Enjoy live music with top bands.",
  },
  {
    name: "Tech Conference",
    date: "2026-01-15",
    desc: "Learn about the latest in tech.",
  },
  {
    name: "Art Exhibition",
    date: "2025-12-10",
    desc: "Explore amazing artworks.",
  },
];

// Function to render events
function renderEvents(list) {
  eventList.innerHTML = "";

  // Sort events by date
  list.sort((a, b) => new Date(a.date) - new Date(b.date));

  list.forEach((event, index) => {
    const card = document.createElement("div");
    card.className = "event-card";

    // Past events
    if (new Date(event.date) < new Date()) {
      card.classList.add("past");
    }

    card.innerHTML = `
            <h3>${event.name}</h3>
            <p><strong>Date:</strong> ${event.date}</p>
            <p>${event.desc}</p>
            <button onclick="deleteEvent(${index})">Delete</button>
        `;

    eventList.appendChild(card);
  });
}

// Delete Event
function deleteEvent(index) {
  events.splice(index, 1);
  renderEvents(events);
}

// Add Event
eventForm.addEventListener("submit", function (e) {
  e.preventDefault();
  warning.textContent = "";

  if (!eventName.value || !eventDate.value || !eventDesc.value) {
    warning.textContent = "All fields are required!";
    return;
  }

  events.push({
    name: eventName.value,
    date: eventDate.value,
    desc: eventDesc.value,
  });

  // Clear form
  eventForm.reset();
  renderEvents(events);
});

// Search Functionality
searchInput.addEventListener("input", function () {
  const query = searchInput.value.toLowerCase();
  const filtered = events.filter(
    (event) =>
      event.name.toLowerCase().includes(query) || event.date.includes(query)
  );
  renderEvents(filtered);
});

// Initial Render
renderEvents(events);

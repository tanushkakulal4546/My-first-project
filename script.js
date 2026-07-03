let events = [];
let editIndex = -1;

function addEvent() {
    const name = document.getElementById("name").value.trim();
    const date = document.getElementById("date").value;
    const location = document.getElementById("location").value.trim();

    if (!name || !date || !location) {
        alert("Please fill all fields.");
        return;
    }

    const event = {
        name,
        date,
        location
    };

    if (editIndex === -1) {
        events.push(event);
    } else {
        events[editIndex] = event;
        editIndex = -1;
    }

    clearFields();
    displayEvents();
}

function displayEvents() {
    const search = document.getElementById("search").value.toLowerCase();
    const eventList = document.getElementById("events");

    eventList.innerHTML = "";

    events
        .filter(event => event.name.toLowerCase().includes(search))
        .forEach((event, index) => {

            eventList.innerHTML += `
                <div class="event">
                    <h3>${event.name}</h3>
                    <p><strong>Date:</strong> ${event.date}</p>
                    <p><strong>Location:</strong> ${event.location}</p>

                    <button class="edit" onclick="editEvent(${index})">Edit</button>
                    <button class="delete" onclick="deleteEvent(${index})">Delete</button>
                </div>
            `;
        });
}

function editEvent(index) {
    document.getElementById("name").value = events[index].name;
    document.getElementById("date").value = events[index].date;
    document.getElementById("location").value = events[index].location;

    editIndex = index;
}

function deleteEvent(index) {
    if (confirm("Are you sure you want to delete this event?")) {
        events.splice(index, 1);
        displayEvents();
    }
}

function clearFields() {
    document.getElementById("name").value = "";
    document.getElementById("date").value = "";
    document.getElementById("location").value = "";
}
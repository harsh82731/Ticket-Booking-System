let queue = [];
let ticketID = 1;

function bookTicket() {
    const name = document.getElementById("nameInput").value.trim();
    const state = document.getElementById("stateInput").value;
    const age = document.getElementById("ageInput").value;
    const gender = document.getElementById("genderInput").value;

    if (!name || !state || !age || !gender) {
        alert("Please fill in all fields.");
        return;
    }

    const ticket = {
        id: ticketID++,
        name,
        state,
        age,
        gender
    };

    queue.push(ticket);
    alert(`🎉 Ticket booked for ${name} (ID: ${ticket.id})`);

    document.getElementById("bookingForm").reset();
}

function showQueue() {
    const display = document.getElementById("queueDisplay");
    display.innerHTML = "<h3>📝 Booking Queue:</h3>";

    if (queue.length === 0) {
        display.innerHTML += "<p>No tickets booked yet.</p>";
    } else {
        queue.forEach(ticket => {
            display.innerHTML += `
                <div>
                    <strong>Ticket ID:</strong> ${ticket.id}<br>
                    <strong>Name:</strong> ${ticket.name}<br>
                    <strong>State:</strong> ${ticket.state}<br>
                    <strong>Age:</strong> ${ticket.age}<br>
                    <strong>Gender:</strong> ${ticket.gender}
                </div>
            `;
        });
    }
}

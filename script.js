
// ===================================
// SHINEPRO AUTO CARE JAVASCRIPT
// ===================================


// 1. BEFORE AND AFTER IMAGE SLIDER

const slider = document.getElementById("slider");
const beforeContainer = document.getElementById("beforeContainer");
const comparison = document.querySelector(".comparison");

function updateSlider() {
    if (!slider || !beforeContainer || !comparison) return;

    const value = slider.value;

    beforeContainer.style.width = value + "%";

    const beforeImage = beforeContainer.querySelector("img");

    if (beforeImage) {
        beforeImage.style.width = comparison.clientWidth + "px";
    }
}

if (slider) {
    slider.addEventListener("input", updateSlider);

    updateSlider();

    window.addEventListener("resize", updateSlider);
}


// 2. GET SAVED APPOINTMENTS

function getAppointments() {
    return JSON.parse(
        localStorage.getItem("shineproAppointments")
    ) || [];
}


// 3. SAVE APPOINTMENTS

function saveAppointments(appointments) {
    localStorage.setItem(
        "shineproAppointments",
        JSON.stringify(appointments)
    );
}


// 4. BOOKING FORM FUNCTIONALITY

const bookingForm = document.getElementById("bookingForm");

if (bookingForm) {

    const dateInput = document.getElementById("date");

    // Prevent customers from selecting past dates
    const today = new Date();

    const localToday =
        today.getFullYear() + "-" +
        String(today.getMonth() + 1).padStart(2, "0") + "-" +
        String(today.getDate()).padStart(2, "0");

    dateInput.min = localToday;


    bookingForm.addEventListener("submit", function(event) {

        event.preventDefault();

        // Get customer information
        const name = document.getElementById("customerName").value.trim();

        const phone = document.getElementById("customerPhone").value.trim();

        const packageName = document.getElementById("package").value;

        const vehicle = document.getElementById("vehicle").value;

        const date = document.getElementById("date").value;

        const time = document.getElementById("time").value;


        // Validate phone number
        if (!/^\+?[\d\s()-]{7,20}$/.test(phone)) {
            alert("Please enter a valid phone number.");
            return;
        }

        // Validate booking date
        if (date < localToday) {
            alert("Please select a future date.");
            return;
        }


        // Package prices
        const prices = {
            "Basic Wash": 5000,
            "Premium Wash": 10000,
            "Full Detailing": 25000
        };


        // Create appointment object
        const appointment = {

            id: Date.now(),

            name: name,

            phone: phone,

            package: packageName,

            price: prices[packageName],

            vehicle: vehicle,

            date: date,

            time: time,

            status: "Confirmed"

        };


        // Get existing appointments
        const appointments = getAppointments();


        // Add new appointment
        appointments.push(appointment);


        // Save to LocalStorage
        saveAppointments(appointments);


        // Show success message
        const message = document.getElementById("bookingMessage");

        message.textContent =
            "Appointment booked successfully!";

        message.style.color = "green";


        // Reset form
        bookingForm.reset();


        // Keep past dates disabled after reset
        dateInput.min = localToday;

    });

}


// 5. DISPLAY APPOINTMENTS

const appointmentList =
    document.getElementById("appointmentList");

if (appointmentList) {

    displayAppointments();

}


function displayAppointments() {

    const appointments = getAppointments();

    appointmentList.innerHTML = "";


    // Check if there are no appointments
    if (appointments.length === 0) {

        appointmentList.innerHTML = `
            <div class="empty-message">
                <h3>No Appointments Found</h3>
                <p>You have not booked any appointments yet.</p>
            </div>
        `;

        return;
    }


    // Display every saved appointment
    appointments.forEach(function(appointment) {

        const card = document.createElement("div");

        card.className = "appointment-card";


        // Create appointment information safely
        const heading = document.createElement("h3");
        heading.textContent = appointment.package;

        const details = document.createElement("div");

        const information = [
            ["Customer", appointment.name],
            ["Phone", appointment.phone],
            ["Vehicle", appointment.vehicle],
            ["Date", appointment.date],
            ["Time", appointment.time],
            ["Price", "₦" + appointment.price.toLocaleString()],
            ["Status", appointment.status]
        ];

        information.forEach(function(item) {

            const paragraph = document.createElement("p");

            const strong = document.createElement("strong");
            strong.textContent = item[0] + ": ";

            paragraph.appendChild(strong);
            paragraph.appendChild(
                document.createTextNode(item[1])
            );

            details.appendChild(paragraph);

        });


        // Create cancel button
        const cancelButton = document.createElement("button");

        cancelButton.textContent = "Cancel Appointment";

        cancelButton.className = "cancel-btn";

        cancelButton.addEventListener("click", function() {

            cancelAppointment(appointment.id);

        });


        card.appendChild(heading);
        card.appendChild(details);
        card.appendChild(cancelButton);

        appointmentList.appendChild(card);

    });

}


// 6. CANCEL APPOINTMENT

function cancelAppointment(id) {

    const confirmation = confirm(
        "Are you sure you want to cancel this appointment?"
    );

    if (!confirmation) {
        return;
    }


    // Get all appointments
    let appointments = getAppointments();


    // Remove selected appointment
    appointments = appointments.filter(function(appointment) {

        return appointment.id !== id;

    });


    // Update LocalStorage
    saveAppointments(appointments);


    // Refresh the appointment list
    displayAppointments();


    alert("Appointment cancelled successfully!");

}

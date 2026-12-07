const form = document.getElementById("AppointmentForm");
form.addEventListener("submit", function(event) {
    event.preventDefault();
    alert("Your appointment request has been submitted successfully!");
    form.reset();
});
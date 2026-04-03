// Appointment form validation
document.querySelector("#appointments form").addEventListener("submit", function(e) {
  const date = document.querySelector("#date").value;
  const time = document.querySelector("#time").value;

  if (!date || !time) {
    alert("Please select a valid date and time.");
    e.preventDefault(); // stops the form from submitting
  } else {
    alert("Your appointment request has been submitted!");
  }
});

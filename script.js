const form = document.getElementById('bookingForm');
const message = document.getElementById('bookingMessage');

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const destination = document.getElementById('destination').value;
  const checkIn = document.getElementById('checkIn').value;
  const checkOut = document.getElementById('checkOut').value;
  const guests = document.getElementById('guests').value;

  if (!checkIn || !checkOut) {
    message.textContent = 'Please choose both check-in and check-out dates.';
    return;
  }

  message.textContent = `Your ${guests}-guest stay at ${destination} is ready for confirmation from ${checkIn} to ${checkOut}.`;
});

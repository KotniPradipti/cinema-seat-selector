// Selectors
const container = document.querySelector('.seat-grid');
const seats = document.querySelectorAll('.row .seat:not(.unavailable)');
const count = document.getElementById('count');
const total = document.getElementById('total');

// Update total price and count
function updateSelectedCount() {
  const selectedSeats = document.querySelectorAll('.row .seat.selected');
  const selectedSeatsCount = selectedSeats.length;

  // Get total price of selected seats based on their data-price attribute
  const totalPrice = Array.from(selectedSeats).reduce((total, seat) => {
    return total + parseInt(seat.getAttribute('data-price'));
  }, 0);

  count.innerText = selectedSeatsCount;
  total.innerText = totalPrice;
}

// Seat click event
container.addEventListener('click', (e) => {
  if (e.target.classList.contains('seat') && !e.target.classList.contains('unavailable')) {
    e.target.classList.toggle('selected');
    updateSelectedCount();
  }
});

// Initial count and total set
updateSelectedCount();

// Proceed button
const proceedBtn = document.querySelector('.btn');

proceedBtn.addEventListener('click', () => {
  const selectedSeats = document.querySelectorAll('.row .seat.selected');

  if (selectedSeats.length === 0) {
    alert("Please select at least one seat!");
    return;
  }

  alert(
    `🎉 Booking Confirmed!\n\nSeats Booked: ${selectedSeats.length}\nTotal Amount: ₹${total.innerText}\n\nThank you for choosing MyMovieShow!`
  );
});

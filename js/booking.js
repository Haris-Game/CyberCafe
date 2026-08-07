document.addEventListener('DOMContentLoaded', () => {
    const seats = document.querySelectorAll('.seat');
    const selectedSeatInput = document.getElementById('selected-seat');
    const summarySeat = document.getElementById('summary-seat');
    const summaryPrice = document.getElementById('summary-price');
    const durationInput = document.getElementById('duration');
    const zoneSelect = document.getElementById('zone');
    const bookingForm = document.getElementById('booking-form');

    const zoneRates = {
        gaming: 8,
        workstation: 12,
        standard: 4
    };

    function calculatePrice() {
        const zone = zoneSelect ? zoneSelect.value : '';
        const duration = parseInt(durationInput ? durationInput.value : 1) || 1;
        const rate = zoneRates[zone] || 0;
        const total = rate * duration;
        
        if (summaryPrice) {
            summaryPrice.textContent = `$${total.toFixed(2)}`;
        }
    }

    seats.forEach(seat => {
        seat.addEventListener('click', () => {
            if (seat.classList.contains('occupied')) return;

            seats.forEach(s => s.classList.remove('selected'));
            seat.classList.add('selected');
            const seatNumber = seat.getAttribute('data-seat');

            if (selectedSeatInput) selectedSeatInput.value = seatNumber;
            if (summarySeat) summarySeat.textContent = seatNumber;
        });
    });

    if (zoneSelect) zoneSelect.addEventListener('change', calculatePrice);
    if (durationInput) durationInput.addEventListener('input', calculatePrice);

    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();

            if (!selectedSeatInput || !selectedSeatInput.value) {
                showCustomAlert('Please select an available PC station from the map.', 'Selection Required');
                return;
            }

            const nameInput = document.getElementById('full-name') || 
                              document.getElementById('name') || 
                              document.getElementById('customer-name') ||
                              document.getElementById('booking-name');

            const customerName = (nameInput && nameInput.value.trim()) ? nameInput.value.trim() : 'Guest User';
            const selectedZoneText = zoneSelect ? zoneSelect.options[zoneSelect.selectedIndex].text : 'Standard PC';
            const duration = durationInput ? durationInput.value : '1';
            const station = selectedSeatInput.value;

            const now = new Date();
            const startTime = now.getHours().toString().padStart(2, '0') + ':' + now.getMinutes().toString().padStart(2, '0');
            const endHour = (now.getHours() + parseInt(duration)) % 24;
            const endTime = endHour.toString().padStart(2, '0') + ':' + now.getMinutes().toString().padStart(2, '0');
            const timeRange = `${startTime} - ${endTime}`;

            const newBooking = {
                id: Date.now(),
                station: station,
                customer: customerName,
                zone: selectedZoneText,
                time: timeRange,
                status: 'Reserved'
            };

            const existingBookings = JSON.parse(localStorage.getItem('cyberCafeBookings')) || [];
            existingBookings.unshift(newBooking);
            localStorage.setItem('cyberCafeBookings', JSON.stringify(existingBookings));

            // Custom fancy popup
            showCustomAlert(`Reservation confirmed for ${station}! It has been dispatched to the Admin Portal.`, 'Booking Confirmed');
            
            bookingForm.reset();
            if (summarySeat) summarySeat.textContent = 'None selected';
            if (summaryPrice) summaryPrice.textContent = '$0.00';
            seats.forEach(s => s.classList.remove('selected'));
        });
    }
});

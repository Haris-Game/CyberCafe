const express = require('express');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors()); // Allows request from your frontend website

// Endpoint for ElevenLabs Agent Webhook
app.post('/api/book-pc', (req, res) => {
  const { fullName, email, phone, zone, bookingDate, startTime, duration, pcStation } = req.body;

  // Basic validation
  if (!fullName || !email || !pcStation) {
    return res.status(400).json({ 
      success: false, 
      message: "Missing required booking details (Name, Email, PC Station)." 
    });
  }

  // Process the booking (e.g., save to Database, send confirmation email)
  console.log('Received booking via ElevenLabs Agent:', {
    fullName,
    email,
    phone,
    zone,
    bookingDate,
    startTime,
    duration,
    pcStation
  });

  // Response returned to ElevenLabs Voice Agent
  return res.status(200).json({
    success: true,
    message: `Reservation confirmed for ${fullName} at ${pcStation} on ${bookingDate} at ${startTime}.`
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Booking server running on port ${PORT}`);
});

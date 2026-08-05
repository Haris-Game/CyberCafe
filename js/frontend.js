// Example function in your frontend script.js
async function handleBooking(userName, pcNumber) {
    try {
        const response = await fetch('https://angriness-theft-boggle.ngrok-free.dev/api/book-pc', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'ngrok-skip-browser-warning': 'true' // Bypasses ngrok warning page
            },
            body: JSON.stringify({
                name: userName,
                pc_id: pcNumber
            })
        });

        const data = await response.json();
        alert(data.message); // Shows success message from your server!
    } catch (error) {
        console.error('Error connecting to server:', error);
    }
}

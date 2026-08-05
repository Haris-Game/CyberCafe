// Fancy Theme-Adaptive Custom Alert Function
function showCustomAlert(message, title = "Cyber Cafe") {
    let overlay = document.getElementById('custom-alert-overlay');
    
    if (!overlay) {
        overlay = document.createElement('div');
        overlay.id = 'custom-alert-overlay';
        overlay.className = 'custom-modal-overlay';
        overlay.innerHTML = `
            <div class="custom-modal-card">
                <div class="custom-modal-icon">⚡</div>
                <h3 id="custom-modal-title" style="margin-bottom: 0.5rem; color: var(--accent-cyan);">${title}</h3>
                <p id="custom-modal-msg" class="custom-modal-message"></p>
                <button id="custom-modal-close" class="btn btn-primary custom-modal-btn">OK</button>
            </div>
        `;
        document.body.appendChild(overlay);

        const closeBtn = overlay.querySelector('#custom-modal-close');
        closeBtn.addEventListener('click', () => {
            overlay.classList.remove('active');
        });

        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) {
                overlay.classList.remove('active');
            }
        });
    }

    document.getElementById('custom-modal-title').textContent = title;
    document.getElementById('custom-modal-msg').textContent = message;
    overlay.classList.add('active');
}

// Global App Functionality
document.addEventListener('DOMContentLoaded', () => {
    // Auto-select zone on booking page if redirected from Pricing Page
    const zoneSelect = document.getElementById('zone');
    const preselectedZone = localStorage.getItem('selectedZone');

    if (zoneSelect && preselectedZone) {
        zoneSelect.value = preselectedZone;
        zoneSelect.dispatchEvent(new Event('change'));
        localStorage.removeItem('selectedZone');
    }

    // Contact Form Submission Handler
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const name = document.getElementById('contact-name').value.trim();
            const email = document.getElementById('contact-email').value.trim();
            const subject = document.getElementById('contact-subject').value.trim();
            const message = document.getElementById('contact-message').value.trim();

            const now = new Date();
            const dateStr = now.toLocaleDateString() + ' ' + now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

            const newContactMsg = {
                id: Date.now(),
                name: name,
                email: email,
                subject: subject,
                message: message,
                date: dateStr
            };

            // Save to LocalStorage
            const existingMessages = JSON.parse(localStorage.getItem('cyberCafeMessages')) || [];
            existingMessages.unshift(newContactMsg);
            localStorage.setItem('cyberCafeMessages', JSON.stringify(existingMessages));

            showCustomAlert('Thank you for reaching out! Your message has been received and forwarded to our Admin team.', 'Message Received');
            contactForm.reset();
        });
    }
});

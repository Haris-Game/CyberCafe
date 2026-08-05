// Fancy Theme-Adaptive Custom Alert Function
function showCustomAlert(message, title = "Cyber Cafe") {
    // Check if modal already exists in DOM, else create it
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

        // Close listeners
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

    // Set dynamic text and show modal
    document.getElementById('custom-modal-title').textContent = title;
    document.getElementById('custom-modal-msg').textContent = message;
    overlay.classList.add('active');
}

// Global App Initialization
document.addEventListener('DOMContentLoaded', () => {
    // Auto-select zone on booking page if redirected from Pricing Page
    const zoneSelect = document.getElementById('zone');
    const preselectedZone = localStorage.getItem('selectedZone');

    if (zoneSelect && preselectedZone) {
        zoneSelect.value = preselectedZone;
        zoneSelect.dispatchEvent(new Event('change'));
        localStorage.removeItem('selectedZone');
    }

    // Contact form submission handling
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            showCustomAlert('Thank you for contacting Cyber Cafe! We will get back to you shortly.', 'Message Sent');
            contactForm.reset();
        });
    }
});
document.addEventListener('DOMContentLoaded', () => {
    // Defined Admin Accounts
    const validAdmins = [
        { username: "Haris1", password: "Haris@107" },
        { username: "Haris2", password: "Haris@107" },
        { username: "Haris3", password: "Haris@107" },
        { username: "Haris4", password: "Haris@107" },
        { username: "Haris5", password: "Haris@107" },
        { username: "Haris6", password: "Haris@107" },
        { username: "Haris7", password: "Haris@107" },
        { username: "Haris8", password: "Haris@107" }
    ];

    // Seed default bookings if empty
    if (localStorage.getItem('cyberCafeBookings') === null) {
        const defaultBookings = [
            { id: 1, station: "PC-01", customer: "Alex Johnson", zone: "Pro Gaming Arena", time: "14:00 - 17:00", status: "Active" },
            { id: 2, station: "PC-03", customer: "Sarah Smith", zone: "Private Work Booth", time: "15:30 - 18:30", status: "Active" }
        ];
        localStorage.setItem('cyberCafeBookings', JSON.stringify(defaultBookings));
    }

    // Seed default contact messages if empty
    if (localStorage.getItem('cyberCafeMessages') === null) {
        const defaultMessages = [
            { id: 1, name: "David Lee", email: "david@example.com", subject: "LAN Party Reservation", message: "Hey, do you support private 10-man tournament setups?", date: "08/05/2026 14:20" }
        ];
        localStorage.setItem('cyberCafeMessages', JSON.stringify(defaultMessages));
    }

    // DOM Elements
    const loginSection = document.getElementById('admin-login-section');
    const dashboardSection = document.getElementById('admin-dashboard-section');
    const loginForm = document.getElementById('admin-login-form');
    const usernameInput = document.getElementById('admin-username');
    const passwordInput = document.getElementById('admin-password');
    const errorMsg = document.getElementById('login-error');
    const loggedAdminName = document.getElementById('logged-admin-name');
    const logoutBtn = document.getElementById('logout-btn');
    const bookingsTableBody = document.querySelector('.admin-table tbody');
    const messagesTableBody = document.querySelector('#contact-messages-table tbody');

    // 1. Render Bookings Table
    function renderBookings() {
        if (!bookingsTableBody) return;

        const bookings = JSON.parse(localStorage.getItem('cyberCafeBookings')) || [];
        bookingsTableBody.innerHTML = '';

        if (bookings.length === 0) {
            bookingsTableBody.innerHTML = `
                <tr>
                    <td colspan="6" style="text-align: center; padding: 2rem; color: var(--text-secondary); font-weight: 500;">
                        There is not anything booked Right Now
                    </td>
                </tr>
            `;
            return;
        }

        bookings.forEach(booking => {
            const row = document.createElement('tr');
            const statusClass = booking.status.toLowerCase() === 'active' ? 'active' : 'pending';

            row.innerHTML = `
                <td>${booking.station}</td>
                <td>${booking.customer}</td>
                <td>${booking.zone}</td>
                <td>${booking.time}</td>
                <td><span class="status ${statusClass}">${booking.status}</span></td>
                <td><button class="btn-sm action-btn" data-id="${booking.id}">End Session</button></td>
            `;
            bookingsTableBody.appendChild(row);
        });

        document.querySelectorAll('.action-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const bookingId = parseInt(e.target.getAttribute('data-id'));
                removeBooking(bookingId);
            });
        });
    }

    function removeBooking(id) {
        let bookings = JSON.parse(localStorage.getItem('cyberCafeBookings')) || [];
        bookings = bookings.filter(b => b.id !== id);
        localStorage.setItem('cyberCafeBookings', JSON.stringify(bookings));
        renderBookings();
    }

    // 2. Render Contact Messages Table
    function renderMessages() {
        if (!messagesTableBody) return;

        const messages = JSON.parse(localStorage.getItem('cyberCafeMessages')) || [];
        messagesTableBody.innerHTML = '';

        if (messages.length === 0) {
            messagesTableBody.innerHTML = `
                <tr>
                    <td colspan="6" style="text-align: center; padding: 2rem; color: var(--text-secondary); font-weight: 500;">
                        No contact inquiries right now.
                    </td>
                </tr>
            `;
            return;
        }

        messages.forEach(msg => {
            const row = document.createElement('tr');

            row.innerHTML = `
                <td>${msg.date}</td>
                <td>${msg.name}</td>
                <td><a href="mailto:${msg.email}" style="color: var(--accent-cyan); text-decoration: none;">${msg.email}</a></td>
                <td>${msg.subject}</td>
                <td style="max-width: 250px; white-space: normal;">${msg.message}</td>
                <td><button class="btn-sm delete-msg-btn" data-id="${msg.id}">Dismiss</button></td>
            `;
            messagesTableBody.appendChild(row);
        });

        document.querySelectorAll('.delete-msg-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const msgId = parseInt(e.target.getAttribute('data-id'));
                removeMessage(msgId);
            });
        });
    }

    function removeMessage(id) {
        let messages = JSON.parse(localStorage.getItem('cyberCafeMessages')) || [];
        messages = messages.filter(m => m.id !== id);
        localStorage.setItem('cyberCafeMessages', JSON.stringify(messages));
        renderMessages();
    }

    // Auth Status Checker
    function checkAuthStatus() {
        const activeAdmin = sessionStorage.getItem('activeAdmin');

        if (activeAdmin) {
            loginSection.style.display = 'none';
            dashboardSection.style.display = 'block';
            if (logoutBtn) logoutBtn.style.display = 'inline-block';
            if (loggedAdminName) loggedAdminName.textContent = activeAdmin;
            renderBookings();
            renderMessages();
        } else {
            loginSection.style.display = 'block';
            dashboardSection.style.display = 'none';
            if (logoutBtn) logoutBtn.style.display = 'none';
        }
    }

    // Login Form Handler
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const enteredUsername = usernameInput.value.trim();
            const enteredPassword = passwordInput.value;

            const foundAdmin = validAdmins.find(
                acc => acc.username === enteredUsername && acc.password === enteredPassword
            );

            if (foundAdmin) {
                sessionStorage.setItem('activeAdmin', foundAdmin.username);
                errorMsg.style.display = 'none';
                loginForm.reset();
                checkAuthStatus();
            } else {
                errorMsg.style.display = 'block';
            }
        });
    }

    // Logout Handler
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            sessionStorage.removeItem('activeAdmin');
            checkAuthStatus();
        });
    }

    checkAuthStatus();
});

document.addEventListener('DOMContentLoaded', () => {
    // 1. Defined Admin Accounts
    const validAdmins = [
        { username: "Haris8", password: "Haris@107" },
        { username: "Haris1", password: "Haris@107" },
        { username: "Haris2", password: "Haris@107" }
    ];

    // Seed default sample bookings if storage key doesn't exist yet
    if (localStorage.getItem('cyberCafeBookings') === null) {
        const defaultBookings = [
            { id: 1, station: "PC-01", customer: "Alex Johnson", zone: "Pro Gaming Arena", time: "14:00 - 17:00", status: "Active" },
            { id: 2, station: "PC-03", customer: "Sarah Smith", zone: "Private Work Booth", time: "15:30 - 18:30", status: "Active" },
            { id: 3, station: "PC-06", customer: "Michael Brown", zone: "Standard PC", time: "16:00 - 17:00", status: "Reserved" }
        ];
        localStorage.setItem('cyberCafeBookings', JSON.stringify(defaultBookings));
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
    const tableBody = document.querySelector('.admin-table tbody');

    // Render bookings table
    function renderBookings() {
        if (!tableBody) return;

        const bookings = JSON.parse(localStorage.getItem('cyberCafeBookings')) || [];
        tableBody.innerHTML = '';

        // Check if there are no booked PCs
        if (bookings.length === 0) {
            tableBody.innerHTML = `
                <tr>
                    <td colspan="6" style="text-align: center; padding: 2rem; color: var(--text-secondary); font-weight: 500;">
                        There is not anything booked Right Now
                    </td>
                </tr>
            `;
            return;
        }

        // Render rows when bookings exist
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
            tableBody.appendChild(row);
        });

        // Add click listeners to action buttons
        document.querySelectorAll('.action-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const bookingId = parseInt(e.target.getAttribute('data-id'));
                removeBooking(bookingId);
            });
        });
    }

    // Function to end/remove booking from Admin panel
    function removeBooking(id) {
        let bookings = JSON.parse(localStorage.getItem('cyberCafeBookings')) || [];
        bookings = bookings.filter(b => b.id !== id);
        localStorage.setItem('cyberCafeBookings', JSON.stringify(bookings));
        renderBookings();
    }

    // Check auth status
    function checkAuthStatus() {
        const activeAdmin = sessionStorage.getItem('activeAdmin');

        if (activeAdmin) {
            loginSection.style.display = 'none';
            dashboardSection.style.display = 'block';
            if (logoutBtn) logoutBtn.style.display = 'inline-block';
            if (loggedAdminName) loggedAdminName.textContent = activeAdmin;
            renderBookings();
        } else {
            loginSection.style.display = 'block';
            dashboardSection.style.display = 'none';
            if (logoutBtn) logoutBtn.style.display = 'none';
        }
    }

    // Login Form Event Handler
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

    // Initial load check
    checkAuthStatus();
});
document.addEventListener('DOMContentLoaded', () => {
    const selectPlanBtns = document.querySelectorAll('.pricing-card .btn, .bundle-box .btn-link');

    selectPlanBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const planCard = btn.closest('.pricing-card');
            if (planCard) {
                const planTitle = planCard.querySelector('h3').textContent.toLowerCase();
                
                // Store pre-selected plan to auto-select on booking page
                if (planTitle.includes('gaming')) {
                    localStorage.setItem('selectedZone', 'gaming');
                } else if (planTitle.includes('booth') || planTitle.includes('private')) {
                    localStorage.setItem('selectedZone', 'workstation');
                } else {
                    localStorage.setItem('selectedZone', 'standard');
                }
            }
        });
    });
});
// Sample payment data with additional details
const payments = [
    { 
        name: "Netflix Premium", 
        amount: 22.99, 
        category: "entertainment", 
        date: new Date(2025, 10, 27),
        startDate: new Date(2023, 0, 15),
        frequency: "monthly"
    },
    { 
        name: "Spotify Premium", 
        amount: 10.99, 
        category: "entertainment", 
        date: new Date(2025, 11, 15),
        startDate: new Date(2022, 5, 20),
        frequency: "monthly"
    },
    { 
        name: "Disney+ Bundle", 
        amount: 19.99, 
        category: "entertainment", 
        date: new Date(2025, 11, 5),
        startDate: new Date(2024, 2, 10),
        frequency: "monthly"
    },
    { 
        name: "YouTube Premium", 
        amount: 11.00, 
        category: "entertainment", 
        date: new Date(2025, 11, 20),
        startDate: new Date(2024, 8, 1),
        frequency: "monthly"
    },
    { 
        name: "Home Security Pro", 
        amount: 49.00, 
        category: "home", 
        date: new Date(2025, 10, 29),
        startDate: new Date(2023, 6, 15),
        frequency: "monthly"
    },
    { 
        name: "LawnCare Monthly", 
        amount: 85.00, 
        category: "home", 
        date: new Date(2025, 11, 1),
        startDate: new Date(2024, 3, 1),
        frequency: "monthly"
    },
    { 
        name: "CleanHome Service", 
        amount: 55.00, 
        category: "home", 
        date: new Date(2025, 11, 10),
        startDate: new Date(2024, 0, 5),
        frequency: "monthly"
    },
    { 
        name: "City Power & Light", 
        amount: 87.50, 
        category: "utilities", 
        date: new Date(2025, 10, 30),
        startDate: new Date(2022, 0, 1),
        frequency: "monthly"
    },
    { 
        name: "Metro Internet", 
        amount: 56.49, 
        category: "utilities", 
        date: new Date(2025, 11, 8),
        startDate: new Date(2023, 3, 10),
        frequency: "monthly"
    },
    { 
        name: "FitnessPro Membership", 
        amount: 39.99, 
        category: "other", 
        date: new Date(2025, 11, 3),
        startDate: new Date(2023, 10, 1),
        frequency: "monthly"
    },
    { 
        name: "CloudStorage Plus", 
        amount: 9.99, 
        category: "other", 
        date: new Date(2025, 11, 12),
        startDate: new Date(2024, 6, 20),
        frequency: "monthly"
    },
];

let currentMonth = 10; // November (0-indexed)
let currentYear = 2025;

// Modal elements
const modal = document.getElementById('payment-modal');
const modalClose = document.getElementById('close-modal');

// Close modal
modalClose.addEventListener('click', () => {
    modal.classList.remove('active');
});

// Close modal when clicking outside
modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.classList.remove('active');
    }
});

// Close modal with ESC key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
        modal.classList.remove('active');
    }
});

// Calculate lifetime cost
function calculateLifetimeCost(payment) {
    const now = new Date();
    const monthsActive = (now.getFullYear() - payment.startDate.getFullYear()) * 12 + 
                         (now.getMonth() - payment.startDate.getMonth());
    return (monthsActive * payment.amount).toFixed(2);
}

// Format date
function formatDate(date) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return date.toLocaleDateString('en-US', options);
}

// Show payment modal
function showPaymentModal(dayPayments, day, month, year) {
    const monthNames = ["January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
    ];
    
    document.getElementById('modal-title').textContent = `Payments - ${monthNames[month]} ${day}, ${year}`;
    
    const modalBody = document.getElementById('modal-body');
    modalBody.innerHTML = '';
    
    if (dayPayments.length === 0) {
        modalBody.innerHTML = '<div class="modal-no-payments">No payments scheduled for this day</div>';
    } else {
        dayPayments.forEach(payment => {
            const lifetimeCost = calculateLifetimeCost(payment);
            const monthsActive = Math.floor(
                ((new Date().getFullYear() - payment.startDate.getFullYear()) * 12 + 
                (new Date().getMonth() - payment.startDate.getMonth()))
            );
            
            const paymentHTML = `
                <div class="modal-payment-item">
                    <div class="modal-payment-header">
                        <div class="modal-payment-title">
                            <h4>${payment.name}</h4>
                            <p>${payment.category.charAt(0).toUpperCase() + payment.category.slice(1)}</p>
                        </div>
                        <div class="modal-payment-amount">$${payment.amount.toFixed(2)}</div>
                    </div>
                    
                    <div class="modal-payment-details">
                        <div class="modal-detail-item">
                            <span class="modal-detail-label">Started</span>
                            <span class="modal-detail-value">${formatDate(payment.startDate)}</span>
                        </div>
                        <div class="modal-detail-item">
                            <span class="modal-detail-label">Frequency</span>
                            <span class="modal-detail-value">${payment.frequency.charAt(0).toUpperCase() + payment.frequency.slice(1)}</span>
                        </div>
                        <div class="modal-detail-item">
                            <span class="modal-detail-label">Next Payment</span>
                            <span class="modal-detail-value">${formatDate(payment.date)}</span>
                        </div>
                        <div class="modal-detail-item">
                            <span class="modal-detail-label">Active For</span>
                            <span class="modal-detail-value">${monthsActive} months</span>
                        </div>
                    </div>
                    
                    <div class="modal-lifetime-cost">
                        <p>Lifetime Expense</p>
                        <h3>$${lifetimeCost}</h3>
                    </div>
                    
                    <div class="modal-actions">
                        <button class="btn-secondary" onclick="editSubscription('${payment.name}')">Edit Subscription</button>
                        <button class="btn-danger" onclick="cancelSubscription('${payment.name}')">Cancel Subscription</button>
                    </div>
                </div>
            `;
            
            modalBody.innerHTML += paymentHTML;
        });
    }
    
    modal.classList.add('active');
}

// Edit subscription function (make it globally accessible)
window.editSubscription = function(serviceName) {
    alert(`Edit ${serviceName}\n\nThis would open an edit form where you could:\n• Update payment amount\n• Change payment date\n• Modify notification settings\n• Update category`);
};

// Cancel subscription function (make it globally accessible)
window.cancelSubscription = function(serviceName) {
    if (confirm(`Are you sure you want to cancel ${serviceName}?\n\nThis will:\n• Remove it from your active subscriptions\n• Stop tracking future payments\n• Keep historical data for analytics`)) {
        alert(`${serviceName} has been cancelled successfully.\n\nYou can reactivate it anytime from your archived subscriptions.`);
        modal.classList.remove('active');
    }
};

// Navigation
document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', (e) => {
        e.preventDefault();
        const view = item.dataset.view;
        
        if (!view) return;

        // Update active nav item
        document.querySelectorAll('.nav-item').forEach(nav => nav.classList.remove('active'));
        item.classList.add('active');

        // Update view
        document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
        document.getElementById(`${view}-view`).classList.add('active');

        // Update title
        const titles = {
            'dashboard': 'Dashboard Overview',
            'calendar': 'Payment Calendar',
            'subscriptions': 'All Subscriptions'
        };
        document.getElementById('view-title').textContent = titles[view] || 'Dashboard';

        // Render calendar if calendar view is activated
        if (view === 'calendar') {
            renderCalendar();
        }
    });
});

// Calendar navigation
document.getElementById('prev-month').addEventListener('click', () => {
    currentMonth--;
    if (currentMonth < 0) {
        currentMonth = 11;
        currentYear--;
    }
    renderCalendar();
});

document.getElementById('next-month').addEventListener('click', () => {
    currentMonth++;
    if (currentMonth > 11) {
        currentMonth = 0;
        currentYear++;
    }
    renderCalendar();
});

// Render calendar
function renderCalendar() {
    const monthNames = ["January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
    ];

    document.getElementById('current-month').textContent = `${monthNames[currentMonth]} ${currentYear}`;

    const firstDay = new Date(currentYear, currentMonth, 1);
    const lastDay = new Date(currentYear, currentMonth + 1, 0);
    const prevLastDay = new Date(currentYear, currentMonth, 0);
    
    const firstDayIndex = firstDay.getDay();
    const lastDayIndex = lastDay.getDay();
    const numberOfDays = lastDay.getDate();
    const prevNumberOfDays = prevLastDay.getDate();

    const calendarDays = document.getElementById('calendar-days');
    calendarDays.innerHTML = '';

    // Previous month days
    for (let i = firstDayIndex; i > 0; i--) {
        const day = document.createElement('div');
        day.className = 'calendar-day other-month';
        day.innerHTML = `<span class="day-number">${prevNumberOfDays - i + 1}</span>`;
        calendarDays.appendChild(day);
    }

    // Current month days
    const today = new Date();
    for (let i = 1; i <= numberOfDays; i++) {
        const day = document.createElement('div');
        day.className = 'calendar-day';
        
        // Check if today
        if (i === today.getDate() && currentMonth === today.getMonth() && currentYear === today.getFullYear()) {
            day.classList.add('today');
        }

        const currentDate = new Date(currentYear, currentMonth, i);
        const dayPayments = payments.filter(payment => {
            return payment.date.getDate() === i &&
                   payment.date.getMonth() === currentMonth &&
                   payment.date.getFullYear() === currentYear;
        });

        let paymentsHTML = '';
        if (dayPayments.length > 0) {
            paymentsHTML = '<div class="day-payments">';
            dayPayments.forEach(payment => {
                paymentsHTML += `<div class="payment-dot ${payment.category}" title="${payment.name} - $${payment.amount}"></div>`;
            });
            paymentsHTML += '</div>';
        }

        day.innerHTML = `
            <span class="day-number">${i}</span>
            ${paymentsHTML}
        `;

        // Add click event to show payment modal
        day.style.cursor = 'pointer';
        day.addEventListener('click', () => {
            showPaymentModal(dayPayments, i, currentMonth, currentYear);
        });

        calendarDays.appendChild(day);
    }

    // Next month days
    const remainingDays = 6 - lastDayIndex;
    for (let i = 1; i <= remainingDays; i++) {
        const day = document.createElement('div');
        day.className = 'calendar-day other-month';
        day.innerHTML = `<span class="day-number">${i}</span>`;
        calendarDays.appendChild(day);
    }
}

// Initial calendar render
renderCalendar();

// Button interactions
document.querySelectorAll('.btn-secondary, .btn-danger').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const action = e.target.classList.contains('btn-danger') ? 'cancel' : 'edit';
        const card = e.target.closest('.subscription-card');
        const serviceName = card.querySelector('h4').textContent;
        
        if (action === 'cancel') {
            if (confirm(`Are you sure you want to cancel ${serviceName}?`)) {
                alert(`${serviceName} has been cancelled.`);
            }
        } else {
            alert(`Edit functionality for ${serviceName} would open here.`);
        }
    });
});

// Add subscription button
document.querySelector('.btn-primary').addEventListener('click', () => {
    alert('Add subscription form would open here.');
});

// Add hover effect to payment items
document.querySelectorAll('.payment-item').forEach(item => {
    item.addEventListener('click', () => {
        const serviceName = item.querySelector('h4').textContent;
        const amount = item.querySelector('.payment-amount').textContent;
        const date = item.querySelector('p').textContent;
        alert(`${serviceName}\n${date}\nAmount: ${amount}`);
    });
});

// Add hover effect to stat cards
document.querySelectorAll('.stat-card').forEach(card => {
    card.addEventListener('click', () => {
        const category = card.querySelector('.stat-label').textContent;
        const amount = card.querySelector('.stat-value').textContent;
        const count = card.querySelector('.stat-count').textContent;
        alert(`${category}\nTotal: ${amount}\n${count}`);
    });
});

console.log('PulseGuard Demo App Loaded Successfully! 💰');


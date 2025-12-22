// Sample payment data with additional details
const payments = [
    { 
        name: "Netflix Premium", 
        amount: 22.99, 
        category: "entertainment", 
        date: new Date(2025, 10, 27),
        startDate: new Date(2023, 0, 15),
        frequency: "monthly",
        priceHistory: [
            { date: new Date(2023, 0, 15), amount: 19.99 },
            { date: new Date(2024, 0, 15), amount: 20.99 },
            { date: new Date(2024, 9, 15), amount: 22.99 }
        ]
    },
    { 
        name: "Spotify Premium", 
        amount: 10.99, 
        category: "entertainment", 
        date: new Date(2025, 11, 15),
        startDate: new Date(2022, 5, 20),
        frequency: "monthly",
        priceHistory: [
            { date: new Date(2022, 5, 20), amount: 9.99 },
            { date: new Date(2023, 6, 1), amount: 10.99 }
        ]
    },
    { 
        name: "Disney+ Bundle", 
        amount: 19.99, 
        category: "entertainment", 
        date: new Date(2025, 11, 5),
        startDate: new Date(2024, 2, 10),
        frequency: "monthly",
        priceHistory: [
            { date: new Date(2024, 2, 10), amount: 19.99 }
        ]
    },
    { 
        name: "YouTube Premium", 
        amount: 11.00, 
        category: "entertainment", 
        date: new Date(2025, 11, 20),
        startDate: new Date(2024, 8, 1),
        frequency: "monthly",
        priceHistory: [
            { date: new Date(2024, 8, 1), amount: 11.00 }
        ]
    },
    { 
        name: "Home Security Pro", 
        amount: 49.00, 
        category: "home", 
        date: new Date(2025, 10, 29),
        startDate: new Date(2023, 6, 15),
        frequency: "monthly",
        priceHistory: [
            { date: new Date(2023, 6, 15), amount: 45.00 },
            { date: new Date(2024, 6, 15), amount: 49.00 }
        ]
    },
    { 
        name: "LawnCare Monthly", 
        amount: 85.00, 
        category: "home", 
        date: new Date(2025, 11, 1),
        startDate: new Date(2024, 3, 1),
        frequency: "monthly",
        priceHistory: [
            { date: new Date(2024, 3, 1), amount: 80.00 },
            { date: new Date(2025, 2, 1), amount: 85.00 }
        ]
    },
    { 
        name: "CleanHome Service", 
        amount: 55.00, 
        category: "home", 
        date: new Date(2025, 11, 10),
        startDate: new Date(2024, 0, 5),
        frequency: "monthly",
        priceHistory: [
            { date: new Date(2024, 0, 5), amount: 55.00 }
        ]
    },
    { 
        name: "City Power & Light", 
        amount: 87.50, 
        category: "utilities", 
        date: new Date(2025, 10, 30),
        startDate: new Date(2022, 0, 1),
        frequency: "monthly",
        priceHistory: [
            { date: new Date(2022, 0, 1), amount: 75.00 },
            { date: new Date(2023, 0, 1), amount: 82.00 },
            { date: new Date(2024, 0, 1), amount: 87.50 }
        ]
    },
    { 
        name: "Metro Internet", 
        amount: 56.49, 
        category: "utilities", 
        date: new Date(2025, 11, 8),
        startDate: new Date(2023, 3, 10),
        frequency: "monthly",
        priceHistory: [
            { date: new Date(2023, 3, 10), amount: 54.99 },
            { date: new Date(2024, 5, 10), amount: 56.49 }
        ]
    },
    { 
        name: "FitnessPro Membership", 
        amount: 39.99, 
        category: "other", 
        date: new Date(2025, 11, 3),
        startDate: new Date(2023, 10, 1),
        frequency: "monthly",
        priceHistory: [
            { date: new Date(2023, 10, 1), amount: 39.99 }
        ]
    },
    { 
        name: "CloudStorage Plus", 
        amount: 9.99, 
        category: "other", 
        date: new Date(2025, 11, 12),
        startDate: new Date(2024, 6, 20),
        frequency: "monthly",
        priceHistory: [
            { date: new Date(2024, 6, 20), amount: 9.99 }
        ]
    },
    {
        name: "Premium News Subscription",
        amount: 12.99,
        category: "other",
        date: new Date(2025, 11, 15),
        startDate: new Date(2025, 11, 1), // Started in December
        frequency: "monthly",
        priceHistory: [
            { date: new Date(2025, 11, 1), amount: 12.99 }
        ]
    },
    {
        name: "Gaming Plus",
        amount: 14.99,
        category: "entertainment",
        date: new Date(2025, 11, 20),
        startDate: new Date(2025, 11, 5), // Started in December
        frequency: "monthly",
        priceHistory: [
            { date: new Date(2025, 11, 5), amount: 14.99 }
        ]
    },
];

// Historical subscriptions that were cancelled
const historicalPayments = [
    {
        name: "HBO Max",
        amount: 15.99,
        category: "entertainment",
        startDate: new Date(2023, 5, 1),
        endDate: new Date(2024, 10, 15),
        frequency: "monthly",
        priceHistory: [
            { date: new Date(2023, 5, 1), amount: 14.99 },
            { date: new Date(2024, 5, 1), amount: 15.99 }
        ]
    },
    {
        name: "Old Gym Membership",
        amount: 49.99,
        category: "other",
        startDate: new Date(2022, 0, 1),
        endDate: new Date(2023, 9, 30),
        frequency: "monthly",
        priceHistory: [
            { date: new Date(2022, 0, 1), amount: 49.99 }
        ]
    },
    {
        name: "Trial Magazine Subscription",
        amount: 7.99,
        category: "other",
        startDate: new Date(2025, 8, 1), // Started in September 2025
        endDate: new Date(2025, 10, 30), // Ended in November 2025
        frequency: "monthly",
        priceHistory: [
            { date: new Date(2025, 8, 1), amount: 7.99 }
        ]
    }
];

// Comparison state - Period 1 is "current" (newer), Period 2 is "previous" (older)
let selectedComparisonPeriod1 = { month: 11, year: 2025 }; // December 2025 (newer)
let selectedComparisonPeriod2 = { month: 10, year: 2025 }; // November 2025 (older)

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
        // Find and remove the subscription from payments array
        const index = payments.findIndex(p => p.name === serviceName);
        if (index !== -1) {
            const cancelledPayment = payments[index];
            
            // Move to historical payments with end date
            historicalPayments.push({
                ...cancelledPayment,
                endDate: new Date(), // Mark as ended today
                isHistorical: true
            });
            
            // Remove from active payments
            payments.splice(index, 1);
            
            // Refresh views
            updateMonthlyTotal();
            renderCalendar();
            updateDashboard();
            updateSubscriptionsView();
            
            showNotification(`${serviceName} has been cancelled successfully.`, 'success');
        }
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
            'subscriptions': 'All Subscriptions',
            'analytics': 'Analytics & Insights'
        };
        document.getElementById('view-title').textContent = titles[view] || 'Dashboard';

        // Render calendar if calendar view is activated
        if (view === 'calendar') {
            renderCalendar();
        }
        
        // Render analytics if analytics view is activated
        if (view === 'analytics') {
            renderAnalytics();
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
                paymentsHTML += `
                    <div class="payment-indicator ${payment.category}" title="${payment.name} - $${payment.amount}">
                        <span class="payment-name">${payment.name}</span>
                        <span class="payment-amt">$${payment.amount.toFixed(2)}</span>
                    </div>`;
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

// Initialize subscriptions view
updateSubscriptionsView();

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

// Subscription modal elements
const subscriptionModal = document.getElementById('subscription-modal');
const subscriptionModalClose = document.getElementById('close-subscription-modal');
const subscriptionForm = document.getElementById('subscription-form');
const cancelSubscriptionForm = document.getElementById('cancel-subscription-form');

// Close subscription modal
subscriptionModalClose.addEventListener('click', () => {
    subscriptionModal.classList.remove('active');
    subscriptionForm.reset();
});

cancelSubscriptionForm.addEventListener('click', () => {
    subscriptionModal.classList.remove('active');
    subscriptionForm.reset();
});

// Close subscription modal when clicking outside
subscriptionModal.addEventListener('click', (e) => {
    if (e.target === subscriptionModal) {
        subscriptionModal.classList.remove('active');
        subscriptionForm.reset();
    }
});

// Add subscription button
document.querySelector('.btn-primary').addEventListener('click', () => {
    document.getElementById('subscription-modal-title').textContent = 'Add Subscription';
    subscriptionModal.classList.add('active');
    
    // Set default date to tomorrow
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    document.getElementById('subscription-date').valueAsDate = tomorrow;
});

// Handle subscription form submission
subscriptionForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = document.getElementById('subscription-name').value;
    const amount = parseFloat(document.getElementById('subscription-amount').value);
    const category = document.getElementById('subscription-category').value;
    const dateInput = document.getElementById('subscription-date').value;
    const frequency = document.getElementById('subscription-frequency').value;
    
    const date = new Date(dateInput + 'T00:00:00');
    
    // Add new payment to the payments array
    payments.push({
        name: name,
        amount: amount,
        category: category,
        date: date,
        startDate: new Date(),
        frequency: frequency,
        priceHistory: [
            { date: new Date(), amount: amount }
        ]
    });
    
    // Close modal and reset form
    subscriptionModal.classList.remove('active');
    subscriptionForm.reset();
    
    // Refresh views
    updateMonthlyTotal();
    renderCalendar();
    updateDashboard();
    updateSubscriptionsView();
    
    // Show success message
    showNotification(`${name} added successfully!`, 'success');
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

// Helper function to update monthly total
function updateMonthlyTotal() {
    const monthlyTotal = payments.reduce((sum, payment) => {
        if (payment.frequency === 'monthly') {
            return sum + payment.amount;
        } else if (payment.frequency === 'yearly') {
            return sum + (payment.amount / 12);
        } else if (payment.frequency === 'weekly') {
            return sum + (payment.amount * 4);
        }
        return sum;
    }, 0);
    
    document.querySelector('.monthly-total h2').textContent = `$${monthlyTotal.toFixed(2)}`;
}

// Helper function to update dashboard
function updateDashboard() {
    // Calculate category totals
    const categoryTotals = {
        entertainment: 0,
        home: 0,
        utilities: 0,
        other: 0
    };
    
    const categoryCounts = {
        entertainment: 0,
        home: 0,
        utilities: 0,
        other: 0
    };
    
    payments.forEach(payment => {
        let monthlyAmount = payment.amount;
        if (payment.frequency === 'yearly') {
            monthlyAmount = payment.amount / 12;
        } else if (payment.frequency === 'weekly') {
            monthlyAmount = payment.amount * 4;
        }
        
        categoryTotals[payment.category] += monthlyAmount;
        categoryCounts[payment.category]++;
    });
    
    // Update stat cards
    const statCards = document.querySelectorAll('.stat-card');
    const categories = ['entertainment', 'home', 'utilities', 'other'];
    const categoryLabels = {
        entertainment: 'Entertainment',
        home: 'Home Services',
        utilities: 'Utilities',
        other: 'Other'
    };
    
    statCards.forEach((card, index) => {
        const category = categories[index];
        card.querySelector('.stat-value').textContent = `$${categoryTotals[category].toFixed(2)}`;
        card.querySelector('.stat-count').textContent = `${categoryCounts[category]} service${categoryCounts[category] !== 1 ? 's' : ''}`;
    });
    
    // Update upcoming payments
    const now = new Date();
    const upcomingPayments = payments
        .filter(p => p.date >= now)
        .sort((a, b) => a.date - b.date)
        .slice(0, 3);
    
    const paymentList = document.querySelector('.payment-list');
    if (upcomingPayments.length === 0) {
        paymentList.innerHTML = '<div style="padding: 20px; text-align: center; color: #999;">No upcoming payments</div>';
    } else {
        paymentList.innerHTML = upcomingPayments.map(payment => {
            const daysUntil = Math.ceil((payment.date - now) / (1000 * 60 * 60 * 24));
            const dateStr = payment.date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
            
            return `
                <div class="payment-item">
                    <div class="payment-category ${payment.category}"></div>
                    <div class="payment-details">
                        <h4>${payment.name}</h4>
                        <p>Due in ${daysUntil} day${daysUntil !== 1 ? 's' : ''} • ${dateStr}</p>
                    </div>
                    <div class="payment-amount">$${payment.amount.toFixed(2)}</div>
                </div>
            `;
        }).join('');
    }
}

// Helper function to update subscriptions view
function updateSubscriptionsView() {
    const categoryLabels = {
        entertainment: 'Entertainment',
        home: 'Home Services',
        utilities: 'Utilities',
        other: 'Other'
    };
    
    const categories = ['entertainment', 'home', 'utilities', 'other'];
    const subscriptionsList = document.querySelector('.subscriptions-list');
    subscriptionsList.innerHTML = '';
    
    categories.forEach(category => {
        const categoryPayments = payments.filter(p => p.category === category);
        
        if (categoryPayments.length === 0) return;
        
        const categorySection = document.createElement('div');
        categorySection.className = 'category-section';
        
        categorySection.innerHTML = `
            <h3>${categoryLabels[category]}</h3>
            <div class="subscription-cards">
                ${categoryPayments.map(payment => {
                    const dateStr = payment.date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
                    const frequencyLabel = payment.frequency === 'yearly' ? 'year' : payment.frequency === 'weekly' ? 'week' : 'month';
                    
                    return `
                        <div class="subscription-card ${category}">
                            <div class="subscription-header">
                                <h4>${payment.name}</h4>
                                <span class="badge active">Active</span>
                            </div>
                            <p class="subscription-price">$${payment.amount.toFixed(2)}/${frequencyLabel}</p>
                            <p class="subscription-next">Next payment: ${dateStr}</p>
                            <div class="subscription-actions">
                                <button class="btn-secondary" onclick="editSubscription('${payment.name}')">Edit</button>
                                <button class="btn-danger" onclick="cancelSubscription('${payment.name}')">Cancel</button>
                            </div>
                        </div>
                    `;
                }).join('')}
            </div>
        `;
        
        subscriptionsList.appendChild(categorySection);
    });
}

// Helper function to show notifications
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 24px;
        right: 24px;
        background: ${type === 'success' ? '#10B981' : type === 'error' ? '#EF4444' : '#3B82F6'};
        color: white;
        padding: 16px 24px;
        border-radius: 8px;
        font-size: 14px;
        font-weight: 500;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
        z-index: 10000;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add CSS animations for notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Analytics rendering function
function renderAnalytics() {
    // Calculate stats
    const monthlyTotal = payments.reduce((sum, payment) => {
        if (payment.frequency === 'monthly') {
            return sum + payment.amount;
        } else if (payment.frequency === 'yearly') {
            return sum + (payment.amount / 12);
        } else if (payment.frequency === 'weekly') {
            return sum + (payment.amount * 4);
        }
        return sum;
    }, 0);
    
    const yearlyTotal = monthlyTotal * 12;
    const averageCost = payments.length > 0 ? monthlyTotal / payments.length : 0;
    
    // Update stats
    document.getElementById('analytics-monthly').textContent = `$${monthlyTotal.toFixed(2)}`;
    document.getElementById('analytics-count').textContent = payments.length;
    document.getElementById('analytics-yearly').textContent = `$${yearlyTotal.toFixed(2)}`;
    document.getElementById('analytics-average').textContent = `$${averageCost.toFixed(2)}`;
    
    // Calculate category breakdown
    const categoryData = {
        entertainment: { total: 0, count: 0, color: '#1a1a1a', label: 'Entertainment' },
        home: { total: 0, count: 0, color: '#666', label: 'Home Services' },
        utilities: { total: 0, count: 0, color: '#999', label: 'Utilities' },
        other: { total: 0, count: 0, color: '#ccc', label: 'Other' }
    };
    
    payments.forEach(payment => {
        let monthlyAmount = payment.amount;
        if (payment.frequency === 'yearly') {
            monthlyAmount = payment.amount / 12;
        } else if (payment.frequency === 'weekly') {
            monthlyAmount = payment.amount * 4;
        }
        
        categoryData[payment.category].total += monthlyAmount;
        categoryData[payment.category].count++;
    });
    
    // Render pie chart
    renderPieChart(categoryData);
    
    // Render monthly breakdown
    renderMonthlyBreakdown(categoryData);
    
    // Generate insights
    generateInsights(categoryData, monthlyTotal);
    
    // Render month comparison
    renderMonthComparison(categoryData, monthlyTotal);
}

// Simple pie chart renderer
function renderPieChart(categoryData) {
    const canvas = document.getElementById('category-chart');
    const ctx = canvas.getContext('2d');
    const legend = document.getElementById('category-legend');
    
    // Set canvas size
    canvas.width = 300;
    canvas.height = 300;
    
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const radius = 120;
    
    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Calculate total and percentages
    const total = Object.values(categoryData).reduce((sum, cat) => sum + cat.total, 0);
    
    if (total === 0) {
        // Draw empty state
        ctx.fillStyle = '#f0f0f0';
        ctx.beginPath();
        ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.fillStyle = '#999';
        ctx.font = '14px -apple-system, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('No data', centerX, centerY);
        
        legend.innerHTML = '<p style="color: #999; text-align: center;">Add subscriptions to see breakdown</p>';
        return;
    }
    
    let currentAngle = -Math.PI / 2;
    legend.innerHTML = '';
    
    Object.entries(categoryData).forEach(([key, data]) => {
        if (data.total === 0) return;
        
        const percentage = (data.total / total) * 100;
        const sliceAngle = (data.total / total) * Math.PI * 2;
        
        // Draw slice
        ctx.fillStyle = data.color;
        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.arc(centerX, centerY, radius, currentAngle, currentAngle + sliceAngle);
        ctx.closePath();
        ctx.fill();
        
        // Draw border
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2;
        ctx.stroke();
        
        currentAngle += sliceAngle;
        
        // Add legend item
        const legendItem = document.createElement('div');
        legendItem.className = 'legend-item';
        legendItem.innerHTML = `
            <div class="legend-item-left">
                <div class="legend-color" style="background: ${data.color};"></div>
                <span class="legend-label">${data.label}</span>
            </div>
            <span class="legend-value">$${data.total.toFixed(2)} (${percentage.toFixed(1)}%)</span>
        `;
        legend.appendChild(legendItem);
    });
}

// Render monthly breakdown
function renderMonthlyBreakdown(categoryData) {
    const container = document.getElementById('monthly-breakdown');
    container.innerHTML = '';
    
    const categoryIcons = {
        entertainment: '■',
        home: '◆',
        utilities: '▲',
        other: '●'
    };
    
    Object.entries(categoryData).forEach(([key, data]) => {
        if (data.total === 0) return;
        
        const item = document.createElement('div');
        item.className = 'breakdown-item';
        item.innerHTML = `
            <div class="breakdown-item-left">
                <div class="breakdown-icon">${categoryIcons[key]}</div>
                <div class="breakdown-info">
                    <h4>${data.label}</h4>
                    <p>${data.count} service${data.count !== 1 ? 's' : ''}</p>
                </div>
            </div>
            <div class="breakdown-amount">$${data.total.toFixed(2)}</div>
        `;
        container.appendChild(item);
    });
    
    if (container.children.length === 0) {
        container.innerHTML = '<p style="color: #999; text-align: center; padding: 20px;">No subscriptions to display</p>';
    }
}

// Helper function to get price at a specific date
function getPriceAtDate(payment, targetDate) {
    if (!payment.priceHistory || payment.priceHistory.length === 0) {
        return payment.amount;
    }
    
    // Find the most recent price change before or on the target date
    let applicablePrice = payment.priceHistory[0].amount;
    
    for (const priceChange of payment.priceHistory) {
        if (priceChange.date <= targetDate) {
            applicablePrice = priceChange.amount;
        } else {
            break;
        }
    }
    
    return applicablePrice;
}

// Get subscriptions active in a specific period
function getSubscriptionsForPeriod(month, year) {
    const periodDate = new Date(year, month, 15); // Middle of month
    const periodStart = new Date(year, month, 1);
    const periodEnd = new Date(year, month + 1, 0);
    
    const activeSubscriptions = [];
    
    // Check current subscriptions
    for (const payment of payments) {
        if (payment.startDate <= periodEnd) {
            const price = getPriceAtDate(payment, periodDate);
            activeSubscriptions.push({
                ...payment,
                effectiveAmount: price
            });
        }
    }
    
    // Check historical subscriptions
    for (const payment of historicalPayments) {
        if (payment.startDate <= periodEnd && payment.endDate >= periodStart) {
            const price = getPriceAtDate(payment, periodDate);
            activeSubscriptions.push({
                ...payment,
                effectiveAmount: price,
                isHistorical: true
            });
        }
    }
    
    return activeSubscriptions;
}

// Calculate total for a period
function calculatePeriodTotal(subscriptions) {
    return subscriptions.reduce((sum, sub) => {
        let monthlyAmount = sub.effectiveAmount;
        if (sub.frequency === 'yearly') {
            monthlyAmount = sub.effectiveAmount / 12;
        } else if (sub.frequency === 'weekly') {
            monthlyAmount = sub.effectiveAmount * 4;
        }
        return sum + monthlyAmount;
    }, 0);
}

// Compare two periods and identify changes
function compareSubscriptions(period1Subs, period2Subs) {
    const newSubscriptions = [];
    const removedSubscriptions = [];
    const priceChanges = [];
    const unchanged = [];
    
    // Find new subscriptions (in period1 but not in period2)
    for (const sub1 of period1Subs) {
        const sub2 = period2Subs.find(s => s.name === sub1.name);
        if (!sub2) {
            newSubscriptions.push(sub1);
        } else {
            // Check for price changes
            if (Math.abs(sub1.effectiveAmount - sub2.effectiveAmount) > 0.01) {
                priceChanges.push({
                    ...sub1,
                    oldAmount: sub2.effectiveAmount,
                    newAmount: sub1.effectiveAmount
                });
            } else {
                unchanged.push(sub1);
            }
        }
    }
    
    // Find removed subscriptions (in period2 but not in period1)
    for (const sub2 of period2Subs) {
        const sub1 = period1Subs.find(s => s.name === sub2.name);
        if (!sub1) {
            removedSubscriptions.push(sub2);
        }
    }
    
    return { newSubscriptions, removedSubscriptions, priceChanges, unchanged };
}

// Render subscription changes
function renderSubscriptionChanges(changes) {
    const container = document.getElementById('subscription-changes');
    container.innerHTML = '';
    
    const hasChanges = changes.newSubscriptions.length > 0 || 
                       changes.removedSubscriptions.length > 0 || 
                       changes.priceChanges.length > 0;
    
    if (!hasChanges) {
        container.innerHTML = '<div class="no-changes">No subscription changes between these periods</div>';
        return;
    }
    
    const changesHTML = '<h4>Subscription Changes</h4>';
    container.innerHTML = changesHTML;
    
    // New subscriptions
    if (changes.newSubscriptions.length > 0) {
        const section = document.createElement('div');
        section.className = 'changes-section';
        section.innerHTML = `
            <div class="changes-section-title">
                <span>Added in Current Period</span>
                <span class="changes-badge new">${changes.newSubscriptions.length}</span>
            </div>
        `;
        
        changes.newSubscriptions.forEach(sub => {
            const monthlyAmount = sub.frequency === 'yearly' ? sub.effectiveAmount / 12 : 
                                 sub.frequency === 'weekly' ? sub.effectiveAmount * 4 : 
                                 sub.effectiveAmount;
            
            const item = document.createElement('div');
            item.className = 'change-item new';
            item.innerHTML = `
                <div class="change-item-left">
                    <div class="change-item-icon">+</div>
                    <div class="change-item-info">
                        <h5>${sub.name}</h5>
                        <p>${sub.category.charAt(0).toUpperCase() + sub.category.slice(1)}</p>
                    </div>
                </div>
                <div class="change-item-value">
                    <span class="change-item-amount">$${sub.effectiveAmount.toFixed(2)}</span>
                    <span class="change-item-detail">+$${monthlyAmount.toFixed(2)}/mo</span>
                </div>
            `;
            section.appendChild(item);
        });
        
        container.appendChild(section);
    }
    
    // Removed subscriptions
    if (changes.removedSubscriptions.length > 0) {
        const section = document.createElement('div');
        section.className = 'changes-section';
        section.innerHTML = `
            <div class="changes-section-title">
                <span>Removed Since Previous Period</span>
                <span class="changes-badge removed">${changes.removedSubscriptions.length}</span>
            </div>
        `;
        
        changes.removedSubscriptions.forEach(sub => {
            const monthlyAmount = sub.frequency === 'yearly' ? sub.effectiveAmount / 12 : 
                                 sub.frequency === 'weekly' ? sub.effectiveAmount * 4 : 
                                 sub.effectiveAmount;
            
            const item = document.createElement('div');
            item.className = 'change-item removed';
            item.innerHTML = `
                <div class="change-item-left">
                    <div class="change-item-icon">−</div>
                    <div class="change-item-info">
                        <h5>${sub.name}</h5>
                        <p>${sub.category.charAt(0).toUpperCase() + sub.category.slice(1)}</p>
                    </div>
                </div>
                <div class="change-item-value">
                    <span class="change-item-amount">$${sub.effectiveAmount.toFixed(2)}</span>
                    <span class="change-item-detail">-$${monthlyAmount.toFixed(2)}/mo</span>
                </div>
            `;
            section.appendChild(item);
        });
        
        container.appendChild(section);
    }
    
    // Price changes
    if (changes.priceChanges.length > 0) {
        const section = document.createElement('div');
        section.className = 'changes-section';
        section.innerHTML = `
            <div class="changes-section-title">
                <span>Price Changes</span>
                <span class="changes-badge price-change">${changes.priceChanges.length}</span>
            </div>
        `;
        
        changes.priceChanges.forEach(sub => {
            const oldMonthly = sub.frequency === 'yearly' ? sub.oldAmount / 12 : 
                              sub.frequency === 'weekly' ? sub.oldAmount * 4 : 
                              sub.oldAmount;
            const newMonthly = sub.frequency === 'yearly' ? sub.newAmount / 12 : 
                              sub.frequency === 'weekly' ? sub.newAmount * 4 : 
                              sub.newAmount;
            const diff = newMonthly - oldMonthly;
            const percentChange = ((diff / oldMonthly) * 100).toFixed(1);
            
            const item = document.createElement('div');
            item.className = 'change-item price-change';
            item.innerHTML = `
                <div class="change-item-left">
                    <div class="change-item-icon">$</div>
                    <div class="change-item-info">
                        <h5>${sub.name}</h5>
                        <p class="price-change-detail">
                            <span class="old-price">$${sub.oldAmount.toFixed(2)}</span>
                            <span class="price-arrow">→</span>
                            <span class="new-price">$${sub.newAmount.toFixed(2)}</span>
                        </p>
                    </div>
                </div>
                <div class="change-item-value">
                    <span class="change-item-amount">${diff > 0 ? '+' : ''}$${Math.abs(diff).toFixed(2)}/mo</span>
                    <span class="change-item-detail">${diff > 0 ? '+' : ''}${percentChange}%</span>
                </div>
            `;
            section.appendChild(item);
        });
        
        container.appendChild(section);
    }
}

// Render month-over-month comparison
function renderMonthComparison(currentCategoryData, currentTotal) {
    // Update comparison based on selected periods
    updateComparison();
}

// Update comparison based on selected periods
function updateComparison() {
    // Get selected periods
    const period1Month = parseInt(document.getElementById('period1-month').value);
    const period1Year = parseInt(document.getElementById('period1-year').value);
    const period2Month = parseInt(document.getElementById('period2-month').value);
    const period2Year = parseInt(document.getElementById('period2-year').value);
    
    // Update state
    selectedComparisonPeriod1 = { month: period1Month, year: period1Year };
    selectedComparisonPeriod2 = { month: period2Month, year: period2Year };
    
    // Get subscriptions for both periods
    const period1Subs = getSubscriptionsForPeriod(period1Month, period1Year);
    const period2Subs = getSubscriptionsForPeriod(period2Month, period2Year);
    
    // Calculate totals
    const period1Total = calculatePeriodTotal(period1Subs);
    const period2Total = calculatePeriodTotal(period2Subs);
    
    // Format period names
    const monthNames = ["January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"];
    const period1Name = `${monthNames[period1Month]} ${period1Year}`;
    const period2Name = `${monthNames[period2Month]} ${period2Year}`;
    
    // Update summary
    document.getElementById('comparison-current').textContent = `$${period1Total.toFixed(2)}`;
    document.getElementById('comparison-previous').textContent = `$${period2Total.toFixed(2)}`;
    document.getElementById('comparison-period1-name').textContent = period1Name;
    document.getElementById('comparison-period2-name').textContent = period2Name;
    
    const difference = period1Total - period2Total;
    const percentChange = period2Total > 0 ? (difference / period2Total) * 100 : 0;
    
    const changeAmountEl = document.querySelector('.change-amount');
    const changePercentEl = document.querySelector('.change-percent');
    
    const sign = difference >= 0 ? '+' : '';
    changeAmountEl.textContent = `${sign}$${Math.abs(difference).toFixed(2)}`;
    changePercentEl.textContent = `(${sign}${percentChange.toFixed(1)}%)`;
    
    changeAmountEl.className = 'change-amount';
    if (difference > 0) {
        changeAmountEl.classList.add('positive');
    } else if (difference < 0) {
        changeAmountEl.classList.add('negative');
    }
    
    // Compare subscriptions
    const changes = compareSubscriptions(period1Subs, period2Subs);
    renderSubscriptionChanges(changes);
    
    // Calculate category data for both periods
    const period1CategoryData = calculateCategoryData(period1Subs);
    const period2CategoryData = calculateCategoryData(period2Subs);
    
    // Render category comparisons
    renderCategoryComparisons(period1CategoryData, period2CategoryData);
}

// Calculate category data from subscriptions
function calculateCategoryData(subscriptions) {
    const categoryData = {
        entertainment: { total: 0, count: 0, color: '#1a1a1a', label: 'Entertainment' },
        home: { total: 0, count: 0, color: '#666', label: 'Home Services' },
        utilities: { total: 0, count: 0, color: '#999', label: 'Utilities' },
        other: { total: 0, count: 0, color: '#ccc', label: 'Other' }
    };
    
    subscriptions.forEach(sub => {
        let monthlyAmount = sub.effectiveAmount;
        if (sub.frequency === 'yearly') {
            monthlyAmount = sub.effectiveAmount / 12;
        } else if (sub.frequency === 'weekly') {
            monthlyAmount = sub.effectiveAmount * 4;
        }
        
        if (categoryData[sub.category]) {
            categoryData[sub.category].total += monthlyAmount;
            categoryData[sub.category].count++;
        }
    });
    
    return categoryData;
}

// Render category-by-category comparisons
function renderCategoryComparisons(period1Data, period2Data) {
    const container = document.getElementById('category-comparisons');
    container.innerHTML = '<h4 style="font-size: 16px; font-weight: 600; margin-bottom: 16px;">Category Breakdown</h4>';
    
    const categoryIcons = {
        entertainment: '■',
        home: '◆',
        utilities: '▲',
        other: '●'
    };
    
    // Calculate max value for bar scaling
    const maxValue = Math.max(
        ...Object.values(period1Data).map(d => d.total),
        ...Object.values(period2Data).map(d => d.total),
        1 // Prevent division by zero
    );
    
    Object.keys(period1Data).forEach(key => {
        const period1 = period1Data[key];
        const period2 = period2Data[key];
        
        // Skip if no data in either period
        if (period1.total === 0 && period2.total === 0) return;
        
        const difference = period1.total - period2.total;
        const percentChange = period2.total > 0 ? (difference / period2.total) * 100 : (period1.total > 0 ? 100 : 0);
        
        let changeClass = 'same';
        let changeIcon = '➡';
        let changeText = 'No change';
        
        if (Math.abs(percentChange) > 0.5) {
            if (difference > 0) {
                changeClass = 'increase';
                changeIcon = '↑';
                changeText = `+${percentChange.toFixed(1)}%`;
            } else {
                changeClass = 'decrease';
                changeIcon = '↓';
                changeText = `${percentChange.toFixed(1)}%`;
            }
        }
        
        const period1Width = maxValue > 0 ? (period1.total / maxValue) * 100 : 0;
        const period2Width = maxValue > 0 ? (period2.total / maxValue) * 100 : 0;
        
        const item = document.createElement('div');
        item.className = 'category-comparison-item';
        item.innerHTML = `
            <div class="category-comparison-left">
                <div class="category-comparison-icon">${categoryIcons[key]}</div>
                <div class="category-comparison-info">
                    <h4>${period1.label}</h4>
                    <p>Current: ${period1.count} • Previous: ${period2.count}</p>
                </div>
            </div>
            <div class="category-comparison-bars">
                <div class="comparison-bar">
                    <span class="comparison-bar-label">Current</span>
                    <div class="comparison-bar-track">
                        <div class="comparison-bar-fill current" style="width: ${period1Width}%"></div>
                    </div>
                    <span class="comparison-bar-value">$${period1.total.toFixed(2)}</span>
                </div>
                <div class="comparison-bar">
                    <span class="comparison-bar-label">Previous</span>
                    <div class="comparison-bar-track">
                        <div class="comparison-bar-fill previous" style="width: ${period2Width}%"></div>
                    </div>
                    <span class="comparison-bar-value">$${period2.total.toFixed(2)}</span>
                </div>
            </div>
            <div class="category-comparison-change ${changeClass}">
                <span class="change-arrow">${changeIcon}</span>
                <span>${changeText}</span>
            </div>
        `;
        
        container.appendChild(item);
    });
    
    if (container.children.length === 1) { // Only the header
        container.innerHTML += '<p style="color: #999; text-align: center; padding: 20px;">No data to compare</p>';
    }
}

// Generate insights
function generateInsights(categoryData, monthlyTotal) {
    const container = document.getElementById('insights-list');
    container.innerHTML = '';
    
    const insights = [];
    
    if (payments.length === 0) {
        insights.push({
            type: 'info',
            icon: '○',
            title: 'No subscriptions yet',
            message: 'Add subscriptions to see personalized insights and recommendations.'
        });
    } else {
        // High spending insight
        if (monthlyTotal > 300) {
            insights.push({
                type: 'warning',
                icon: '!',
                title: 'High Monthly Spending',
                message: `You're spending $${monthlyTotal.toFixed(2)} per month on subscriptions. Consider reviewing your services to find potential savings.`
            });
        }
        
        // Category dominance insight
        const dominantCategory = Object.entries(categoryData).reduce((max, [key, data]) => 
            data.total > max.total ? { key, ...data } : max, 
            { key: '', total: 0 }
        );
        
        if (dominantCategory.total > 0) {
            const percentage = (dominantCategory.total / monthlyTotal) * 100;
            if (percentage > 50) {
                insights.push({
                    type: 'info',
                    icon: '📊',
                    title: 'Category Focus',
                    message: `${dominantCategory.label} accounts for ${percentage.toFixed(0)}% of your spending ($${dominantCategory.total.toFixed(2)}/month).`
                });
            }
        }
        
        // Upcoming renewals insight
        const now = new Date();
        const upcomingCount = payments.filter(p => {
            const daysUntil = Math.ceil((p.date - now) / (1000 * 60 * 60 * 24));
            return daysUntil > 0 && daysUntil <= 7;
        }).length;
        
        if (upcomingCount > 0) {
            insights.push({
                type: 'warning',
                icon: '◆',
                title: 'Upcoming Renewals',
                message: `You have ${upcomingCount} subscription${upcomingCount !== 1 ? 's' : ''} renewing in the next 7 days. Check your calendar for details.`
            });
        }
        
        // Savings potential
        if (payments.length >= 3) {
            insights.push({
                type: 'success',
                icon: '$',
                title: 'Savings Opportunity',
                message: `With ${payments.length} subscriptions, you could save 10-20% by negotiating rates or finding bundle deals. That's potentially $${(monthlyTotal * 0.15).toFixed(2)}/month!`
            });
        }
        
        // Good management
        if (payments.length > 0 && monthlyTotal < 200) {
            insights.push({
                type: 'success',
                icon: '✓',
                title: 'Great Job!',
                message: 'You\'re managing your subscriptions well. Your monthly spending is under control.'
            });
        }
    }
    
    insights.forEach(insight => {
        const card = document.createElement('div');
        card.className = `insight-card ${insight.type}`;
        card.innerHTML = `
            <div class="insight-icon">${insight.icon}</div>
            <div class="insight-content">
                <h4>${insight.title}</h4>
                <p>${insight.message}</p>
            </div>
        `;
        container.appendChild(card);
    });
}

// Event listeners for comparison controls
document.getElementById('compare-btn').addEventListener('click', updateComparison);

// Initialize comparison selectors with current values
document.getElementById('period1-month').value = selectedComparisonPeriod1.month;
document.getElementById('period1-year').value = selectedComparisonPeriod1.year;
document.getElementById('period2-month').value = selectedComparisonPeriod2.month;
document.getElementById('period2-year').value = selectedComparisonPeriod2.year;

// Theme Toggle Functionality
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;

// Check for saved theme preference or default to dark mode
const currentTheme = localStorage.getItem('theme') || 'dark';
if (currentTheme === 'light') {
    body.classList.add('light-mode');
    themeToggle.checked = true;
}

// Theme toggle event listener
themeToggle.addEventListener('change', () => {
    if (themeToggle.checked) {
        body.classList.add('light-mode');
        localStorage.setItem('theme', 'light');
    } else {
        body.classList.remove('light-mode');
        localStorage.setItem('theme', 'dark');
    }
});

console.log('PulseGuard Demo App Loaded Successfully!');


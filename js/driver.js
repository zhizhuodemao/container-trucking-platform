// Driver App JavaScript
document.addEventListener('DOMContentLoaded', function() {
    initializeDriverApp();
});

// Initialize Driver App
function initializeDriverApp() {
    setupTabNavigation();
    updateEarningsDisplay();
    setupOrderActions();
    loadAvailableOrders();
}

// Setup Tab Navigation
function setupTabNavigation() {
    const tabs = document.querySelectorAll('#driverTabs .nav-link');

    tabs.forEach(tab => {
        tab.addEventListener('click', function() {
            // Update active state
            tabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
        });
    });
}

// Toggle Online Status
window.toggleOnlineStatus = function() {
    const button = event.target.closest('button');
    const isOnline = button.textContent.includes('Online');

    if (isOnline) {
        button.innerHTML = '<i class="bi bi-toggle-off"></i> Offline';
        button.classList.remove('btn-light');
        button.classList.add('btn-secondary');
        showDriverToast('Status Updated', 'You are now offline', 'warning');
    } else {
        button.innerHTML = '<i class="bi bi-toggle-on"></i> Online';
        button.classList.remove('btn-secondary');
        button.classList.add('btn-light');
        showDriverToast('Status Updated', 'You are now online', 'success');
    }
};

// Open Navigation
window.openNavigation = function() {
    showDriverToast('Navigation', 'Opening Google Maps...', 'info');
    setTimeout(() => {
        // Simulate opening navigation
        alert('Navigation would open in Google Maps app');
    }, 500);
};

// Update Order Status
window.updateOrderStatus = function() {
    const modal = new bootstrap.Modal(document.getElementById('statusModal'));
    modal.show();
};

// Accept Order
window.acceptOrder = function(orderId) {
    const modal = new bootstrap.Modal(document.getElementById('acceptOrderModal'));
    const detailsDiv = document.getElementById('acceptOrderDetails');

    detailsDiv.innerHTML = `
        <div class="mb-3">
            <h5>${orderId}</h5>
            <hr>
        </div>
        <div class="mb-3">
            <p><strong>Container:</strong> HLCU9876543</p>
            <p><strong>Pickup:</strong> Port of Long Beach</p>
            <p><strong>Delivery:</strong> Warehouse B, CA 90802</p>
            <p><strong>Distance:</strong> 18 miles</p>
            <p><strong>Estimated Time:</strong> 35 minutes</p>
            <p><strong>Payment:</strong> <span class="badge bg-success fs-6">$520</span></p>
        </div>
        <div class="alert alert-info">
            <small><i class="bi bi-info-circle"></i> By accepting this order, you agree to pick up and deliver the container within the specified time window.</small>
        </div>
    `;

    modal.show();
};

// Confirm Accept Order
window.confirmAcceptOrder = function() {
    const modal = bootstrap.Modal.getInstance(document.getElementById('acceptOrderModal'));
    modal.hide();

    showDriverToast('Success', 'Order accepted! Navigate to pickup location.', 'success');

    // Remove order from available list
    setTimeout(() => {
        loadAvailableOrders();
        updateEarningsDisplay();
    }, 500);
};

// Complete Delivery
window.completeDelivery = function() {
    if (confirm('Are you sure you want to mark this order as delivered?')) {
        showDriverToast('Success', 'Order marked as delivered! $580 added to your earnings.', 'success');

        // Update UI
        setTimeout(() => {
            updateEarningsDisplay();
        }, 500);
    }
};

// Load Available Orders
function loadAvailableOrders() {
    const ordersList = document.getElementById('availableOrdersList');
    if (!ordersList) return;

    const orders = [
        {
            id: 'ORD-2025-005',
            container: 'HLCU9876543',
            route: 'Port of Long Beach → Warehouse B',
            distance: '18 mi',
            time: '~35 min',
            payment: '$520'
        },
        {
            id: 'ORD-2025-006',
            container: 'CMAU5432109',
            route: 'Oakland Rail → Distribution Center',
            distance: '32 mi',
            time: '~55 min',
            payment: '$650'
        },
        {
            id: 'ORD-2025-007',
            container: 'TCLU1122334',
            route: 'Port of LA → Factory A',
            distance: '15 mi',
            time: '~25 min',
            payment: '$480'
        }
    ];

    ordersList.innerHTML = orders.map(order => `
        <div class="list-group-item">
            <div class="d-flex justify-content-between align-items-start mb-2">
                <div>
                    <h6 class="mb-0">${order.id}</h6>
                    <small class="text-muted">${order.container}</small>
                </div>
                <span class="badge bg-success">${order.payment}</span>
            </div>
            <div class="small mb-2">
                <div><i class="bi bi-geo-alt"></i> ${order.route}</div>
                <div class="text-muted">Distance: ${order.distance} | Time: ${order.time}</div>
            </div>
            <button class="btn btn-sm btn-success w-100" onclick="acceptOrder('${order.id}')">
                <i class="bi bi-hand-thumbs-up"></i> Accept Order
            </button>
        </div>
    `).join('');
}

// Update Earnings Display
function updateEarningsDisplay() {
    // Simulate earnings update
    const todayEarnings = document.querySelector('#home .card.bg-success h3');
    if (todayEarnings) {
        const currentAmount = parseInt(todayEarnings.textContent.replace('$', ''));
        // Animation effect would go here
    }
}

// Request Withdrawal
window.requestWithdrawal = function() {
    const amount = prompt('Enter withdrawal amount (Available: $3,850.50):');

    if (amount && !isNaN(amount) && parseFloat(amount) > 0) {
        if (parseFloat(amount) <= 3850.50) {
            showDriverToast('Success', `Withdrawal request for $${amount} submitted!`, 'success');
        } else {
            showDriverToast('Error', 'Insufficient balance', 'danger');
        }
    }
};

// Setup Order Actions
function setupOrderActions() {
    // Add listeners for status updates
    const statusButtons = document.querySelectorAll('#statusModal .btn');

    statusButtons.forEach(button => {
        button.addEventListener('click', function() {
            const status = this.textContent.trim();
            if (status !== 'Close') {
                showDriverToast('Status Updated', `Order status updated to: ${status}`, 'success');
                const modal = bootstrap.Modal.getInstance(document.getElementById('statusModal'));
                if (modal) modal.hide();
            }
        });
    });
}

// Driver Toast Notification
function showDriverToast(title, message, type = 'info') {
    const colors = {
        success: '#198754',
        danger: '#dc3545',
        warning: '#ffc107',
        info: '#0dcaf0'
    };

    const toast = document.createElement('div');
    toast.className = `alert alert-${type} alert-dismissible fade show position-fixed`;
    toast.style.cssText = `top: 80px; left: 50%; transform: translateX(-50%); z-index: 9999; min-width: 300px; max-width: 90%;`;
    toast.innerHTML = `
        <strong>${title}:</strong> ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;

    document.body.appendChild(toast);

    setTimeout(() => {
        toast.remove();
    }, 4000);
}

// Simulate real-time updates
setInterval(() => {
    // Update progress bar for current order
    const progressBar = document.querySelector('.progress-bar');
    if (progressBar) {
        const currentWidth = parseInt(progressBar.style.width) || 60;
        if (currentWidth < 100) {
            progressBar.style.width = (currentWidth + 1) + '%';
        }
    }
}, 10000); // Update every 10 seconds

// Handle pull-to-refresh (mobile simulation)
let touchStartY = 0;

document.addEventListener('touchstart', function(e) {
    touchStartY = e.touches[0].clientY;
});

document.addEventListener('touchmove', function(e) {
    const touchY = e.touches[0].clientY;
    const touchDiff = touchY - touchStartY;

    if (touchDiff > 100 && window.scrollY === 0) {
        // Pull to refresh triggered
        showDriverToast('Refreshing', 'Updating available orders...', 'info');
        setTimeout(() => {
            loadAvailableOrders();
        }, 1000);
    }
});

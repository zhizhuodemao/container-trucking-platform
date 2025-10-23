// Shipper Portal JavaScript
document.addEventListener('DOMContentLoaded', function() {
    initializeShipperPortal();
});

// Initialize Shipper Portal
function initializeShipperPortal() {
    setupNavigation();
    populateOrdersTable();
    setupNewOrderForm();
    setupBatchUpload();
    initializeCharts();
}

// Setup Navigation between sections
function setupNavigation() {
    const navLinks = document.querySelectorAll('.sidebar .nav-link');
    const sections = document.querySelectorAll('.content-section');

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();

            // Remove active class from all links and sections
            navLinks.forEach(l => l.classList.remove('active'));
            sections.forEach(s => s.classList.remove('active'));

            // Add active class to clicked link
            this.classList.add('active');

            // Show corresponding section
            const sectionId = this.getAttribute('data-section');
            const section = document.getElementById(sectionId);
            if (section) {
                section.classList.add('active');
            }
        });
    });
}

// Populate Orders Table with Sample Data
function populateOrdersTable() {
    const sampleOrders = [
        {
            id: 'ORD-2025-001',
            container: 'MSCU1234567',
            route: 'Port of LA → Warehouse A',
            date: 'Jan 15, 2025',
            status: 'In Transit',
            driver: 'John Smith',
            price: '$580'
        },
        {
            id: 'ORD-2025-002',
            container: 'HLCU9876543',
            route: 'Oakland Rail → Distribution Center',
            date: 'Jan 15, 2025',
            status: 'Assigned',
            driver: 'Mike Johnson',
            price: '$520'
        },
        {
            id: 'ORD-2025-003',
            container: 'CMAU5432109',
            route: 'Port of Long Beach → Factory B',
            date: 'Jan 14, 2025',
            status: 'Pending',
            driver: '-',
            price: '$650'
        },
        {
            id: 'ORD-2025-004',
            container: 'TCLU1122334',
            route: 'Port of LA → Warehouse C',
            date: 'Jan 14, 2025',
            status: 'Completed',
            driver: 'Sarah Williams',
            price: '$480'
        },
        {
            id: 'ORD-2025-005',
            container: 'OOLU9988776',
            route: 'Oakland Port → Factory A',
            date: 'Jan 13, 2025',
            status: 'Completed',
            driver: 'David Brown',
            price: '$595'
        }
    ];

    const tbody = document.getElementById('ordersTableBody');
    if (!tbody) return;

    tbody.innerHTML = sampleOrders.map(order => `
        <tr>
            <td><input type="checkbox" class="form-check-input"></td>
            <td>${order.id}</td>
            <td>${order.container}</td>
            <td><small>${order.route}</small></td>
            <td>${order.date}</td>
            <td><span class="badge bg-${getStatusColor(order.status)}">${order.status}</span></td>
            <td>${order.driver}</td>
            <td><strong>${order.price}</strong></td>
            <td>
                <button class="btn btn-sm btn-primary" onclick="showOrderDetails('${order.id}')">
                    <i class="bi bi-eye"></i>
                </button>
                <button class="btn btn-sm btn-outline-secondary" onclick="downloadInvoice('${order.id}')">
                    <i class="bi bi-download"></i>
                </button>
            </td>
        </tr>
    `).join('');
}

// Get badge color based on status
function getStatusColor(status) {
    const colors = {
        'Pending': 'info',
        'Assigned': 'warning',
        'In Transit': 'success',
        'Completed': 'secondary',
        'Cancelled': 'danger'
    };
    return colors[status] || 'secondary';
}

// Setup New Order Form
function setupNewOrderForm() {
    const form = document.getElementById('newOrderForm');
    if (!form) return;

    form.addEventListener('submit', function(e) {
        e.preventDefault();

        const formData = new FormData(form);
        const orderData = Object.fromEntries(formData);

        // Show success message
        showToast('Success', 'Order submitted successfully!', 'success');

        // Reset form
        form.reset();

        // Switch to orders view
        setTimeout(() => {
            document.querySelector('[data-section="orders"]').click();
        }, 1500);
    });
}

// Setup Batch Upload
function setupBatchUpload() {
    const uploadArea = document.getElementById('uploadArea');
    const fileInput = document.getElementById('fileUpload');

    if (!uploadArea || !fileInput) return;

    // Drag and drop handlers
    uploadArea.addEventListener('dragover', function(e) {
        e.preventDefault();
        this.classList.add('dragover');
    });

    uploadArea.addEventListener('dragleave', function() {
        this.classList.remove('dragover');
    });

    uploadArea.addEventListener('drop', function(e) {
        e.preventDefault();
        this.classList.remove('dragover');

        const files = e.dataTransfer.files;
        if (files.length > 0) {
            handleFileUpload(files[0]);
        }
    });

    fileInput.addEventListener('change', function() {
        if (this.files.length > 0) {
            handleFileUpload(this.files[0]);
        }
    });
}

// Handle File Upload
function handleFileUpload(file) {
    const validTypes = ['application/vnd.ms-excel', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', 'text/csv'];

    if (!validTypes.includes(file.type)) {
        showToast('Error', 'Please upload a valid Excel or CSV file', 'danger');
        return;
    }

    showToast('Success', `File "${file.name}" uploaded successfully!`, 'success');
}

// Show Batch Preview
function showBatchPreview() {
    const fileInput = document.getElementById('fileUpload');

    if (!fileInput.files.length) {
        showToast('Warning', 'Please select a file first', 'warning');
        return;
    }

    showToast('Info', 'Validating batch orders... Found 15 valid orders', 'info');
}

// Show Order Details Modal
function showOrderDetails(orderId) {
    const modal = new bootstrap.Modal(document.getElementById('orderDetailsModal'));
    const content = document.getElementById('orderDetailsContent');

    content.innerHTML = `
        <div class="mb-3">
            <h5>${orderId}</h5>
            <hr>
        </div>
        <div class="row mb-3">
            <div class="col-md-6">
                <p><strong>Container Number:</strong> MSCU1234567</p>
                <p><strong>Pickup Location:</strong> Port of Los Angeles</p>
                <p><strong>Delivery Address:</strong> Warehouse A, Los Angeles, CA 90001</p>
            </div>
            <div class="col-md-6">
                <p><strong>Status:</strong> <span class="badge bg-success">In Transit</span></p>
                <p><strong>Driver:</strong> John Smith</p>
                <p><strong>Price:</strong> $580</p>
            </div>
        </div>
        <div class="mb-3">
            <h6>Timeline</h6>
            <div class="timeline">
                <div class="timeline-item completed">
                    <div class="timeline-marker"></div>
                    <div class="timeline-content">
                        <h6>Order Placed</h6>
                        <p class="small text-muted">Jan 15, 2025 10:30 AM</p>
                    </div>
                </div>
                <div class="timeline-item completed">
                    <div class="timeline-marker"></div>
                    <div class="timeline-content">
                        <h6>Driver Assigned</h6>
                        <p class="small text-muted">Jan 15, 2025 11:00 AM</p>
                    </div>
                </div>
                <div class="timeline-item active">
                    <div class="timeline-marker"></div>
                    <div class="timeline-content">
                        <h6>In Transit</h6>
                        <p class="small text-muted">Jan 15, 2025 2:00 PM</p>
                    </div>
                </div>
            </div>
        </div>
    `;

    modal.show();
}

// Download Invoice
function downloadInvoice(orderId) {
    showToast('Info', `Downloading invoice for ${orderId}...`, 'info');
}

// Reset Form
function resetForm() {
    document.getElementById('newOrderForm').reset();
}

// Initialize Charts
function initializeCharts() {
    // Order Trends Chart
    const trendsCtx = document.getElementById('orderTrendsChart');
    if (trendsCtx) {
        new Chart(trendsCtx, {
            type: 'line',
            data: {
                labels: ['Jan 1', 'Jan 5', 'Jan 10', 'Jan 15', 'Jan 20', 'Jan 25'],
                datasets: [{
                    label: 'Orders',
                    data: [12, 19, 15, 25, 22, 30],
                    borderColor: '#0d6efd',
                    backgroundColor: 'rgba(13, 110, 253, 0.1)',
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: true
                    }
                }
            }
        });
    }

    // Cost Chart
    const costCtx = document.getElementById('costChart');
    if (costCtx) {
        new Chart(costCtx, {
            type: 'bar',
            data: {
                labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
                datasets: [{
                    label: 'Cost ($)',
                    data: [5600, 7200, 6800, 8400],
                    backgroundColor: '#198754'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false
            }
        });
    }
}

// Toast Notification Helper
function showToast(title, message, type = 'info') {
    const colors = {
        success: '#198754',
        danger: '#dc3545',
        warning: '#ffc107',
        info: '#0dcaf0'
    };

    const toast = document.createElement('div');
    toast.className = `alert alert-${type} alert-dismissible fade show position-fixed`;
    toast.style.cssText = `top: 20px; right: 20px; z-index: 9999; min-width: 300px;`;
    toast.innerHTML = `
        <strong>${title}:</strong> ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;

    document.body.appendChild(toast);

    setTimeout(() => {
        toast.remove();
    }, 5000);
}

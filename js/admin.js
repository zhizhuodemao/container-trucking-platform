// Admin Dashboard JavaScript
document.addEventListener('DOMContentLoaded', function() {
    initializeAdminDashboard();
});

// Initialize Admin Dashboard
function initializeAdminDashboard() {
    setupNavigation();
    populateAdminTables();
    initializeAdminCharts();
    setupSmartDispatch();
}

// Setup Navigation
function setupNavigation() {
    const navLinks = document.querySelectorAll('.admin-sidebar .nav-link');
    const sections = document.querySelectorAll('.content-section');

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();

            navLinks.forEach(l => l.classList.remove('active'));
            sections.forEach(s => s.classList.remove('active'));

            this.classList.add('active');

            const sectionId = this.getAttribute('data-section');
            const section = document.getElementById(sectionId);
            if (section) {
                section.classList.add('active');
            }
        });
    });
}

// Populate Admin Tables
function populateAdminTables() {
    populateOrdersTable();
    populateDriversTable();
    populateFleetTable();
    populateTransactionsTable();
    populateInventoryTable();
}

// Populate Orders Table
function populateOrdersTable() {
    const orders = [
        {
            id: 'ORD-2025-001',
            container: 'MSCU1234567',
            shipper: 'ABC Logistics',
            pickup: 'Port of LA',
            delivery: 'Warehouse A',
            driver: 'John Smith',
            status: 'In Transit',
            price: '$580'
        },
        {
            id: 'ORD-2025-002',
            container: 'HLCU9876543',
            shipper: 'XYZ Corp',
            pickup: 'Oakland Rail',
            delivery: 'Distribution Center',
            driver: 'Mike Johnson',
            status: 'Assigned',
            price: '$520'
        },
        {
            id: 'ORD-2025-003',
            container: 'CMAU5432109',
            shipper: 'Global Trade Inc',
            pickup: 'Port of Long Beach',
            delivery: 'Factory B',
            driver: '-',
            status: 'Pending',
            price: '$650'
        }
    ];

    const tbody = document.getElementById('adminOrdersTable');
    if (!tbody) return;

    tbody.innerHTML = orders.map(order => `
        <tr>
            <td><input type="checkbox" class="form-check-input"></td>
            <td><strong>${order.id}</strong></td>
            <td>${order.container}</td>
            <td>${order.shipper}</td>
            <td><small>${order.pickup}</small></td>
            <td><small>${order.delivery}</small></td>
            <td>${order.driver}</td>
            <td><span class="badge bg-${getStatusColor(order.status)}">${order.status}</span></td>
            <td><strong>${order.price}</strong></td>
            <td>
                <div class="btn-group btn-group-sm">
                    <button class="btn btn-outline-primary" onclick="viewOrderDetails('${order.id}')">
                        <i class="bi bi-eye"></i>
                    </button>
                    <button class="btn btn-outline-secondary" onclick="editOrder('${order.id}')">
                        <i class="bi bi-pencil"></i>
                    </button>
                </div>
            </td>
        </tr>
    `).join('');
}

// Populate Drivers Table
function populateDriversTable() {
    const drivers = [
        {
            id: 'DRV-001',
            name: 'John Smith',
            phone: '(555) 123-4567',
            status: 'Online',
            rating: '4.9',
            orders: '248',
            onTimeRate: '98%'
        },
        {
            id: 'DRV-002',
            name: 'Mike Johnson',
            phone: '(555) 234-5678',
            status: 'Online',
            rating: '4.8',
            orders: '195',
            onTimeRate: '95%'
        },
        {
            id: 'DRV-003',
            name: 'Sarah Williams',
            phone: '(555) 345-6789',
            status: 'Offline',
            rating: '5.0',
            orders: '312',
            onTimeRate: '99%'
        }
    ];

    const tbody = document.getElementById('driversTable');
    if (!tbody) return;

    tbody.innerHTML = drivers.map(driver => `
        <tr>
            <td>${driver.id}</td>
            <td><strong>${driver.name}</strong></td>
            <td>${driver.phone}</td>
            <td><span class="badge bg-${driver.status === 'Online' ? 'success' : 'secondary'}">${driver.status}</span></td>
            <td>⭐ ${driver.rating}</td>
            <td>${driver.orders}</td>
            <td>${driver.onTimeRate}</td>
            <td>
                <div class="btn-group btn-group-sm">
                    <button class="btn btn-outline-primary" onclick="viewDriverProfile('${driver.id}')">
                        <i class="bi bi-person"></i>
                    </button>
                    <button class="btn btn-outline-secondary" onclick="editDriver('${driver.id}')">
                        <i class="bi bi-pencil"></i>
                    </button>
                </div>
            </td>
        </tr>
    `).join('');
}

// Populate Fleet Table
function populateFleetTable() {
    const vehicles = [
        {
            id: 'VEH-001',
            plate: 'CA 7ABC123',
            driver: 'John Smith',
            type: '40ft Truck',
            status: 'Active',
            insurance: 'Dec 2025',
            maintenance: 'Jan 10, 2025'
        },
        {
            id: 'VEH-002',
            plate: 'CA 7DEF456',
            driver: 'Mike Johnson',
            type: '40ft Truck',
            status: 'Active',
            insurance: 'Nov 2025',
            maintenance: 'Jan 8, 2025'
        },
        {
            id: 'VEH-003',
            plate: 'CA 7GHI789',
            driver: 'Sarah Williams',
            type: '40ft HC Truck',
            status: 'Maintenance',
            insurance: 'Oct 2025',
            maintenance: 'Jan 15, 2025'
        }
    ];

    const tbody = document.getElementById('fleetTable');
    if (!tbody) return;

    tbody.innerHTML = vehicles.map(vehicle => `
        <tr>
            <td>${vehicle.id}</td>
            <td><strong>${vehicle.plate}</strong></td>
            <td>${vehicle.driver}</td>
            <td>${vehicle.type}</td>
            <td><span class="badge bg-${vehicle.status === 'Active' ? 'success' : 'warning'}">${vehicle.status}</span></td>
            <td>${vehicle.insurance}</td>
            <td>${vehicle.maintenance}</td>
            <td>
                <button class="btn btn-sm btn-outline-primary" onclick="viewVehicle('${vehicle.id}')">
                    <i class="bi bi-eye"></i>
                </button>
            </td>
        </tr>
    `).join('');
}

// Populate Transactions Table
function populateTransactionsTable() {
    const transactions = [
        {
            date: 'Jan 15, 2025',
            orderId: 'ORD-2025-001',
            shipper: 'ABC Logistics',
            driver: 'John Smith',
            amount: '$580',
            fee: '$87',
            net: '$493'
        },
        {
            date: 'Jan 15, 2025',
            orderId: 'ORD-2025-002',
            shipper: 'XYZ Corp',
            driver: 'Mike Johnson',
            amount: '$520',
            fee: '$78',
            net: '$442'
        }
    ];

    const tbody = document.getElementById('transactionsTable');
    if (!tbody) return;

    tbody.innerHTML = transactions.map(trans => `
        <tr>
            <td>${trans.date}</td>
            <td>${trans.orderId}</td>
            <td>${trans.shipper}</td>
            <td>${trans.driver}</td>
            <td><strong>${trans.amount}</strong></td>
            <td>${trans.fee}</td>
            <td class="text-success"><strong>${trans.net}</strong></td>
        </tr>
    `).join('');
}

// Populate Inventory Table
function populateInventoryTable() {
    const inventory = [
        {
            partNo: 'OIL-001',
            description: 'Oil Filter',
            category: 'Engine',
            stock: 5,
            unitPrice: '$12.50',
            totalValue: '$62.50'
        },
        {
            partNo: 'TIRE-40',
            description: '40ft Truck Tire',
            category: 'Tires',
            stock: 3,
            unitPrice: '$450',
            totalValue: '$1,350'
        },
        {
            partNo: 'BRAKE-001',
            description: 'Brake Pad Set',
            category: 'Brakes',
            stock: 25,
            unitPrice: '$85',
            totalValue: '$2,125'
        }
    ];

    const tbody = document.getElementById('inventoryTable');
    if (!tbody) return;

    tbody.innerHTML = inventory.map(item => `
        <tr class="${item.stock < 10 ? 'table-warning' : ''}">
            <td><strong>${item.partNo}</strong></td>
            <td>${item.description}</td>
            <td>${item.category}</td>
            <td>${item.stock}</td>
            <td>${item.unitPrice}</td>
            <td><strong>${item.totalValue}</strong></td>
            <td>
                <button class="btn btn-sm btn-outline-primary" onclick="editPart('${item.partNo}')">
                    <i class="bi bi-pencil"></i>
                </button>
            </td>
        </tr>
    `).join('');
}

// Initialize Admin Charts
function initializeAdminCharts() {
    // Trends Chart
    const trendsCtx = document.getElementById('trendsChart');
    if (trendsCtx) {
        new Chart(trendsCtx, {
            type: 'line',
            data: {
                labels: ['Jan 1', 'Jan 5', 'Jan 10', 'Jan 15', 'Jan 20', 'Jan 25'],
                datasets: [{
                    label: 'Orders',
                    data: [28, 35, 42, 38, 45, 48],
                    borderColor: '#0d6efd',
                    backgroundColor: 'rgba(13, 110, 253, 0.1)',
                    yAxisID: 'y'
                }, {
                    label: 'Revenue ($1000s)',
                    data: [14, 18, 21, 19, 23, 24],
                    borderColor: '#198754',
                    backgroundColor: 'rgba(25, 135, 84, 0.1)',
                    yAxisID: 'y1'
                }]
            },
            options: {
                responsive: true,
                interaction: {
                    mode: 'index',
                    intersect: false
                },
                scales: {
                    y: {
                        type: 'linear',
                        display: true,
                        position: 'left'
                    },
                    y1: {
                        type: 'linear',
                        display: true,
                        position: 'right',
                        grid: {
                            drawOnChartArea: false
                        }
                    }
                }
            }
        });
    }

    // Status Pie Chart
    const pieCtx = document.getElementById('statusPieChart');
    if (pieCtx) {
        new Chart(pieCtx, {
            type: 'doughnut',
            data: {
                labels: ['Completed', 'In Transit', 'Assigned', 'Pending'],
                datasets: [{
                    data: [231, 12, 8, 5],
                    backgroundColor: ['#6c757d', '#198754', '#ffc107', '#0dcaf0']
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        position: 'bottom'
                    }
                }
            }
        });
    }

    // Revenue Chart
    const revenueCtx = document.getElementById('revenueChart');
    if (revenueCtx) {
        new Chart(revenueCtx, {
            type: 'bar',
            data: {
                labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
                datasets: [{
                    label: 'Revenue ($)',
                    data: [65000, 75000, 82000, 89000],
                    backgroundColor: '#198754'
                }]
            },
            options: {
                responsive: true
            }
        });
    }

    // Top Drivers Chart
    const topDriversCtx = document.getElementById('topDriversChart');
    if (topDriversCtx) {
        new Chart(topDriversCtx, {
            type: 'bar',
            data: {
                labels: ['John Smith', 'Sarah Williams', 'Mike Johnson', 'David Brown', 'Lisa Garcia'],
                datasets: [{
                    label: 'Orders Completed',
                    data: [248, 312, 195, 178, 156],
                    backgroundColor: '#0d6efd'
                }]
            },
            options: {
                indexAxis: 'y',
                responsive: true
            }
        });
    }

    // Routes Chart
    const routesCtx = document.getElementById('routesChart');
    if (routesCtx) {
        new Chart(routesCtx, {
            type: 'pie',
            data: {
                labels: ['Port of LA', 'Port of Long Beach', 'Oakland Port', 'Oakland Rail'],
                datasets: [{
                    data: [45, 30, 15, 10],
                    backgroundColor: ['#0d6efd', '#198754', '#ffc107', '#0dcaf0']
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        position: 'bottom'
                    }
                }
            }
        });
    }
}

// Setup Smart Dispatch
function setupSmartDispatch() {
    // Smart dispatch algorithm settings
    const sliders = document.querySelectorAll('.form-range');

    sliders.forEach(slider => {
        slider.addEventListener('input', function() {
            const value = this.value;
            const label = this.nextElementSibling;
            if (label) {
                label.textContent = `${value}% - ${label.textContent.split('-')[1]}`;
            }
        });
    });
}

// Run Smart Dispatch
window.runSmartDispatch = function() {
    showAdminToast('Smart Dispatch', 'Running dispatch algorithm...', 'info');

    setTimeout(() => {
        showAdminToast('Success', '5 orders automatically assigned to best-matched drivers!', 'success');
        populateOrdersTable();
    }, 2000);
};

// Manual Assign
window.manualAssign = function(orderId) {
    const driverName = prompt('Enter driver name to assign:');

    if (driverName) {
        showAdminToast('Success', `Order ${orderId} assigned to ${driverName}`, 'success');
    }
};

// Approve Driver
window.approveDriver = function() {
    if (confirm('Approve this driver application?')) {
        showAdminToast('Success', 'Driver approved and account activated', 'success');
    }
};

// Reject Driver
window.rejectDriver = function() {
    const reason = prompt('Reason for rejection:');

    if (reason) {
        showAdminToast('Info', 'Driver application rejected', 'warning');
    }
};

// View Documents
window.viewDocuments = function() {
    alert('Opening driver documents viewer...');
};

// View Order Details
window.viewOrderDetails = function(orderId) {
    showAdminToast('Info', `Viewing details for ${orderId}`, 'info');
};

// Edit Order
window.editOrder = function(orderId) {
    showAdminToast('Info', `Editing ${orderId}`, 'info');
};

// View Driver Profile
window.viewDriverProfile = function(driverId) {
    showAdminToast('Info', `Viewing profile for ${driverId}`, 'info');
};

// Edit Driver
window.editDriver = function(driverId) {
    showAdminToast('Info', `Editing ${driverId}`, 'info');
};

// View Vehicle
window.viewVehicle = function(vehicleId) {
    showAdminToast('Info', `Viewing vehicle ${vehicleId}`, 'info');
};

// Edit Part
window.editPart = function(partNo) {
    showAdminToast('Info', `Editing part ${partNo}`, 'info');
};

// Helper Functions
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

// Admin Toast Notification
function showAdminToast(title, message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `alert alert-${type} alert-dismissible fade show position-fixed`;
    toast.style.cssText = `top: 80px; right: 20px; z-index: 9999; min-width: 300px;`;
    toast.innerHTML = `
        <strong>${title}:</strong> ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;

    document.body.appendChild(toast);

    setTimeout(() => {
        toast.remove();
    }, 4000);
}

// Auto-refresh data every 30 seconds
setInterval(() => {
    // Refresh dashboard data
    console.log('Auto-refreshing dashboard data...');
}, 30000);

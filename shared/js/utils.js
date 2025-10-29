// ==================== 工具函数库 ====================

// 认证相关
const auth = {
    // 登录
    login(username, password) {
        const user = mockData.users.find(u => u.username === username && u.password === password);
        if (user) {
            const userData = { ...user };
            delete userData.password; // 不保存密码
            localStorage.setItem('currentUser', JSON.stringify(userData));
            return { success: true, user: userData };
        }
        return { success: false, message: '用户名或密码错误' };
    },

    // 登出
    logout() {
        localStorage.removeItem('currentUser');
        window.location.href = '../index.html';
    },

    // 获取当前用户
    getCurrentUser() {
        const userStr = localStorage.getItem('currentUser');
        return userStr ? JSON.parse(userStr) : null;
    },

    // 检查权限
    checkPermission(requiredRole) {
        const user = this.getCurrentUser();
        if (!user) return false;

        if (Array.isArray(requiredRole)) {
            return requiredRole.includes(user.role);
        }
        return user.role === requiredRole;
    },

    // 要求登录
    requireAuth(allowedRoles = []) {
        const user = this.getCurrentUser();
        if (!user) {
            window.location.href = '../index.html';
            return null;
        }

        if (allowedRoles.length > 0 && !allowedRoles.includes(user.role)) {
            alert('您没有权限访问此页面');
            window.location.href = '../index.html';
            return null;
        }

        return user;
    }
};

// 数据过滤器 - 根据用户角色过滤数据
const dataFilter = {
    // 过滤订单
    filterOrders(orders, user) {
        if (!user) return [];

        switch (user.role) {
            case 'admin':
                return orders; // 管理员看到所有订单

            case 'dispatcher':
                // 调度员只看到自己城市的订单
                return orders.filter(order => order.cityId === user.cityId);

            case 'customer':
                // 客户只看到自己的订单
                return orders.filter(order => order.customerId === user.id);

            default:
                return [];
        }
    },

    // 过滤货柜
    filterContainers(containers, user) {
        if (!user) return [];

        switch (user.role) {
            case 'admin':
                return containers;

            case 'dispatcher':
                // 调度员只看到自己城市的货柜
                const dispatcherOrders = this.filterOrders(mockData.orders, user);
                const orderIds = dispatcherOrders.map(o => o.id);
                return containers.filter(c => orderIds.includes(c.orderId));

            case 'customer':
                // 客户只看到自己的货柜
                const customerOrders = this.filterOrders(mockData.orders, user);
                const customerOrderIds = customerOrders.map(o => o.id);
                return containers.filter(c => customerOrderIds.includes(c.orderId));

            case 'driver':
                // 司机看到分配给自己的货柜
                return containers.filter(c => c.driverId === user.id);

            default:
                return [];
        }
    },

    // 过滤司机任务
    filterTasks(tasks, user) {
        if (!user) return [];

        if (user.role === 'driver') {
            return tasks.filter(t => t.driverId === user.id);
        }

        // 管理员和调度员根据城市过滤
        if (user.role === 'dispatcher') {
            const drivers = mockData.users.filter(u => u.role === 'driver' && u.cityId === user.cityId);
            const driverIds = drivers.map(d => d.id);
            return tasks.filter(t => driverIds.includes(t.driverId));
        }

        return tasks;
    },

    // 过滤通知
    filterNotifications(notifications, user) {
        if (!user) return [];
        return notifications.filter(n => n.userId === user.id);
    },

    // 过滤码头
    filterPorts(ports, user) {
        if (!user) return [];

        switch (user.role) {
            case 'admin':
                return ports; // 管理员看到所有码头

            case 'dispatcher':
                // 调度员只看到自己城市的码头
                return ports.filter(port => port.cityId === user.cityId);

            default:
                return [];
        }
    },

    // 过滤仓库
    filterWarehouses(warehouses, user) {
        if (!user) return [];

        switch (user.role) {
            case 'admin':
                return warehouses; // 管理员看到所有仓库

            case 'dispatcher':
                // 调度员只看到自己城市的仓库
                return warehouses.filter(warehouse => warehouse.cityId === user.cityId);

            default:
                return [];
        }
    }
};

// 格式化工具
const formatter = {
    // 格式化日期
    formatDate(dateString, format = 'datetime') {
        if (!dateString) return '-';
        const date = new Date(dateString);

        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        const hours = String(date.getHours()).padStart(2, '0');
        const minutes = String(date.getMinutes()).padStart(2, '0');

        switch (format) {
            case 'date':
                return `${year}-${month}-${day}`;
            case 'time':
                return `${hours}:${minutes}`;
            case 'datetime':
                return `${year}-${month}-${day} ${hours}:${minutes}`;
            case 'relative':
                return this.getRelativeTime(date);
            default:
                return `${year}-${month}-${day} ${hours}:${minutes}`;
        }
    },

    // 相对时间
    getRelativeTime(date) {
        const now = new Date();
        const diff = now - date;
        const minutes = Math.floor(diff / 60000);
        const hours = Math.floor(diff / 3600000);
        const days = Math.floor(diff / 86400000);

        if (minutes < 1) return '刚刚';
        if (minutes < 60) return `${minutes}分钟前`;
        if (hours < 24) return `${hours}小时前`;
        if (days < 7) return `${days}天前`;
        return this.formatDate(date, 'date');
    },

    // 格式化金额
    formatCurrency(amount) {
        if (!amount && amount !== 0) return '-';
        return `$${amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    },

    // 格式化百分比
    formatPercentage(value) {
        if (!value && value !== 0) return '-';
        return `${value.toFixed(1)}%`;
    },

    // 格式化距离
    formatDistance(km) {
        if (!km && km !== 0) return '-';
        return `${km.toFixed(1)} km`;
    },

    // 格式化温度
    formatTemperature(celsius) {
        if (!celsius && celsius !== 0) return '-';
        return `${celsius}°C`;
    }
};

// DOM工具
const dom = {
    // 创建元素
    createElement(tag, className = '', innerHTML = '') {
        const el = document.createElement(tag);
        if (className) el.className = className;
        if (innerHTML) el.innerHTML = innerHTML;
        return el;
    },

    // 显示加载动画
    showLoading(containerId) {
        const container = document.getElementById(containerId);
        if (container) {
            container.innerHTML = `
                <div class="text-center py-5">
                    <div class="spinner-border text-primary" role="status">
                        <span class="visually-hidden">Loading...</span>
                    </div>
                    <p class="mt-3 text-muted">加载中...</p>
                </div>
            `;
        }
    },

    // 显示空状态
    showEmpty(containerId, message = '暂无数据') {
        const container = document.getElementById(containerId);
        if (container) {
            container.innerHTML = `
                <div class="text-center py-5">
                    <span class="material-icons" style="font-size: 64px; color: #ccc;">inbox</span>
                    <p class="mt-3 text-muted">${message}</p>
                </div>
            `;
        }
    },

    // 显示错误
    showError(containerId, message = '加载失败') {
        const container = document.getElementById(containerId);
        if (container) {
            container.innerHTML = `
                <div class="alert alert-danger text-center" role="alert">
                    <span class="material-icons">error</span>
                    <p class="mb-0 mt-2">${message}</p>
                </div>
            `;
        }
    }
};

// 通知工具
const notification = {
    // 显示Toast通知
    showToast(message, type = 'info') {
        const toastContainer = document.getElementById('toastContainer');
        if (!toastContainer) {
            const container = document.createElement('div');
            container.id = 'toastContainer';
            container.style.cssText = 'position: fixed; top: 20px; right: 20px; z-index: 9999;';
            document.body.appendChild(container);
        }

        const colorMap = {
            success: '#4CAF50',
            error: '#F44336',
            warning: '#FF9800',
            info: '#2196F3'
        };

        const iconMap = {
            success: 'check_circle',
            error: 'error',
            warning: 'warning',
            info: 'info'
        };

        const toast = document.createElement('div');
        toast.className = 'toast-notification';
        toast.style.cssText = `
            background: white;
            border-left: 4px solid ${colorMap[type]};
            border-radius: 4px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            padding: 16px 20px;
            margin-bottom: 10px;
            display: flex;
            align-items: center;
            min-width: 300px;
            animation: slideIn 0.3s ease;
        `;

        toast.innerHTML = `
            <span class="material-icons" style="color: ${colorMap[type]}; margin-right: 12px;">${iconMap[type]}</span>
            <span style="flex: 1;">${message}</span>
            <span class="material-icons" style="cursor: pointer; margin-left: 12px; color: #999;" onclick="this.parentElement.remove()">close</span>
        `;

        document.getElementById('toastContainer').appendChild(toast);

        // 3秒后自动移除
        setTimeout(() => {
            toast.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    },

    // 确认对话框
    confirm(message, callback) {
        if (confirm(message)) {
            callback();
        }
    }
};

// 图表工具
const charts = {
    // 创建简单的进度条图表
    createProgressBar(containerId, data) {
        const container = document.getElementById(containerId);
        if (!container) return;

        let html = '<div class="progress-bars">';
        data.forEach(item => {
            const percentage = (item.value / item.max * 100).toFixed(1);
            html += `
                <div class="mb-3">
                    <div class="d-flex justify-content-between mb-1">
                        <span class="small">${item.label}</span>
                        <span class="small text-muted">${item.value} / ${item.max}</span>
                    </div>
                    <div class="progress" style="height: 8px;">
                        <div class="progress-bar" role="progressbar"
                             style="width: ${percentage}%; background-color: ${item.color || '#2196F3'};"
                             aria-valuenow="${percentage}" aria-valuemin="0" aria-valuemax="100">
                        </div>
                    </div>
                </div>
            `;
        });
        html += '</div>';
        container.innerHTML = html;
    }
};

// 搜索和排序工具
const searchSort = {
    // 搜索数组
    search(array, searchTerm, fields) {
        if (!searchTerm) return array;

        const term = searchTerm.toLowerCase();
        return array.filter(item => {
            return fields.some(field => {
                const value = this.getNestedProperty(item, field);
                return value && value.toString().toLowerCase().includes(term);
            });
        });
    },

    // 获取嵌套属性
    getNestedProperty(obj, path) {
        return path.split('.').reduce((current, prop) => current?.[prop], obj);
    },

    // 排序数组
    sort(array, field, order = 'asc') {
        return [...array].sort((a, b) => {
            const aVal = this.getNestedProperty(a, field);
            const bVal = this.getNestedProperty(b, field);

            if (aVal === bVal) return 0;

            const comparison = aVal > bVal ? 1 : -1;
            return order === 'asc' ? comparison : -comparison;
        });
    }
};

// 状态样式工具
const statusStyles = {
    // 获取货柜状态标签HTML
    getContainerStatusBadge(status) {
        const statusInfo = mockData.containerStatuses[status];
        if (!statusInfo) return '';

        return `
            <span class="status-badge" style="background-color: ${statusInfo.color}15; color: ${statusInfo.color}; padding: 4px 12px; border-radius: 12px; font-size: 0.85rem; display: inline-flex; align-items: center; gap: 4px;">
                <span class="material-icons" style="font-size: 16px;">${statusInfo.icon}</span>
                ${statusInfo.label}
            </span>
        `;
    },

    // 获取订单状态标签HTML
    getOrderStatusBadge(status) {
        const statusInfo = mockData.orderStatuses[status];
        if (!statusInfo) return '';

        return `
            <span class="status-badge" style="background-color: ${statusInfo.color}15; color: ${statusInfo.color}; padding: 4px 12px; border-radius: 12px; font-size: 0.85rem; display: inline-flex; align-items: center; gap: 4px;">
                <span class="material-icons" style="font-size: 16px;">${statusInfo.icon}</span>
                ${statusInfo.label}
            </span>
        `;
    },

    // 获取优先级标签
    getPriorityBadge(priority) {
        const priorityMap = {
            high: { label: '高', color: '#F44336' },
            medium: { label: '中', color: '#FF9800' },
            low: { label: '低', color: '#4CAF50' }
        };

        const info = priorityMap[priority] || priorityMap.medium;
        return `
            <span class="priority-badge" style="background-color: ${info.color}15; color: ${info.color}; padding: 2px 8px; border-radius: 8px; font-size: 0.75rem;">
                ${info.label}
            </span>
        `;
    }
};

// 数据查询工具
const dataQuery = {
    // 根据ID获取城市
    getCityById(cityId) {
        return mockData.cities.find(c => c.id === cityId);
    },

    // 根据ID获取码头
    getPortById(portId) {
        return mockData.ports.find(p => p.id === portId);
    },

    // 根据ID获取仓库
    getWarehouseById(warehouseId) {
        return mockData.warehouses.find(w => w.id === warehouseId);
    },

    // 根据ID获取用户
    getUserById(userId) {
        return mockData.users.find(u => u.id === userId);
    },

    // 根据ID获取订单
    getOrderById(orderId) {
        return mockData.orders.find(o => o.id === orderId);
    },

    // 根据ID获取货柜
    getContainerById(containerId) {
        return mockData.containers.find(c => c.id === containerId);
    },

    // 获取订单的所有货柜
    getContainersByOrderId(orderId) {
        return mockData.containers.filter(c => c.orderId === orderId);
    }
};

// 添加动画样式
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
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
            transform: translateX(100%);
            opacity: 0;
        }
    }

    .status-badge, .priority-badge {
        font-weight: 500;
        white-space: nowrap;
    }

    .progress-bars .progress {
        background-color: #e9ecef;
        border-radius: 4px;
    }
`;
document.head.appendChild(style);

// 如果在浏览器环境中
if (typeof window !== 'undefined') {
    window.auth = auth;
    window.dataFilter = dataFilter;
    window.formatter = formatter;
    window.dom = dom;
    window.notification = notification;
    window.charts = charts;
    window.searchSort = searchSort;
    window.statusStyles = statusStyles;
    window.dataQuery = dataQuery;
}

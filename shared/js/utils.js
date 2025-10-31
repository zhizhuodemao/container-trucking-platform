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
    },

    // 获取货柜类型标签
    getContainerTypeBadge(containerType) {
        const typeInfo = mockData.containerTypes[containerType];
        if (!typeInfo) return containerType;

        const colorMap = {
            'standard_40': '#2196F3',
            'standard_20': '#00BCD4',
            'reefer_40': '#9C27B0',
            'reefer_20': '#673AB7',
            'high_cube_40': '#FF9800'
        };

        const color = colorMap[containerType] || '#607D8B';
        return `
            <span class="container-type-badge" style="background-color: ${color}15; color: ${color}; padding: 4px 10px; border-radius: 12px; font-size: 0.8rem; font-weight: 500;">
                ${typeInfo.label}
            </span>
        `;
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
    },

    // 获取货柜类型标签
    getContainerTypeBadge(containerType) {
        const typeInfo = mockData.containerTypes[containerType];
        if (!typeInfo) return containerType;

        const colorMap = {
            'standard_40': '#2196F3',
            'standard_20': '#00BCD4',
            'reefer_40': '#9C27B0',
            'reefer_20': '#673AB7',
            'high_cube_40': '#FF9800'
        };

        const color = colorMap[containerType] || '#607D8B';
        return `
            <span class="container-type-badge" style="background-color: ${color}15; color: ${color}; padding: 4px 10px; border-radius: 12px; font-size: 0.8rem; font-weight: 500;">
                ${typeInfo.label}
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

    // 获取订单绑定的货柜 (1对1关系)
    getContainerByOrderId(orderId) {
        const order = this.getOrderById(orderId);
        if (!order) return null;
        return mockData.containers.find(c => c.id === order.containerId);
    },

    // 获取订单的价格 (订单=货柜,直接返回订单的finalPrice)
    getOrderTotalPrice(orderId) {
        const order = this.getOrderById(orderId);
        return order ? (order.finalPrice || 0) : 0;
    },

    // 根据BL号获取所有货柜
    getContainersByBlNumber(blNumber) {
        return mockData.containers.filter(c => c.blNumber === blNumber);
    },

    // 根据BL号获取所有订单 (一个BL号可以有多个订单/货柜)
    getOrdersByBlNumber(blNumber) {
        return mockData.orders.filter(o => o.blNumber === blNumber);
    },

    // 根据车架号获取订单
    getOrderByChassisNumber(chassisNumber) {
        return mockData.orders.find(o => o.chassisNumber === chassisNumber);
    },

    // 根据车架号获取货柜
    getContainerByChassisNumber(chassisNumber) {
        return mockData.containers.find(c => c.chassisNumber === chassisNumber);
    },

    // 获取司机的订单(包含车架号信息)
    getDriverOrders(driverId) {
        return mockData.orders.filter(o => o.driverId === driverId);
    },

    // 获取待提交车架号的订单(已分配司机但没有车架号)
    getPendingChassisOrders(driverId) {
        return mockData.orders.filter(o => o.driverId === driverId && !o.chassisNumber);
    },

    // 根据email查找客户的所有货柜号
    getContainersByEmail(email) {
        // 1. 根据email找到用户
        const user = mockData.users.find(u => u.email && u.email.toLowerCase() === email.toLowerCase());
        if (!user) {
            return [];
        }

        // 2. 根据用户ID找到所有订单
        const userOrders = mockData.orders.filter(o => o.customerId === user.id);

        // 3. 返回所有订单的货柜信息
        return userOrders.map(order => {
            const container = this.getContainerById(order.containerId);
            return {
                containerId: order.containerId,
                orderNumber: order.orderNumber,
                blNumber: order.blNumber,
                containerType: order.containerType,
                status: order.status,
                containerStatus: container ? container.status : null,
                currentLocation: container ? container.currentLocation : null,
                chassisNumber: order.chassisNumber,
                createdAt: order.createdAt
            };
        });
    },

    // 根据柜号查找客户email
    getEmailByContainerId(containerId) {
        // 1. 根据柜号找到货柜
        const container = this.getContainerById(containerId);
        if (!container) {
            return null;
        }

        // 2. 根据货柜的orderId找到订单
        const order = this.getOrderById(container.orderId);
        if (!order) {
            return null;
        }

        // 3. 根据订单的customerId找到用户
        const customer = this.getUserById(order.customerId);
        if (!customer) {
            return null;
        }

        // 4. 返回用户的详细信息
        return {
            email: customer.email,
            customerName: customer.name,
            customerId: customer.id,
            phone: customer.phone,
            orderNumber: order.orderNumber,
            blNumber: order.blNumber,
            orderStatus: order.status
        };
    },

    // 计算实时统计数据 (订单=货柜,直接使用订单价格)
    calculateRealTimeStats(orders) {
        if (!orders || orders.length === 0) {
            return {
                totalRevenue: 0,
                avgOrderValue: 0,
                completedRevenue: 0,
                totalContainers: 0
            };
        }

        let totalRevenue = 0;
        let completedRevenue = 0;
        let completedCount = 0;

        orders.forEach(order => {
            const orderPrice = order.finalPrice || 0;
            totalRevenue += orderPrice;

            if (order.status === 'completed') {
                completedRevenue += orderPrice;
                completedCount++;
            }
        });

        return {
            totalRevenue,
            avgOrderValue: orders.length > 0 ? Math.round(totalRevenue / orders.length) : 0,
            completedRevenue,
            avgCompletedOrderValue: completedCount > 0 ? Math.round(completedRevenue / completedCount) : 0,
            totalContainers: orders.length // 订单数 = 货柜数
        };
    }
};

// 价格计算工具
const priceCalculator = {
    /**
     * 计算单个货柜的价格
     * @param {number} distance - 距离(km)
     * @param {string} containerType - 货柜类型 (standard_40, standard_20, reefer_40等)
     * @param {number} customerDiscount - 客户折扣率 (0-1之间, 如 0.10 表示10%折扣)
     * @param {number} manualDiscount - 人为折扣率 (0-1之间, 如 0.05 表示5%折扣)
     * @returns {{basePrice: number, priceAfterCustomerDiscount: number, finalPrice: number, discount: number, manualDiscount: number}}
     */
    calculateContainerPrice(distance, containerType, customerDiscount = 0, manualDiscount = 0) {
        // 基础价格公式: 每公里基础单价 × 距离 × 货柜类型系数
        const basePricePerKm = 50; // 每公里基础价格 $50
        const containerTypeInfo = mockData.containerTypes[containerType];

        if (!containerTypeInfo) {
            console.error(`Unknown container type: ${containerType}`);
            return {
                basePrice: 0,
                priceAfterCustomerDiscount: 0,
                finalPrice: 0,
                discount: customerDiscount,
                manualDiscount: manualDiscount
            };
        }

        const priceMultiplier = containerTypeInfo.priceMultiplier;
        const basePrice = Math.round(basePricePerKm * distance * priceMultiplier);

        // 第一步: 应用客户折扣
        const priceAfterCustomerDiscount = Math.round(basePrice * (1 - customerDiscount));

        // 第二步: 应用人为折扣
        const finalPrice = Math.round(priceAfterCustomerDiscount * (1 - manualDiscount));

        return {
            basePrice,
            priceAfterCustomerDiscount,
            finalPrice,
            discount: customerDiscount,
            manualDiscount: manualDiscount
        };
    },

    /**
     * 计算多个货柜的总价
     * @param {Array} containers - 货柜数组,每个包含 {distance, containerType, customerDiscount, manualDiscount}
     * @returns {{totalBasePrice: number, totalFinalPrice: number, containers: Array}}
     */
    calculateMultipleContainers(containers) {
        const results = containers.map(container => {
            const price = this.calculateContainerPrice(
                container.distance,
                container.containerType,
                container.customerDiscount || 0,
                container.manualDiscount || 0
            );
            return {
                ...container,
                ...price
            };
        });

        const totalBasePrice = results.reduce((sum, r) => sum + r.basePrice, 0);
        const totalFinalPrice = results.reduce((sum, r) => sum + r.finalPrice, 0);

        return {
            totalBasePrice,
            totalFinalPrice,
            containers: results
        };
    },

    /**
     * 根据客户评分计算折扣率
     * @param {Object} customer - 客户对象
     * @returns {number} 折扣率 (0-1)
     */
    calculateCustomerDiscount(customer) {
        if (!customer) return 0;

        // 如果客户已有折扣,直接返回
        if (customer.discount !== undefined) {
            return customer.discount;
        }

        // 基于客户评分计算折扣 (rating: 0-100)
        const rating = customer.rating || 0;
        if (rating >= 90) return 0.15; // 15% 折扣
        if (rating >= 80) return 0.10; // 10% 折扣
        if (rating >= 70) return 0.05; // 5% 折扣
        return 0; // 无折扣
    }
};

// 运力计算工具 (基于距离)
const capacityCalculator = {
    /**
     * 根据距离计算货柜消耗的运力点数
     * @param {number} distance - 距离(km)
     * @returns {number} 运力点数
     */
    calculateCapacityPoints(distance) {
        const rules = mockData.capacityConfig.distanceRules;

        if (distance <= rules.short.max) {
            return rules.short.capacityPoints;
        }
        if (distance <= rules.medium.max) {
            return rules.medium.capacityPoints;
        }
        if (distance <= rules.long.max) {
            return rules.long.capacityPoints;
        }
        return rules.veryLong.capacityPoints;
    },

    /**
     * 获取距离对应的分级信息
     * @param {number} distance - 距离(km)
     * @returns {Object} 分级信息 {category, max, capacityPoints, label}
     */
    getDistanceCategory(distance) {
        const rules = mockData.capacityConfig.distanceRules;

        if (distance <= rules.short.max) {
            return { category: 'short', ...rules.short };
        }
        if (distance <= rules.medium.max) {
            return { category: 'medium', ...rules.medium };
        }
        if (distance <= rules.long.max) {
            return { category: 'long', ...rules.long };
        }
        return { category: 'veryLong', ...rules.veryLong };
    },

    /**
     * 计算城市的运力使用情况
     * @param {string} cityId - 城市ID
     * @param {Array} orders - 订单数组 (如果不传,使用mockData.orders)
     * @returns {Object} 运力使用情况
     */
    calculateCityCapacityUsage(cityId, orders = null) {
        const cityConfig = mockData.capacityConfig.cities[cityId];
        if (!cityConfig) {
            return {
                error: 'City not found',
                cityId: cityId
            };
        }

        // 使用传入的订单或默认使用mockData.orders
        const allOrders = orders || mockData.orders;

        // 过滤该城市的订单 (排除已完成和已取消的订单)
        const cityOrders = allOrders.filter(order =>
            order.cityId === cityId &&
            order.status !== 'completed' &&
            order.status !== 'cancelled'
        );

        // 计算本周的运力使用 (当前周)
        const currentWeek = mockData.capacityConfig.currentWeek;
        const currentYear = mockData.capacityConfig.currentYear;

        let weeklyUsedPoints = 0;
        let weeklyOrderCount = 0;
        const weeklyOrders = [];

        cityOrders.forEach(order => {
            const orderDate = new Date(order.createdAt);
            const orderWeek = this.getWeekNumber(orderDate);
            const orderYear = orderDate.getFullYear();

            if (orderWeek === currentWeek && orderYear === currentYear) {
                const points = this.calculateCapacityPoints(order.distance);
                weeklyUsedPoints += points;
                weeklyOrderCount++;
                weeklyOrders.push({
                    orderId: order.id,
                    orderNumber: order.orderNumber,
                    distance: order.distance,
                    capacityPoints: points
                });
            }
        });

        // 计算今日的运力使用
        const today = new Date().toISOString().split('T')[0]; // YYYY-MM-DD
        let dailyUsedPoints = 0;
        let dailyOrderCount = 0;
        const dailyOrders = [];

        cityOrders.forEach(order => {
            const orderDate = order.createdAt.split('T')[0];
            if (orderDate === today) {
                const points = this.calculateCapacityPoints(order.distance);
                dailyUsedPoints += points;
                dailyOrderCount++;
                dailyOrders.push({
                    orderId: order.id,
                    orderNumber: order.orderNumber,
                    distance: order.distance,
                    capacityPoints: points
                });
            }
        });

        return {
            cityId: cityId,
            cityName: cityConfig.cityName,

            // 周运力统计
            weekly: {
                totalCapacity: cityConfig.weeklyCapacityPoints,
                usedCapacity: weeklyUsedPoints,
                remainingCapacity: cityConfig.weeklyCapacityPoints - weeklyUsedPoints,
                utilizationRate: (weeklyUsedPoints / cityConfig.weeklyCapacityPoints * 100).toFixed(1),
                orderCount: weeklyOrderCount,
                orders: weeklyOrders
            },

            // 日运力统计
            daily: {
                totalCapacity: cityConfig.dailyCapacityPoints,
                usedCapacity: dailyUsedPoints,
                remainingCapacity: cityConfig.dailyCapacityPoints - dailyUsedPoints,
                utilizationRate: (dailyUsedPoints / cityConfig.dailyCapacityPoints * 100).toFixed(1),
                orderCount: dailyOrderCount,
                orders: dailyOrders
            },

            // 总体统计
            overall: {
                totalActiveOrders: cityOrders.length,
                totalActivePoints: cityOrders.reduce((sum, order) =>
                    sum + this.calculateCapacityPoints(order.distance), 0
                )
            },

            autoRejectEnabled: cityConfig.autoRejectEnabled
        };
    },

    /**
     * 检查新订单是否可以被接受 (基于运力限制)
     * @param {string} cityId - 城市ID
     * @param {number} distance - 订单距离(km)
     * @param {string} timeFrame - 检查时间范围 ('daily' 或 'weekly')
     * @returns {Object} 是否可以接受及原因
     */
    canAcceptOrder(cityId, distance, timeFrame = 'both') {
        const capacityPoints = this.calculateCapacityPoints(distance);
        const usage = this.calculateCityCapacityUsage(cityId);

        if (usage.error) {
            return {
                canAccept: false,
                reason: 'Invalid city',
                details: usage
            };
        }

        const results = {
            capacityPoints: capacityPoints,
            distanceCategory: this.getDistanceCategory(distance)
        };

        // 检查日运力
        if (timeFrame === 'daily' || timeFrame === 'both') {
            const dailyCheck = (usage.daily.remainingCapacity >= capacityPoints);
            results.dailyCheck = {
                passed: dailyCheck,
                remainingCapacity: usage.daily.remainingCapacity,
                requiredCapacity: capacityPoints,
                utilizationAfter: ((usage.daily.usedCapacity + capacityPoints) / usage.daily.totalCapacity * 100).toFixed(1)
            };

            if (!dailyCheck && timeFrame === 'daily') {
                return {
                    canAccept: false,
                    reason: 'Daily capacity exceeded',
                    ...results
                };
            }
        }

        // 检查周运力
        if (timeFrame === 'weekly' || timeFrame === 'both') {
            const weeklyCheck = (usage.weekly.remainingCapacity >= capacityPoints);
            results.weeklyCheck = {
                passed: weeklyCheck,
                remainingCapacity: usage.weekly.remainingCapacity,
                requiredCapacity: capacityPoints,
                utilizationAfter: ((usage.weekly.usedCapacity + capacityPoints) / usage.weekly.totalCapacity * 100).toFixed(1)
            };

            if (!weeklyCheck && timeFrame === 'weekly') {
                return {
                    canAccept: false,
                    reason: 'Weekly capacity exceeded',
                    ...results
                };
            }
        }

        // 如果检查both,两个都要通过
        if (timeFrame === 'both') {
            if (!results.dailyCheck.passed) {
                return {
                    canAccept: false,
                    reason: 'Daily capacity exceeded',
                    ...results
                };
            }
            if (!results.weeklyCheck.passed) {
                return {
                    canAccept: false,
                    reason: 'Weekly capacity exceeded',
                    ...results
                };
            }
        }

        return {
            canAccept: true,
            reason: 'Sufficient capacity available',
            ...results
        };
    },

    /**
     * 获取周数 (ISO周数)
     * @param {Date} date - 日期对象
     * @returns {number} 周数
     */
    getWeekNumber(date) {
        const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
        const dayNum = d.getUTCDay() || 7;
        d.setUTCDate(d.getUTCDate() + 4 - dayNum);
        const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
        return Math.ceil((((d - yearStart) / 86400000) + 1) / 7);
    },

    /**
     * 获取所有城市的运力使用情况
     * @returns {Array} 所有城市的运力统计
     */
    getAllCitiesCapacityUsage() {
        const cities = Object.keys(mockData.capacityConfig.cities);
        return cities.map(cityId => this.calculateCityCapacityUsage(cityId));
    },

    /**
     * 生成运力使用报告
     * @param {string} cityId - 城市ID (可选,不传则生成所有城市报告)
     * @returns {Object} 报告数据
     */
    generateCapacityReport(cityId = null) {
        if (cityId) {
            return this.calculateCityCapacityUsage(cityId);
        }

        const allCities = this.getAllCitiesCapacityUsage();
        const totalWeeklyCapacity = allCities.reduce((sum, city) => sum + city.weekly.totalCapacity, 0);
        const totalWeeklyUsed = allCities.reduce((sum, city) => sum + city.weekly.usedCapacity, 0);
        const totalDailyCapacity = allCities.reduce((sum, city) => sum + city.daily.totalCapacity, 0);
        const totalDailyUsed = allCities.reduce((sum, city) => sum + city.daily.usedCapacity, 0);

        return {
            summary: {
                totalCities: allCities.length,
                weeklyCapacity: totalWeeklyCapacity,
                weeklyUsed: totalWeeklyUsed,
                weeklyUtilization: (totalWeeklyUsed / totalWeeklyCapacity * 100).toFixed(1),
                dailyCapacity: totalDailyCapacity,
                dailyUsed: totalDailyUsed,
                dailyUtilization: (totalDailyUsed / totalDailyCapacity * 100).toFixed(1)
            },
            cities: allCities
        };
    }
};

// 码头官网API模拟工具
const portAPI = {
    /**
     * 从码头官网查询货柜状态 (Mock模拟)
     * 后期将替换为真实的爬虫或API调用
     *
     * @param {string} containerId - 货柜号
     * @param {string} portId - 码头ID
     * @returns {Promise<Object>} 查询结果
     */
    async queryContainerStatus(containerId, portId) {
        // 模拟网络延迟 (500-1500ms)
        const delay = 500 + Math.random() * 1000;
        await new Promise(resolve => setTimeout(resolve, delay));

        // 检查码头是否支持查询
        if (!mockData.portAPIResponses[portId]) {
            return {
                success: false,
                error: 'PORT_NOT_SUPPORTED',
                message: `Port ${portId} does not support online container tracking`,
                containerId: containerId,
                portId: portId
            };
        }

        const portAPI = mockData.portAPIResponses[portId];

        // 检查货柜是否在该码头
        if (!portAPI.containers[containerId]) {
            return {
                success: false,
                error: 'CONTAINER_NOT_FOUND',
                message: `Container ${containerId} not found at ${portAPI.apiName}`,
                containerId: containerId,
                portId: portId,
                apiName: portAPI.apiName
            };
        }

        // 返回查询结果
        const containerData = portAPI.containers[containerId];
        return {
            success: true,
            containerId: containerId,
            portId: portId,
            apiName: portAPI.apiName,
            apiUrl: portAPI.apiUrl,
            data: containerData,
            queriedAt: new Date().toISOString()
        };
    },

    /**
     * 批量查询多个货柜
     * @param {Array<{containerId: string, portId: string}>} queries - 查询列表
     * @returns {Promise<Array>} 查询结果数组
     */
    async queryMultipleContainers(queries) {
        const results = await Promise.all(
            queries.map(q => this.queryContainerStatus(q.containerId, q.portId))
        );
        return results;
    },

    /**
     * 同步码头查询结果到本地货柜数据
     * 用于更新系统内的货柜状态
     *
     * @param {string} containerId - 货柜号
     * @param {Object} portQueryResult - 码头查询结果
     * @returns {Object} 同步结果
     */
    syncContainerData(containerId, portQueryResult) {
        if (!portQueryResult.success) {
            return {
                success: false,
                message: 'Port query failed, cannot sync',
                error: portQueryResult.error
            };
        }

        const container = dataQuery.getContainerById(containerId);
        if (!container) {
            return {
                success: false,
                message: 'Container not found in local database'
            };
        }

        const portData = portQueryResult.data;
        const updates = [];

        // 根据码头状态映射到系统状态
        const statusMapping = {
            'OUT_GATED': 'in_transit',
            'AVAILABLE': 'ready_pickup',
            'READY': 'ready_pickup',
            'RETURNED': 'returned',
            'CUSTOMS_HOLD': 'exception'
        };

        const newStatus = statusMapping[portData.status] || container.status;
        if (newStatus !== container.status) {
            container.status = newStatus;
            updates.push(`Status updated: ${container.status} → ${newStatus}`);
        }

        // 更新位置信息
        if (portData.location && portData.location !== container.currentLocation) {
            container.currentLocation = portData.location;
            updates.push(`Location updated: ${portData.location}`);
        }

        // 如果有Gate Out信息,添加到时间线
        if (portData.gateOutTime && portData.status === 'OUT_GATED') {
            const hasGateOut = container.timeline.some(t => t.status === 'picked_up');
            if (!hasGateOut) {
                container.timeline.push({
                    status: 'picked_up',
                    timestamp: portData.gateOutTime,
                    location: portData.location,
                    description: `Picked up - ${portData.gateOutBy || 'Unknown driver'}`,
                    operator: portData.gateOutBy,
                    source: 'PORT_API'
                });
                updates.push('Timeline updated with gate-out event');
            }
        }

        return {
            success: true,
            containerId: containerId,
            updates: updates,
            updatedContainer: container,
            portData: portData
        };
    },

    /**
     * 获取码头查询的详细信息显示
     * @param {Object} queryResult - 查询结果
     * @returns {string} HTML格式的详细信息
     */
    formatQueryResult(queryResult) {
        if (!queryResult.success) {
            return `
                <div class="alert alert-danger">
                    <i class="bi bi-exclamation-triangle"></i>
                    <strong>Query Failed:</strong> ${queryResult.message}
                </div>
            `;
        }

        const data = queryResult.data;
        const holds = data.holds && data.holds.length > 0
            ? `<span class="badge bg-danger">${data.holds.join(', ')}</span>`
            : '<span class="badge bg-success">None</span>';

        return `
            <div class="card">
                <div class="card-header bg-primary text-white">
                    <i class="bi bi-search"></i> Port Query Result
                    <small class="float-end">${queryResult.apiName}</small>
                </div>
                <div class="card-body">
                    <div class="row">
                        <div class="col-md-6">
                            <p><strong>Container ID:</strong> ${data.containerId}</p>
                            <p><strong>Status:</strong> <span class="badge bg-info">${data.status}</span></p>
                            <p><strong>Description:</strong> ${data.statusDescription}</p>
                            <p><strong>Location:</strong> ${data.location}</p>
                            <p><strong>Vessel:</strong> ${data.vessel}</p>
                            ${data.voyage ? `<p><strong>Voyage:</strong> ${data.voyage}</p>` : ''}
                        </div>
                        <div class="col-md-6">
                            ${data.lastFreeDay ? `<p><strong>Last Free Day:</strong> ${formatter.formatDate(data.lastFreeDay, 'date')}</p>` : ''}
                            <p><strong>Holds:</strong> ${holds}</p>
                            ${data.weight ? `<p><strong>Weight:</strong> ${data.weight}</p>` : ''}
                            ${data.temperature ? `<p><strong>Temperature:</strong> ${data.temperature}</p>` : ''}
                            ${data.gateOutTime ? `<p><strong>Gate Out:</strong> ${formatter.formatDate(data.gateOutTime)}</p>` : ''}
                            ${data.gateOutBy ? `<p><strong>Driver:</strong> ${data.gateOutBy}</p>` : ''}
                        </div>
                    </div>
                    ${data.customsStatus ? `
                        <div class="alert alert-warning mt-3">
                            <strong>Customs Status:</strong> ${data.customsStatus}<br>
                            ${data.examLocation ? `<strong>Exam Location:</strong> ${data.examLocation}` : ''}
                        </div>
                    ` : ''}
                    <p class="text-muted small mt-3 mb-0">
                        <i class="bi bi-clock"></i> Queried at: ${formatter.formatDate(data.queryTime)}
                    </p>
                </div>
            </div>
        `;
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
    window.priceCalculator = priceCalculator;
    window.capacityCalculator = capacityCalculator;  // 新增: 运力计算工具
    window.portAPI = portAPI;  // 新增: 码头API查询工具
}

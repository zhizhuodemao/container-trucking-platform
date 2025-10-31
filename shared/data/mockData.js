// ==================== 物流货柜管理系统 Mock Data ====================

// 城市数据
const cities = [
    {
        id: 'ny',
        name: 'New York',
        nameCN: '纽约',
        timezone: 'America/New_York',
        activeOrders: 45,
        totalOrders: 1250
    },
    {
        id: 'la',
        name: 'Los Angeles',
        nameCN: '洛杉矶',
        timezone: 'America/Los_Angeles',
        activeOrders: 38,
        totalOrders: 980
    }
];

// 码头数据
const ports = [
    // 纽约码头
    {
        id: 'port_ny_1',
        code: 'PNCT',
        name: 'Port Newark Container Terminal',
        nameEN: 'Port Newark Container Terminal',
        nameCN: '纽瓦克货柜码头',
        cityId: 'ny',
        needsReservation: true,
        freePickupWindow: 48, // 小时
        address: '100 Calcutta Street, Newark, NJ 07114',
        lat: 40.6892,
        lng: -74.1515,
        capacity: 100,
        currentLoad: 67
    },
    {
        id: 'port_ny_2',
        code: 'RHCT',
        name: 'Red Hook Container Terminal',
        nameEN: 'Red Hook Container Terminal',
        nameCN: '红钩货柜码头',
        cityId: 'ny',
        needsReservation: false,
        freePickupWindow: 36,
        address: 'Clinton St, Brooklyn, NY 11231',
        lat: 40.6736,
        lng: -74.0145,
        capacity: 80,
        currentLoad: 45
    },
    {
        id: 'port_ny_3',
        code: 'GCTB',
        name: 'GCT Bayonne',
        nameEN: 'GCT Bayonne',
        nameCN: 'GCT巴约讷码头',
        cityId: 'ny',
        needsReservation: true,
        freePickupWindow: 72,
        address: '1150 Port Jersey Boulevard, Jersey City, NJ 07305',
        lat: 40.6612,
        lng: -74.0928,
        capacity: 120,
        currentLoad: 89
    },
    {
        id: 'port_ny_4',
        code: 'APME',
        name: 'APM Terminals Elizabeth',
        nameEN: 'APM Terminals Elizabeth',
        nameCN: 'APM伊丽莎白码头',
        cityId: 'ny',
        needsReservation: false,
        freePickupWindow: 48,
        address: '1 Port Elizabeth, Elizabeth, NJ 07201',
        lat: 40.6647,
        lng: -74.1583,
        capacity: 150,
        currentLoad: 112
    },
    // 洛杉矶码头
    {
        id: 'port_la_1',
        code: 'APMT',
        name: 'APM Terminals',
        nameEN: 'APM Terminals',
        nameCN: 'APM码头',
        cityId: 'la',
        needsReservation: false,
        freePickupWindow: 48,
        address: '1200 Pier A Street, Wilmington, CA 90744',
        lat: 33.7461,
        lng: -118.2632,
        capacity: 200,
        currentLoad: 156
    },
    {
        id: 'port_la_2',
        code: 'EVER',
        name: 'Everport Terminal',
        nameEN: 'Everport Terminal',
        nameCN: 'Everport码头',
        cityId: 'la',
        needsReservation: true,
        freePickupWindow: 72,
        address: '1100 Navy Way, San Pedro, CA 90731',
        lat: 33.7353,
        lng: -118.2700,
        capacity: 180,
        currentLoad: 134
    },
    {
        id: 'port_la_3',
        code: 'LBCT',
        name: 'Long Beach Container Terminal',
        nameEN: 'Long Beach Container Terminal',
        nameCN: '长滩货柜码头',
        cityId: 'la',
        needsReservation: false,
        freePickupWindow: 48,
        address: '1500 Pier E Avenue, Long Beach, CA 90802',
        lat: 33.7545,
        lng: -118.2111,
        capacity: 160,
        currentLoad: 98
    }
];

// 仓库数据
const warehouses = [
    // 自营仓库
    {
        id: 'wh_own_1',
        name: 'NYC Distribution Center',
        nameCN: '纽约配送中心',
        type: 'owned',
        cityId: 'ny',
        portId: 'port_ny_1',
        address: '500 Industrial Drive, Edison, NJ 08817',
        capacity: 5000,
        currentLoad: 3200,
        availableSpaces: 1800,
        available: true,
        lat: 40.5187,
        lng: -74.3613
    },
    {
        id: 'wh_own_2',
        name: 'LA Warehouse',
        nameCN: '洛杉矶仓库',
        type: 'owned',
        cityId: 'la',
        portId: 'port_la_1',
        address: '2000 Logistics Way, Commerce, CA 90040',
        capacity: 6000,
        currentLoad: 4100,
        availableSpaces: 1900,
        available: true,
        lat: 34.0007,
        lng: -118.1598
    },
    // 第三方仓库
    {
        id: 'wh_amz_1',
        name: 'Amazon FBA - EWR4',
        nameCN: '亚马逊履约中心',
        type: 'third_party',
        cityId: 'ny',
        portId: 'port_ny_1',
        address: '50 New Canton Way, Robbinsville, NJ 08691',
        capacity: 8000,
        currentLoad: 5400,
        availableSpaces: 2600,
        available: true,
        lat: 40.2128,
        lng: -74.5913
    },
    {
        id: 'wh_walmart_1',
        name: 'Walmart DC - NY',
        nameCN: '沃尔玛配送中心',
        type: 'third_party',
        cityId: 'ny',
        portId: 'port_ny_3',
        address: '100 Walmart Drive, Bethlehem, PA 18017',
        capacity: 7000,
        currentLoad: 7000,
        availableSpaces: 0,
        available: false,
        lat: 40.6259,
        lng: -75.3705
    },
    {
        id: 'wh_target_1',
        name: 'Target DC - LA',
        nameCN: 'Target配送中心',
        type: 'third_party',
        cityId: 'la',
        portId: 'port_la_2',
        address: '5000 Target Parkway, Fontana, CA 92337',
        capacity: 9000,
        currentLoad: 6300,
        availableSpaces: 2700,
        available: true,
        lat: 34.0922,
        lng: -117.4350
    }
];

// 用户数据
const users = [
    // 管理员
    {
        id: 'user_admin_1',
        username: 'admin',
        password: 'admin123',
        role: 'admin',
        name: 'John Smith',
        nameCN: '约翰·史密斯',
        email: 'admin@logistics.com',
        phone: '+1-555-0100',
        avatar: 'https://i.pravatar.cc/150?img=33'
    },
    // 调度员
    {
        id: 'user_disp_ny_1',
        username: 'dispatcher_ny',
        password: 'disp123',
        role: 'dispatcher',
        name: 'Mike Johnson',
        nameCN: '迈克·约翰逊',
        email: 'mike.j@logistics.com',
        phone: '+1-555-0201',
        cityId: 'ny',
        assignedPorts: ['port_ny_1', 'port_ny_2', 'port_ny_3'],
        avatar: 'https://i.pravatar.cc/150?img=12'
    },
    {
        id: 'user_disp_ny_2',
        username: 'dispatcher_ny2',
        password: 'disp123',
        role: 'dispatcher',
        name: 'Sarah Williams',
        nameCN: '莎拉·威廉姆斯',
        email: 'sarah.w@logistics.com',
        phone: '+1-555-0202',
        cityId: 'ny',
        assignedPorts: ['port_ny_2', 'port_ny_4'],
        avatar: 'https://i.pravatar.cc/150?img=45'
    },
    {
        id: 'user_disp_la_1',
        username: 'dispatcher_la',
        password: 'disp123',
        role: 'dispatcher',
        name: 'David Chen',
        nameCN: '大卫·陈',
        email: 'david.c@logistics.com',
        phone: '+1-555-0301',
        cityId: 'la',
        assignedPorts: ['port_la_1', 'port_la_2'],
        avatar: 'https://i.pravatar.cc/150?img=15'
    },
    // 客户
    {
        id: 'customer_1',
        username: 'customer1',
        password: 'cust123',
        role: 'customer',
        name: 'ABC Trading Inc.',
        nameCN: 'ABC贸易公司',
        email: 'contact@abctrading.com',
        phone: '+1-555-1001',
        avatar: 'https://i.pravatar.cc/150?img=51',
        rating: 85,
        discount: 0.10,
        totalOrders: 156,
        completedOrders: 148,
        cancelledOrders: 2,
        avgOrderAmount: 3500,
        paymentHistory: 'excellent'
    },
    {
        id: 'customer_2',
        username: 'customer2',
        password: 'cust123',
        role: 'customer',
        name: 'Global Imports LLC',
        nameCN: '环球进口有限公司',
        email: 'info@globalimports.com',
        phone: '+1-555-1002',
        avatar: 'https://i.pravatar.cc/150?img=52',
        rating: 72,
        discount: 0.05,
        totalOrders: 89,
        completedOrders: 82,
        cancelledOrders: 4,
        avgOrderAmount: 2800,
        paymentHistory: 'good'
    },
    // 司机
    {
        id: 'driver_1',
        username: 'driver1',
        password: 'driv123',
        role: 'driver',
        name: 'Robert Brown',
        nameCN: '罗伯特·布朗',
        email: 'robert.b@logistics.com',
        phone: '+1-555-2001',
        cityId: 'ny',
        licenseNumber: 'CDL-NY-12345',
        truckNumber: 'TRK-001',
        avatar: 'https://i.pravatar.cc/150?img=8',
        rating: 4.8,
        completedTasks: 342
    },
    {
        id: 'driver_2',
        username: 'driver2',
        password: 'driv123',
        role: 'driver',
        name: 'James Wilson',
        nameCN: '詹姆斯·威尔逊',
        email: 'james.w@logistics.com',
        phone: '+1-555-2002',
        cityId: 'ny',
        licenseNumber: 'CDL-NY-23456',
        truckNumber: 'TRK-002',
        avatar: 'https://i.pravatar.cc/150?img=14',
        rating: 4.6,
        completedTasks: 289
    },
    {
        id: 'driver_3',
        username: 'driver3',
        password: 'driv123',
        role: 'driver',
        name: 'Carlos Martinez',
        nameCN: '卡洛斯·马丁内斯',
        email: 'carlos.m@logistics.com',
        phone: '+1-555-2101',
        cityId: 'la',
        licenseNumber: 'CDL-CA-34567',
        truckNumber: 'TRK-101',
        avatar: 'https://i.pravatar.cc/150?img=11',
        rating: 4.9,
        completedTasks: 412
    }
];

// 货柜类型定义 (包含价格系数)
const containerTypes = {
    'standard_40': {
        label: '40ft Standard',
        size: '40ft',
        priceMultiplier: 1.0,
        description: 'Standard 40ft Container'
    },
    'standard_20': {
        label: '20ft Standard',
        size: '20ft',
        priceMultiplier: 0.6,
        description: 'Standard 20ft Container'
    },
    'reefer_40': {
        label: '40ft Reefer',
        size: '40ft',
        priceMultiplier: 1.5,
        description: '40ft Refrigerated Container'
    },
    'reefer_20': {
        label: '20ft Reefer',
        size: '20ft',
        priceMultiplier: 1.0,
        description: '20ft Refrigerated Container'
    },
    'high_cube_40': {
        label: '40ft High Cube',
        size: '40ft',
        priceMultiplier: 1.2,
        description: '40ft High Cube Container'
    }
};

// 货柜状态定义
const containerStatuses = {
    at_sea: { label: 'At Sea', color: '#2196F3', icon: 'directions_boat' },
    arrived: { label: 'Arrived at Port', color: '#9C27B0', icon: 'anchor' },
    ready_pickup: { label: 'Ready for Pickup', color: '#4CAF50', icon: 'check_circle' },
    picked_up: { label: 'Picked Up', color: '#FF9800', icon: 'local_shipping' },
    in_transit: { label: 'In Transit', color: '#FF5722', icon: 'local_shipping' },
    at_warehouse: { label: 'At Warehouse', color: '#795548', icon: 'warehouse' },
    unloading: { label: 'Unloading', color: '#607D8B', icon: 'unarchive' },
    unloaded: { label: 'Unloaded', color: '#8BC34A', icon: 'done_all' },
    returning: { label: 'Returning', color: '#FFC107', icon: 'keyboard_return' },
    returned: { label: 'Returned', color: '#4CAF50', icon: 'done' },
    exception: { label: 'Exception', color: '#F44336', icon: 'error' }
};

// 订单状态定义
const orderStatuses = {
    quoted: { label: 'Quoted', color: '#9E9E9E', icon: 'request_quote' },
    pending: { label: 'Pending', color: '#FF9800', icon: 'pending' },
    confirmed: { label: 'Confirmed', color: '#2196F3', icon: 'check_circle' },
    in_progress: { label: 'In Progress', color: '#4CAF50', icon: 'trending_up' },
    completed: { label: 'Completed', color: '#8BC34A', icon: 'done_all' },
    rejected: { label: 'Rejected', color: '#F44336', icon: 'cancel' },
    cancelled: { label: 'Cancelled', color: '#9E9E9E', icon: 'block' }
};

// 生成货柜数据
const containers = [
    {
        id: 'MSCU1234567',
        blNumber: 'BL2025NY001', // 提单号 - 多个货柜可共享
        orderId: 'order_001',
        customerId: 'customer_1',
        customerName: 'ABC Trading Inc.',
        size: '40ft',
        type: 'standard_40',
        status: 'in_transit',
        currentLocation: 'En route to Amazon FBA - EWR4',
        portId: 'port_ny_1',
        destinationWarehouseId: 'wh_amz_1',
        driverId: 'driver_1',
        chassisNumber: 'CHNY1234567', // 车架号 - 司机提交后绑定
        // 价格信息 (货柜独立计费)
        distance: 45.5, // km
        basePrice: 2250, // 基础价格
        discount: 0.10, // 客户折扣
        finalPrice: 2025, // 最终价格 = basePrice * (1 - discount)
        timeline: [
            { status: 'at_sea', timestamp: '2025-10-22T08:00:00Z', location: 'Pacific Ocean', description: 'Container loaded on vessel MSC MAYA' },
            { status: 'arrived', timestamp: '2025-10-25T14:30:00Z', location: 'Port Newark Container Terminal', description: 'Vessel arrived at port' },
            { status: 'ready_pickup', timestamp: '2025-10-26T09:00:00Z', location: 'Port Newark Container Terminal', description: 'Container ready for pickup' },
            { status: 'picked_up', timestamp: '2025-10-27T08:30:00Z', location: 'Port Newark Container Terminal', description: 'Picked up by driver Robert Brown', operator: 'Robert Brown' },
            { status: 'in_transit', timestamp: '2025-10-27T09:00:00Z', location: 'En route', description: 'In transit to Amazon FBA warehouse' }
        ]
    },
    {
        id: 'MSCU2345678',
        blNumber: 'BL2025NY001', // 与上一个货柜共享BL号
        orderId: 'order_002', // 修正：每个订单绑定一个货柜
        customerId: 'customer_1',
        customerName: 'ABC Trading Inc.',
        size: '40ft',
        type: 'standard_40',
        status: 'unloading',
        currentLocation: 'Amazon FBA - EWR4',
        portId: 'port_ny_1',
        destinationWarehouseId: 'wh_amz_1',
        driverId: 'driver_2',
        chassisNumber: 'CHNY2345678', // 车架号 - 司机提交后绑定
        // 价格信息
        distance: 45.5,
        basePrice: 2250,
        discount: 0.10,
        finalPrice: 2025,
        timeline: [
            { status: 'at_sea', timestamp: '2025-10-22T08:00:00Z', location: 'Pacific Ocean', description: 'Container loaded on vessel MSC MAYA' },
            { status: 'arrived', timestamp: '2025-10-25T14:30:00Z', location: 'Port Newark Container Terminal', description: 'Vessel arrived at port' },
            { status: 'ready_pickup', timestamp: '2025-10-26T09:00:00Z', location: 'Port Newark Container Terminal', description: 'Container ready for pickup' },
            { status: 'picked_up', timestamp: '2025-10-27T10:15:00Z', location: 'Port Newark Container Terminal', description: 'Picked up by driver James Wilson', operator: 'James Wilson' },
            { status: 'in_transit', timestamp: '2025-10-27T10:30:00Z', location: 'En route', description: 'In transit to Amazon FBA warehouse' },
            { status: 'at_warehouse', timestamp: '2025-10-27T15:45:00Z', location: 'Amazon FBA - EWR4', description: 'Arrived at warehouse' },
            { status: 'unloading', timestamp: '2025-10-27T16:00:00Z', location: 'Amazon FBA - EWR4', description: 'Unloading in progress' }
        ]
    },
    {
        id: 'HLCU3456789',
        blNumber: 'BL2025NY002',
        orderId: 'order_003', // 修正：对应order_003
        customerId: 'customer_2',
        customerName: 'Global Imports LLC',
        size: '20ft',
        type: 'standard_20',
        status: 'exception',
        currentLocation: 'Port Newark Container Terminal',
        portId: 'port_ny_1',
        destinationWarehouseId: 'wh_walmart_1',
        driverId: null, // 还未分配司机
        chassisNumber: null, // 未分配司机，无车架号
        exceptionReason: 'customs_inspection',
        exceptionDetails: 'Selected for CBP customs inspection',
        // 价格信息
        distance: 67.3,
        basePrice: 1680, // 20ft基础价格较低
        discount: 0.05,
        finalPrice: 1596,
        timeline: [
            { status: 'at_sea', timestamp: '2025-10-23T10:00:00Z', location: 'Atlantic Ocean', description: 'Container loaded on vessel HAPAG LLOYD EXPRESS' },
            { status: 'arrived', timestamp: '2025-10-26T08:00:00Z', location: 'Port Newark Container Terminal', description: 'Vessel arrived at port' },
            { status: 'exception', timestamp: '2025-10-26T12:00:00Z', location: 'Port Newark Container Terminal', description: 'Selected for customs inspection by CBP', exceptionType: 'customs_inspection' }
        ]
    },
    {
        id: 'CMAU4567890',
        blNumber: 'BL2025NY003',
        orderId: 'order_004', // 修正：对应order_004
        customerId: 'customer_1',
        customerName: 'ABC Trading Inc.',
        size: '40ft',
        type: 'reefer_40',
        status: 'ready_pickup',
        currentLocation: 'Red Hook Container Terminal',
        portId: 'port_ny_2',
        destinationWarehouseId: 'wh_own_1',
        driverId: null, // 待分配司机
        chassisNumber: null, // 未分配司机，无车架号
        temperature: -18,
        // 价格信息 (冷藏柜价格更高)
        distance: 8.3,
        basePrice: 1866, // 短距离,但冷藏柜系数1.5倍
        discount: 0.10,
        finalPrice: 1679,
        timeline: [
            { status: 'at_sea', timestamp: '2025-10-24T06:00:00Z', location: 'Atlantic Ocean', description: 'Reefer container loaded on vessel CMA CGM BRAZIL' },
            { status: 'arrived', timestamp: '2025-10-27T16:00:00Z', location: 'Red Hook Container Terminal', description: 'Vessel arrived at port' },
            { status: 'ready_pickup', timestamp: '2025-10-28T08:00:00Z', location: 'Red Hook Container Terminal', description: 'Container ready for pickup - Temperature maintained at -18°C' }
        ]
    },
    {
        id: 'OOLU5678901',
        blNumber: 'BL2025NY004',
        orderId: 'order_005', // 修正：对应order_005
        customerId: 'customer_2',
        customerName: 'Global Imports LLC',
        size: '40ft',
        type: 'standard_40',
        status: 'returned',
        currentLocation: 'GCT Bayonne',
        portId: 'port_ny_3',
        destinationWarehouseId: 'wh_own_1',
        returnPortId: 'port_ny_3',
        driverId: 'driver_1',
        chassisNumber: 'CHNY5678901', // 车架号 - 司机提交后绑定
        // 价格信息
        distance: 12.5,
        basePrice: 1400,
        discount: 0.05,
        finalPrice: 1330,
        timeline: [
            { status: 'at_sea', timestamp: '2025-10-18T12:00:00Z', location: 'Pacific Ocean', description: 'Container loaded on vessel OOCL SINGAPORE' },
            { status: 'arrived', timestamp: '2025-10-22T10:00:00Z', location: 'GCT Bayonne', description: 'Vessel arrived at port' },
            { status: 'ready_pickup', timestamp: '2025-10-23T09:00:00Z', location: 'GCT Bayonne', description: 'Container ready for pickup' },
            { status: 'picked_up', timestamp: '2025-10-23T14:00:00Z', location: 'GCT Bayonne', description: 'Picked up by driver Robert Brown', operator: 'Robert Brown' },
            { status: 'in_transit', timestamp: '2025-10-23T14:30:00Z', location: 'En route', description: 'In transit to NYC Distribution Center' },
            { status: 'at_warehouse', timestamp: '2025-10-23T18:00:00Z', location: 'NYC Distribution Center', description: 'Arrived at warehouse' },
            { status: 'unloading', timestamp: '2025-10-24T08:00:00Z', location: 'NYC Distribution Center', description: 'Unloading started (Live Unload)' },
            { status: 'unloaded', timestamp: '2025-10-24T12:00:00Z', location: 'NYC Distribution Center', description: 'Unloading completed' },
            { status: 'returning', timestamp: '2025-10-24T13:00:00Z', location: 'En route to port', description: 'Empty container returning to port' },
            { status: 'returned', timestamp: '2025-10-24T16:30:00Z', location: 'GCT Bayonne', description: 'Empty container returned to port' }
        ]
    },
    // 洛杉矶货柜
    {
        id: 'APMU6789012',
        blNumber: 'BL2025LA001',
        orderId: 'order_006', // 修正：对应order_006
        customerId: 'customer_1',
        customerName: 'ABC Trading Inc.',
        size: '40ft',
        type: 'standard_40',
        status: 'at_warehouse',
        currentLocation: 'Target DC - LA',
        portId: 'port_la_1',
        destinationWarehouseId: 'wh_target_1',
        driverId: 'driver_3',
        chassisNumber: 'CHLA6789012', // 车架号 - 司机提交后绑定
        // 价格信息
        distance: 35.2,
        basePrice: 1900,
        discount: 0.10,
        finalPrice: 1710,
        timeline: [
            { status: 'at_sea', timestamp: '2025-10-20T14:00:00Z', location: 'Pacific Ocean', description: 'Container loaded on vessel APL SINGAPORE' },
            { status: 'arrived', timestamp: '2025-10-26T09:00:00Z', location: 'APM Terminals', description: 'Vessel arrived at port' },
            { status: 'ready_pickup', timestamp: '2025-10-26T16:00:00Z', location: 'APM Terminals', description: 'Container ready for pickup' },
            { status: 'picked_up', timestamp: '2025-10-27T07:30:00Z', location: 'APM Terminals', description: 'Picked up by driver Carlos Martinez', operator: 'Carlos Martinez' },
            { status: 'in_transit', timestamp: '2025-10-27T08:00:00Z', location: 'En route', description: 'In transit to Target DC' },
            { status: 'at_warehouse', timestamp: '2025-10-27T11:30:00Z', location: 'Target DC - LA', description: 'Arrived at warehouse - Drop and Hook' }
        ]
    }
];

// 订单数据 (每个订单 = 一个货柜)
const orders = [
    {
        id: 'order_001',
        orderNumber: 'ORD-2025-10-001',
        blNumber: 'BL2025NY001',
        containerId: 'MSCU1234567', // 订单绑定的货柜
        customerId: 'customer_1',
        customerName: 'ABC Trading Inc.',
        vesselName: 'MSC MAYA',
        eta: '2025-10-25T14:00:00Z',
        portId: 'port_ny_1',
        cityId: 'ny',
        status: 'in_progress',
        createdAt: '2025-10-20T10:30:00Z',
        confirmedAt: '2025-10-20T11:15:00Z',
        dispatcherId: 'user_disp_ny_1',
        driverId: 'driver_1',
        chassisNumber: 'CHNY1234567', // 司机提交的车架号
        destinationWarehouseId: 'wh_amz_1',
        deliveryAddress: '50 New Canton Way, Robbinsville, NJ 08691',
        // 价格信息 (从货柜获取)
        containerType: 'standard_40',
        distance: 45.5,
        basePrice: 2250,
        discount: 0.10,        // 客户折扣 10%
        manualDiscount: 0,     // 人为折扣 0% (管理员可修改)
        finalPrice: 2025,      // 最终价格 = 2250 * (1-0.10) * (1-0) = 2025
        notes: 'Priority delivery - Amazon FBA'
    },
    {
        id: 'order_002',
        orderNumber: 'ORD-2025-10-002',
        blNumber: 'BL2025NY001', // 与order_001共享BL号
        containerId: 'MSCU2345678',
        customerId: 'customer_1',
        customerName: 'ABC Trading Inc.',
        vesselName: 'MSC MAYA',
        eta: '2025-10-25T14:00:00Z',
        portId: 'port_ny_1',
        cityId: 'ny',
        status: 'in_progress',
        createdAt: '2025-10-20T10:30:00Z',
        confirmedAt: '2025-10-20T11:15:00Z',
        dispatcherId: 'user_disp_ny_1',
        driverId: 'driver_2',
        chassisNumber: 'CHNY2345678', // 司机提交的车架号
        destinationWarehouseId: 'wh_amz_1',
        deliveryAddress: '50 New Canton Way, Robbinsville, NJ 08691',
        containerType: 'standard_40',
        distance: 45.5,
        basePrice: 2250,
        discount: 0.10,        // 客户折扣 10%
        manualDiscount: 0.05,  // 人为折扣 5% (管理员特批)
        finalPrice: 1924,      // 最终价格 = 2250 * (1-0.10) * (1-0.05) = 1924
        notes: 'Priority delivery - Amazon FBA'
    },
    {
        id: 'order_003',
        orderNumber: 'ORD-2025-10-003',
        blNumber: 'BL2025NY002',
        containerId: 'HLCU3456789',
        customerId: 'customer_2',
        customerName: 'Global Imports LLC',
        vesselName: 'HAPAG LLOYD EXPRESS',
        eta: '2025-10-26T08:00:00Z',
        portId: 'port_ny_1',
        cityId: 'ny',
        status: 'in_progress',
        createdAt: '2025-10-21T09:00:00Z',
        confirmedAt: '2025-10-21T10:30:00Z',
        dispatcherId: 'user_disp_ny_1',
        driverId: null, // 还未分配司机
        chassisNumber: null, // 未分配司机，无车架号
        destinationWarehouseId: 'wh_walmart_1',
        deliveryAddress: '100 Walmart Drive, Bethlehem, PA 18017',
        containerType: 'standard_20',
        distance: 67.3,
        basePrice: 1680,
        discount: 0.05,
        manualDiscount: 0,
        finalPrice: 1596,
        notes: 'Customs inspection in progress',
        hasException: true
    },
    {
        id: 'order_004',
        orderNumber: 'ORD-2025-10-004',
        blNumber: 'BL2025NY003',
        containerId: 'CMAU4567890',
        customerId: 'customer_1',
        customerName: 'ABC Trading Inc.',
        vesselName: 'CMA CGM BRAZIL',
        eta: '2025-10-27T16:00:00Z',
        portId: 'port_ny_2',
        cityId: 'ny',
        status: 'confirmed',
        createdAt: '2025-10-22T14:20:00Z',
        confirmedAt: '2025-10-22T15:00:00Z',
        dispatcherId: 'user_disp_ny_2',
        driverId: null, // 待分配司机
        chassisNumber: null, // 司机未分配，无车架号
        destinationWarehouseId: 'wh_own_1',
        deliveryAddress: '500 Industrial Drive, Edison, NJ 08817',
        containerType: 'reefer_40',
        distance: 8.3,
        basePrice: 1866,
        discount: 0.10,
        manualDiscount: 0,
        finalPrice: 1679,
        notes: 'Reefer container - maintain temperature at -18°C'
    },
    {
        id: 'order_005',
        orderNumber: 'ORD-2025-10-005',
        blNumber: 'BL2025NY004',
        containerId: 'OOLU5678901',
        customerId: 'customer_2',
        customerName: 'Global Imports LLC',
        vesselName: 'OOCL SINGAPORE',
        eta: '2025-10-22T10:00:00Z',
        portId: 'port_ny_3',
        cityId: 'ny',
        status: 'completed',
        createdAt: '2025-10-15T11:00:00Z',
        confirmedAt: '2025-10-15T11:45:00Z',
        completedAt: '2025-10-24T16:30:00Z',
        dispatcherId: 'user_disp_ny_1',
        driverId: 'driver_1',
        chassisNumber: 'CHNY5678901', // 司机提交的车架号
        destinationWarehouseId: 'wh_own_1',
        deliveryAddress: '500 Industrial Drive, Edison, NJ 08817',
        containerType: 'standard_40',
        distance: 12.5,
        basePrice: 1400,
        discount: 0.05,
        manualDiscount: 0,
        finalPrice: 1330,
        notes: 'Completed - container returned'
    },
    {
        id: 'order_006',
        orderNumber: 'ORD-2025-10-006',
        blNumber: 'BL2025LA001',
        containerId: 'APMU6789012',
        customerId: 'customer_1',
        customerName: 'ABC Trading Inc.',
        vesselName: 'APL SINGAPORE',
        eta: '2025-10-26T09:00:00Z',
        portId: 'port_la_1',
        cityId: 'la',
        status: 'in_progress',
        createdAt: '2025-10-18T13:30:00Z',
        confirmedAt: '2025-10-18T14:15:00Z',
        dispatcherId: 'user_disp_la_1',
        driverId: 'driver_3',
        chassisNumber: 'CHLA6789012', // 司机提交的车架号
        destinationWarehouseId: 'wh_target_1',
        deliveryAddress: '5000 Target Parkway, Fontana, CA 92337',
        containerType: 'standard_40',
        distance: 35.2,
        basePrice: 1900,
        discount: 0.10,
        manualDiscount: 0,
        finalPrice: 1710,
        notes: 'Drop and Hook at Target DC'
    }
];

// 报价历史数据
const priceQuotes = [
    {
        id: 'quote_001',
        customerId: 'customer_1',
        customerName: 'ABC Trading Inc.',
        pickupAddress: '50 New Canton Way, Robbinsville, NJ 08691',
        portId: 'port_ny_1',
        distance: 45.5,
        basePrice: 2250,
        discount: 0.10,        // 客户折扣 10%
        manualDiscount: 0,     // 无人为折扣
        finalPrice: 2025,      // 2250 * (1-0.10) * (1-0) = 2025
        createdAt: '2025-10-20T09:00:00Z',
        locked: true,
        orderId: 'order_001'
    },
    {
        id: 'quote_002',
        customerId: 'customer_2',
        customerName: 'Global Imports LLC',
        pickupAddress: '100 Walmart Drive, Bethlehem, PA 18017',
        portId: 'port_ny_1',
        distance: 67.3,
        basePrice: 2800,
        discount: 0.05,        // 客户折扣 5%
        manualDiscount: 0.08,  // 人为折扣 8% (管理员特批,因为大客户)
        finalPrice: 2445,      // 2800 * (1-0.05) * (1-0.08) = 2445
        createdAt: '2025-10-21T08:30:00Z',
        locked: true,
        orderId: 'order_002'
    },
    {
        id: 'quote_003',
        customerId: 'customer_1',
        customerName: 'ABC Trading Inc.',
        pickupAddress: '200 Commerce Street, Newark, NJ 07102',
        portId: 'port_ny_2',
        distance: 12.8,
        basePrice: 1200,
        discount: 0.10,        // 客户折扣 10%
        manualDiscount: 0.15,  // 人为折扣 15% (管理员特批,促销活动)
        finalPrice: 918,       // 1200 * (1-0.10) * (1-0.15) = 918
        createdAt: '2025-10-25T10:15:00Z',
        locked: true
    }
];

// 司机任务数据
const driverTasks = [
    {
        id: 'task_001',
        driverId: 'driver_1',
        type: 'pickup',
        containerId: 'MSCU1234567',
        orderId: 'order_001',
        status: 'in_progress',
        fromLocation: 'Port Newark Container Terminal',
        toLocation: 'Amazon FBA - EWR4',
        scheduledTime: '2025-10-27T08:00:00Z',
        startedAt: '2025-10-27T08:30:00Z',
        estimatedArrival: '2025-10-27T16:00:00Z',
        distance: 45.5,
        priority: 'high'
    },
    {
        id: 'task_002',
        driverId: 'driver_2',
        type: 'delivery',
        containerId: 'MSCU2345678',
        orderId: 'order_001',
        status: 'in_progress',
        fromLocation: 'Port Newark Container Terminal',
        toLocation: 'Amazon FBA - EWR4',
        scheduledTime: '2025-10-27T10:00:00Z',
        startedAt: '2025-10-27T10:15:00Z',
        arrivedAt: '2025-10-27T15:45:00Z',
        distance: 45.5,
        priority: 'high',
        unloadType: 'live_unload'
    },
    {
        id: 'task_003',
        driverId: 'driver_1',
        type: 'pickup',
        containerId: 'CMAU4567890',
        orderId: 'order_003',
        status: 'pending',
        fromLocation: 'Red Hook Container Terminal',
        toLocation: 'NYC Distribution Center',
        scheduledTime: '2025-10-28T14:00:00Z',
        distance: 8.3,
        priority: 'medium',
        notes: 'Reefer container - check temperature'
    },
    {
        id: 'task_004',
        driverId: 'driver_3',
        type: 'return',
        containerId: 'APMU6789012',
        orderId: 'order_005',
        status: 'pending',
        fromLocation: 'Target DC - LA',
        toLocation: 'APM Terminals',
        scheduledTime: '2025-10-28T09:00:00Z',
        distance: 35.2,
        priority: 'low',
        notes: 'Empty container return'
    }
];

// 通知数据
const notifications = [
    {
        id: 'notif_001',
        userId: 'customer_1',
        type: 'container_exception',
        title: 'Customs Inspection Alert',
        message: 'Container HLCU3456789 has been selected for CBP customs inspection',
        timestamp: '2025-10-26T12:00:00Z',
        read: false,
        priority: 'high',
        containerId: 'HLCU3456789'
    },
    {
        id: 'notif_002',
        userId: 'customer_1',
        type: 'container_arrived',
        title: 'Container Arrived',
        message: 'Container MSCU1234567 has arrived at the warehouse',
        timestamp: '2025-10-27T15:45:00Z',
        read: true,
        priority: 'medium',
        containerId: 'MSCU1234567'
    },
    {
        id: 'notif_003',
        userId: 'user_disp_ny_1',
        type: 'capacity_warning',
        title: 'Capacity Warning',
        message: 'Port Newark Container Terminal is at 89% capacity',
        timestamp: '2025-10-27T08:00:00Z',
        read: false,
        priority: 'high'
    },
    {
        id: 'notif_004',
        userId: 'driver_1',
        type: 'task_assigned',
        title: 'New Task Assigned',
        message: 'Pickup task for container CMAU4567890 scheduled for tomorrow',
        timestamp: '2025-10-27T16:30:00Z',
        read: false,
        priority: 'medium',
        taskId: 'task_003'
    }
];

// 运力配置 - 基于城市和距离的运力系统
const capacityConfig = {
    // 全局配置
    currentWeek: 43,
    currentYear: 2025,

    // 距离分级 - 决定每个订单消耗多少运力点
    distanceRules: {
        short: { max: 30, capacityPoints: 1, label: 'Short Distance (0-30km)' },      // 短距离: 1运力点
        medium: { max: 60, capacityPoints: 1.5, label: 'Medium Distance (30-60km)' }, // 中距离: 1.5运力点
        long: { max: 100, capacityPoints: 2, label: 'Long Distance (60-100km)' },     // 长距离: 2运力点
        veryLong: { max: Infinity, capacityPoints: 3, label: 'Very Long (>100km)' }   // 超长距离: 3运力点
    },

    // 城市运力配置
    cities: {
        'ny': {
            cityId: 'ny',
            cityName: 'New York',
            weeklyCapacityPoints: 120,      // 每周总运力点数
            dailyCapacityPoints: 25,        // 每日总运力点数
            currentWeekUsed: 0,             // 本周已使用运力点 (动态计算)
            currentDayUsed: 0,              // 今日已使用运力点 (动态计算)
            autoRejectEnabled: true         // 启用自动拒绝
        },
        'la': {
            cityId: 'la',
            cityName: 'Los Angeles',
            weeklyCapacityPoints: 100,
            dailyCapacityPoints: 20,
            currentWeekUsed: 0,
            currentDayUsed: 0,
            autoRejectEnabled: true
        }
    }
};

// 邮件识别记录
const emailRecords = [
    {
        id: 'email_001',
        type: 'order_booking',
        from: 'john.smith@acmecorp.com',
        subject: 'Urgent: Container Pickup Request - New York Port',
        body: 'Hello,\n\nWe need to arrange pickup for 2 containers from New York Port.\n\nDetails:\n- Vessel: COSCO GLORY\n- BL Number: BL2025NY006\n- Container IDs: CSNU1234567 (40ft Standard), CSNU2345678 (40ft Standard)\n- Port: New York - APM Terminal\n- Pickup Date: 2025-01-15\n- Delivery Address: 123 Warehouse Ave, Newark, NJ\n\nPlease confirm availability.\n\nBest regards,\nJohn Smith',
        receivedAt: '2025-01-10T09:30:00Z',
        status: 'pending',
        read: false,
        aiConfidence: 0.95,
        aiExtracted: {
            vesselName: 'COSCO GLORY',
            blNumber: 'BL2025NY006',
            containers: [
                { containerId: 'CSNU1234567', containerType: 'standard_40' },
                { containerId: 'CSNU2345678', containerType: 'standard_40' }
            ],
            portName: 'New York - APM Terminal',
            pickupDate: '2025-01-15',
            deliveryAddress: '123 Warehouse Ave, Newark, NJ',
            containerCount: 2
        },
        confidence: 0.95,
        reviewedBy: null,
        approved: false
    },
    {
        id: 'email_002',
        type: 'order_booking',
        from: 'logistics@globalshipping.com',
        subject: 'Container Delivery - Los Angeles',
        body: 'Dear Team,\n\nPlease arrange delivery for refrigerated container.\n\nVessel: MAERSK SEALAND\nBL: BL2025LA002\nContainer: MAEU9876543 (40ft Reefer)\nETA: January 12, 2025\nPort: Los Angeles\nWarehouse: Downtown LA Warehouse\n\nThank you.',
        receivedAt: '2025-01-10T14:20:00Z',
        status: 'pending',
        read: false,
        aiConfidence: 0.88,
        aiExtracted: {
            vesselName: 'MAERSK SEALAND',
            blNumber: 'BL2025LA002',
            containers: [
                { containerId: 'MAEU9876543', containerType: 'reefer_40' }
            ],
            portName: 'Los Angeles',
            eta: '2025-01-12',
            warehouse: 'Downtown LA Warehouse',
            containerCount: 1
        },
        confidence: 0.88,
        reviewedBy: null,
        approved: false
    },
    {
        id: 'email_003',
        type: 'order_booking',
        from: 'operations@techcorp.com',
        subject: 'Container Transport Request',
        body: 'Hi,\n\nNeed transport for 3 containers arriving next week.\n\nPlease call me to discuss details.\n\nRegards,\nSarah',
        receivedAt: '2025-01-09T11:45:00Z',
        status: 'rejected',
        read: true,
        aiConfidence: 0.32,
        aiExtracted: {
            containerCount: 3
        },
        confidence: 0.32,
        rejectionReason: 'Insufficient information - Missing vessel name, port, and container IDs',
        reviewedBy: 'user_disp_ny_1',
        reviewedAt: '2025-01-09T14:00:00Z',
        approved: false
    },
    {
        id: 'email_004',
        type: 'order_booking',
        from: 'shipping@manufacturing.com',
        subject: 'Order Confirmation - 5 Containers from NY',
        body: 'Order Details:\nVessel: CMA CGM BUTTERFLY\nBL Number: BL2025NY007\nContainers: \n- CMAU1111111 (40ft Standard)\n- CMAU2222222 (40ft Standard)\n- CMAU3333333 (20ft Standard)\n- CMAU4444444 (40ft High Cube)\n- CMAU5555555 (40ft Standard)\nPort: New York - Maher Terminal\nETA: 2025-01-14\nDelivery: 456 Industrial Blvd, Jersey City, NJ\n\nPlease proceed with arrangement.',
        receivedAt: '2025-01-08T16:00:00Z',
        status: 'approved',
        read: true,
        aiConfidence: 0.98,
        aiExtracted: {
            vesselName: 'CMA CGM BUTTERFLY',
            blNumber: 'BL2025NY007',
            containers: [
                { containerId: 'CMAU1111111', containerType: 'standard_40' },
                { containerId: 'CMAU2222222', containerType: 'standard_40' },
                { containerId: 'CMAU3333333', containerType: 'standard_20' },
                { containerId: 'CMAU4444444', containerType: 'high_cube_40' },
                { containerId: 'CMAU5555555', containerType: 'standard_40' }
            ],
            portName: 'New York - Maher Terminal',
            eta: '2025-01-14',
            deliveryAddress: '456 Industrial Blvd, Jersey City, NJ',
            containerCount: 5
        },
        confidence: 0.98,
        reviewedBy: 'user_admin_1',
        reviewedAt: '2025-01-08T16:30:00Z',
        approved: true,
        orderId: 'order_001'
    },
    {
        id: 'email_005',
        type: 'unload_complete',
        from: 'warehouse@amazon.com',
        subject: 'Unloading Complete - MSCU2345678',
        body: 'Unloading has been completed for container MSCU2345678.\n\nCompleted at: 2025-10-27 16:00\nAll items accounted for.\n\nThank you.',
        receivedAt: '2025-10-27T16:00:00Z',
        status: 'approved',
        read: true,
        aiConfidence: 0.92,
        aiExtracted: {
            containerIds: ['MSCU2345678'],
            completedTime: '2025-10-27T16:00:00Z'
        },
        confidence: 0.92,
        reviewedBy: 'user_disp_ny_1',
        reviewedAt: '2025-10-27T16:15:00Z',
        approved: true
    }
];

// 统计数据
const statistics = {
    global: {
        totalOrders: 2230,
        activeOrders: 83,
        completedOrders: 2089,
        totalRevenue: 7850000,
        avgOrderValue: 3520,
        customerSatisfaction: 4.6
    },
    ny: {
        totalOrders: 1250,
        activeOrders: 45,
        completedOrders: 1178,
        totalRevenue: 4400000,
        portUtilization: {
            'port_ny_1': 67,
            'port_ny_2': 56,
            'port_ny_3': 74,
            'port_ny_4': 75
        }
    },
    la: {
        totalOrders: 980,
        activeOrders: 38,
        completedOrders: 911,
        totalRevenue: 3450000,
        portUtilization: {
            'port_la_1': 78,
            'port_la_2': 74,
            'port_la_3': 61
        }
    }
};

// 码头官网查询 Mock API 响应数据
// 模拟从各个码头官网查询货柜状态的返回结果
const portAPIResponses = {
    // Port Newark Container Terminal (PNCT) API 响应
    'port_ny_1': {
        apiName: 'PNCT Container Tracking API',
        apiUrl: 'https://www.pnct.net/container-tracking',
        containers: {
            'MSCU1234567': {
                containerId: 'MSCU1234567',
                status: 'OUT_GATED',
                statusDescription: 'Container has been picked up and gated out',
                location: 'Out for Delivery',
                lastFreeDay: '2025-10-28',
                gateOutTime: '2025-10-27T08:30:00Z',
                gateOutBy: 'Robert Brown - TRK-001',
                vessel: 'MSC MAYA',
                voyage: 'MSC0251E',
                holds: [],
                availableForPickup: false,
                lineHold: false,
                customsHold: false,
                freight: 'PREPAID',
                weight: '22,450 lbs',
                queryTime: '2025-10-31T10:30:00Z'
            },
            'MSCU2345678': {
                containerId: 'MSCU2345678',
                status: 'OUT_GATED',
                statusDescription: 'Container has been picked up and gated out',
                location: 'Out for Delivery',
                lastFreeDay: '2025-10-28',
                gateOutTime: '2025-10-27T10:15:00Z',
                gateOutBy: 'James Wilson - TRK-002',
                vessel: 'MSC MAYA',
                voyage: 'MSC0251E',
                holds: [],
                availableForPickup: false,
                lineHold: false,
                customsHold: false,
                freight: 'PREPAID',
                weight: '21,800 lbs',
                queryTime: '2025-10-31T10:30:00Z'
            },
            'HLCU3456789': {
                containerId: 'HLCU3456789',
                status: 'AVAILABLE',
                statusDescription: 'Available for pickup - CUSTOMS HOLD',
                location: 'Yard Block C-14',
                lastFreeDay: '2025-10-28',
                availableForPickup: true,
                vessel: 'HAPAG LLOYD EXPRESS',
                voyage: 'HL0482W',
                holds: ['CUSTOMS'],
                lineHold: false,
                customsHold: true,
                freight: 'PREPAID',
                weight: '18,200 lbs',
                customsStatus: 'EXAM REQUIRED',
                examLocation: 'CES - Customs Examination Station',
                queryTime: '2025-10-31T10:30:00Z'
            }
        }
    },

    // Red Hook Container Terminal (RHCT) API 响应
    'port_ny_2': {
        apiName: 'RHCT Container Inquiry System',
        apiUrl: 'https://www.redhookterminal.com/tracking',
        containers: {
            'CMAU4567890': {
                containerId: 'CMAU4567890',
                status: 'READY',
                statusDescription: 'Ready for pickup',
                location: 'Reefer Yard R-08',
                lastFreeDay: '2025-10-30',
                availableForPickup: true,
                vessel: 'CMA CGM BRAZIL',
                voyage: 'CMA0234S',
                holds: [],
                lineHold: false,
                customsHold: false,
                freight: 'PREPAID',
                containerType: 'REEFER 40FT',
                temperature: '-18°C',
                powerStatus: 'PLUGGED',
                weight: '24,100 lbs',
                queryTime: '2025-10-31T10:30:00Z'
            }
        }
    },

    // GCT Bayonne API 响应
    'port_ny_3': {
        apiName: 'GCT Bayonne Container Status',
        apiUrl: 'https://www.gctbayonne.com/container-status',
        containers: {
            'OOLU5678901': {
                containerId: 'OOLU5678901',
                status: 'RETURNED',
                statusDescription: 'Empty container returned to terminal',
                location: 'Empty Return Yard E-22',
                returnTime: '2025-10-24T16:30:00Z',
                vessel: 'OOCL SINGAPORE',
                voyage: 'OOC0156E',
                holds: [],
                lineHold: false,
                customsHold: false,
                containerCondition: 'GOOD',
                damageReported: false,
                queryTime: '2025-10-31T10:30:00Z'
            }
        }
    },

    // APM Terminals (Los Angeles) API 响应
    'port_la_1': {
        apiName: 'APM Terminals Container Tracking',
        apiUrl: 'https://www.apmterminals.com/losangeles/tracking',
        containers: {
            'APMU6789012': {
                containerId: 'APMU6789012',
                status: 'OUT_GATED',
                statusDescription: 'Gated out for delivery',
                location: 'Out for Delivery',
                lastFreeDay: '2025-10-29',
                gateOutTime: '2025-10-27T07:30:00Z',
                gateOutBy: 'Carlos Martinez - TRK-101',
                vessel: 'APL SINGAPORE',
                voyage: 'APL0923W',
                holds: [],
                availableForPickup: false,
                lineHold: false,
                customsHold: false,
                freight: 'PREPAID',
                weight: '23,600 lbs',
                queryTime: '2025-10-31T10:30:00Z'
            }
        }
    }
};

// 导出所有数据
const mockData = {
    cities,
    ports,
    warehouses,
    users,
    containers,
    containerTypes,
    containerStatuses,
    orders,
    orderStatuses,
    priceQuotes,
    driverTasks,
    notifications,
    capacityConfig,
    emailRecords,
    statistics,
    portAPIResponses  // 新增: 码头官网查询mock数据
};

// 如果在浏览器环境中
if (typeof window !== 'undefined') {
    window.mockData = mockData;
}

// 如果在Node.js环境中
if (typeof module !== 'undefined' && module.exports) {
    module.exports = mockData;
}

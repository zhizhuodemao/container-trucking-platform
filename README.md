# 物流货柜管理系统 - 前端演示系统

## 📋 项目简介

这是一个完整的物流货柜管理系统前端演示,使用原生 HTML/CSS/JavaScript + Bootstrap + Material Design 构建。系统包含管理员后台、客户端门户和司机移动端三个独立的子系统,使用丰富的 Mock 数据模拟真实业务场景。

## 🚀 快速开始

### 1. 直接打开
无需任何构建工具,直接用浏览器打开 `index.html` 即可开始使用。

```bash
# 使用简单的HTTP服务器(推荐)
python -m http.server 8000
# 或
npx http-server -p 8000

# 然后在浏览器访问
open http://localhost:8000
```

### 2. 系统入口

- **主入口**: `index.html` - 选择进入不同的子系统
- **管理后台**: `admin/index.html` - 管理员和调度员登录
- **客户门户**: `customer/index.html` - 客户登录
- **司机移动端**: `driver/index.html` - 司机登录

## 👥 演示账号

### 管理后台账号

| 角色 | 用户名 | 密码 | 权限说明 |
|------|--------|------|----------|
| 管理员 | admin | admin123 | 全局权限,查看所有城市数据 |
| 调度员(纽约) | dispatcher_ny | disp123 | 仅查看纽约城市数据 |
| 调度员(洛杉矶) | dispatcher_la | disp123 | 仅查看洛杉矶城市数据 |

### 客户门户账号

| 用户名 | 密码 | 说明 |
|--------|------|------|
| customer1 | cust123 | ABC Trading Inc. - VIP客户 |
| customer2 | cust123 | Global Imports LLC - 普通客户 |

### 司机移动端账号

| 用户名 | 密码 | 说明 |
|--------|------|------|
| driver1 | driv123 | 纽约司机 - Robert Brown |
| driver2 | driv123 | 纽约司机 - James Wilson |
| driver3 | driv123 | 洛杉矶司机 - Carlos Martinez |

## 📁 项目结构

```
logistics-demo/
├── index.html                  # 主入口页面
├── README.md                   # 项目文档
│
├── shared/                     # 公共资源
│   ├── css/
│   │   └── common.css         # 公共样式
│   ├── js/
│   │   └── utils.js           # 工具函数库
│   └── data/
│       └── mockData.js        # Mock数据
│
├── admin/                      # 管理/调度员后台
│   ├── index.html             # 登录页面
│   ├── pages/
│   │   ├── dashboard.html     # 仪表盘
│   │   ├── orders.html        # 订单管理
│   │   ├── containers.html    # 货柜追踪
│   │   ├── ports.html         # 码头监控
│   │   ├── drivers.html       # 司机调度
│   │   ├── email-center.html  # 邮件中心
│   │   ├── pricing.html       # 报价管理
│   │   ├── capacity.html      # 运力配置
│   │   ├── users.html         # 用户管理
│   │   └── reports.html       # 报表统计
│   └── css/
│       └── admin.css
│
├── customer/                   # 客户门户
│   ├── index.html             # 登录页面
│   ├── pages/
│   │   ├── dashboard.html     # 客户仪表盘
│   │   ├── quote.html         # 在线询价
│   │   ├── orders.html        # 我的订单
│   │   ├── tracking.html      # 货柜追踪
│   │   ├── history.html       # 交易历史
│   │   └── profile.html       # 个人信息
│   └── css/
│       └── customer.css
│
└── driver/                     # 司机移动端
    ├── index.html             # 登录页面
    ├── pages/
    │   ├── tasks.html         # 任务列表
    │   ├── task-detail.html   # 任务详情
    │   ├── navigation.html    # 导航页面
    │   └── profile.html       # 个人信息
    └── css/
        └── driver.css
```

## 🎯 核心功能

### 管理员/调度员后台

#### 1. Dashboard (仪表盘)
- ✅ 实时统计数据展示
- ✅ 订单趋势图表
- ✅ 城市/码头分布
- ✅ 异常预警列表
- ✅ 快速操作入口

#### 2. 订单管理
- 订单列表查看(支持筛选、搜索、排序)
- 订单详情查看
- 订单状态更新
- 新建订单
- 分配调度员

#### 3. 货柜追踪
- 货柜实时状态查看
- 完整时间线展示
- 位置信息追踪
- 异常处理

#### 4. 码头监控
- 码头列表和容量监控
- 实时负载情况
- 预约要求管理

#### 5. 司机调度
- 司机列表管理
- 任务分配
- 实时位置追踪
- 绩效统计

#### 6. 邮件中心
- AI识别邮件列表
- 人工审核确认
- 自动创建订单
- 邮件分类

#### 7. 报价管理
- 报价历史查询
- 价格锁定规则
- 客户评分系统
- 折扣配置

#### 8. 运力配置
- 运力参数设置
- 周/日/码头限制
- 自动拒单规则

#### 9. 用户管理
- 用户列表
- 权限配置
- 角色管理

#### 10. 报表统计
- 订单统计报表
- 收入分析
- 客户分析
- 码头利用率

### 客户门户

#### 1. 在线询价
- 输入收货地址
- 选择提货码头
- 实时获取报价
- 价格锁定机制

#### 2. 订单追踪
- 实时查看订单状态
- 货柜位置追踪
- 完整时间线
- 异常通知

#### 3. 交易历史
- 历史订单查询
- 发票下载
- 支付记录

#### 4. 个人信息
- 客户评分查看
- 折扣等级
- 联系信息管理

### 司机移动端

#### 1. 任务列表
- 待执行任务
- 进行中任务
- 已完成任务
- 任务筛选

#### 2. 任务详情
- 任务信息查看
- 导航到目的地
- 状态更新
- 拍照记录

#### 3. 实时导航
- 路线规划
- 实时位置
- 预计到达时间

## 🎨 技术特点

### 1. 纯前端实现
- 无需后端服务器
- 无需构建工具
- 开箱即用

### 2. 丰富的Mock数据
- 2个城市(纽约、洛杉矶)
- 7个码头
- 5个仓库
- 10+个用户(管理员、调度员、客户、司机)
- 5个订单
- 6个货柜(包含完整时间线)
- 完整的状态流转

### 3. 权限隔离
- 管理员:查看所有数据
- 调度员:仅查看本城市数据
- 客户:仅查看自己的订单
- 司机:仅查看分配的任务

### 4. 响应式设计
- 移动端适配
- 平板适配
- 桌面端优化

### 5. Material Design
- 现代化UI设计
- 统一的视觉语言
- 丰富的图标库

## 📊 Mock数据说明

### 城市数据
- New York (纽约) - 4个码头
- Los Angeles (洛杉矶) - 3个码头

### 码头数据
包含码头名称、地址、容量、预约要求、免费提货时间窗口等信息

### 货柜状态
- at_sea (海上运输中)
- arrived (已到港)
- ready_pickup (可提柜)
- picked_up (已提柜)
- in_transit (运输中)
- at_warehouse (在仓库)
- unloading (卸货中)
- unloaded (已卸货)
- returning (返回中)
- returned (已还柜)
- exception (异常)

### 订单状态
- quoted (已报价)
- pending (待确认)
- confirmed (已确认)
- in_progress (进行中)
- completed (已完成)
- rejected (已拒绝)
- cancelled (已取消)

## 🔧 工具函数库

### auth (认证)
- `login()` - 登录
- `logout()` - 登出
- `getCurrentUser()` - 获取当前用户
- `checkPermission()` - 检查权限
- `requireAuth()` - 要求登录

### dataFilter (数据过滤)
- `filterOrders()` - 根据用户角色过滤订单
- `filterContainers()` - 过滤货柜
- `filterTasks()` - 过滤任务
- `filterNotifications()` - 过滤通知

### formatter (格式化)
- `formatDate()` - 格式化日期
- `formatCurrency()` - 格式化金额
- `formatDistance()` - 格式化距离
- `formatPercentage()` - 格式化百分比
- `getRelativeTime()` - 相对时间

### dom (DOM操作)
- `createElement()` - 创建元素
- `showLoading()` - 显示加载动画
- `showEmpty()` - 显示空状态
- `showError()` - 显示错误

### notification (通知)
- `showToast()` - 显示Toast通知
- `confirm()` - 确认对话框

### statusStyles (状态样式)
- `getContainerStatusBadge()` - 货柜状态标签
- `getOrderStatusBadge()` - 订单状态标签
- `getPriorityBadge()` - 优先级标签

### dataQuery (数据查询)
- `getCityById()` - 根据ID获取城市
- `getPortById()` - 获取码头
- `getWarehouseById()` - 获取仓库
- `getUserById()` - 获取用户
- `getOrderById()` - 获取订单
- `getContainerById()` - 获取货柜

## 🎯 业务规则实现

### 1. 价格锁定
- 同一客户同一地址首次报价后价格永久固定
- 不同客户有各自的价格历史

### 2. 客户评分折扣
- 基于订单历史、完成率、支付记录计算评分
- 评分影响折扣率(0-10%)

### 3. 运力判断
- 可配置的周/日/码头运力上限
- 超出上限自动拒单

### 4. 权限隔离
- 严格的数据权限控制
- 调度员只能看本城市数据

### 5. 货柜独立追踪
- 同一订单的多个货柜独立追踪
- 完整的状态时间线

### 6. 异常预警
- 实时检测异常状态
- 多渠道通知(演示版仅UI展示)

## 🌐 浏览器支持

- Chrome (推荐)
- Firefox
- Safari
- Edge

## 📝 开发说明

### 添加新页面
1. 在对应子系统的 `pages/` 目录创建HTML文件
2. 引入公共资源:
```html
<link href="../../shared/css/common.css" rel="stylesheet">
<script src="../../shared/data/mockData.js"></script>
<script src="../../shared/js/utils.js"></script>
```
3. 使用 `auth.requireAuth()` 进行权限验证
4. 使用 `dataFilter` 过滤数据

### 添加Mock数据
在 `shared/data/mockData.js` 中添加新的数据结构,所有页面自动可用。

### 自定义样式
- 公共样式: `shared/css/common.css`
- 子系统样式: `[subsystem]/css/[subsystem].css`

## 🔮 未来扩展

1. **后端集成**
   - 替换Mock数据为真实API调用
   - 添加数据持久化

2. **实时功能**
   - WebSocket实时通知
   - 实时位置追踪

3. **高级功能**
   - 地图集成(Google Maps/高德地图)
   - 真实邮件集成
   - PDF报表生成

4. **移动App**
   - React Native
   - Flutter

## 📄 许可证

MIT License

## 👨‍💻 作者

Claude Code - Anthropic

---

**注意**: 这是一个演示系统,使用Mock数据,不连接真实后端。用于展示功能和界面设计。

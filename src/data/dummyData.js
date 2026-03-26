export const products = [
  // Bulk Agricultural Products
  { id: '1', name: 'DAP Fertilizer (18:46:0)', price: 2800, unit: 'bag (50kg)', image: 'https://picsum.photos/150/150?random=1', categories: ['Fertilizers', 'Bulk'] },
  { id: '2', name: 'Urea Fertilizer (46% N)', price: 2400, unit: 'bag (50kg)', image: 'https://picsum.photos/150/150?random=2', categories: ['Fertilizers', 'Bulk'] },
  { id: '3', name: 'NPK Fertilizer (20:20:20)', price: 3200, unit: 'bag (50kg)', image: 'https://picsum.photos/150/150?random=3', categories: ['Fertilizers', 'Bulk'] },
  { id: '4', name: 'Potash Fertilizer (MOP)', price: 2600, unit: 'bag (50kg)', image: 'https://picsum.photos/150/150?random=4', categories: ['Fertilizers', 'Bulk'] },
  { id: '5', name: 'Onion Bulbs - Red', price: 4500, unit: 'quintal (100kg)', image: 'https://picsum.photos/150/150?random=5', categories: ['Bulbs', 'Seeds', 'Bulk'] },
  { id: '6', name: 'Potato Bulbs - Basmati', price: 5200, unit: 'quintal (100kg)', image: 'https://picsum.photos/150/150?random=6', categories: ['Bulbs', 'Seeds', 'Bulk'] },
  { id: '7', name: 'Wheat Grains - Premium', price: 2800, unit: 'quintal (100kg)', image: 'https://picsum.photos/150/150?random=7', categories: ['Grains', 'Bulk'] },
  { id: '8', name: 'Rice Grains - White', price: 3600, unit: 'quintal (100kg)', image: 'https://picsum.photos/150/150?random=8', categories: ['Grains', 'Bulk'] },
  { id: '9', name: 'Basmati Rice', price: 5800, unit: 'quintal (100kg)', image: 'https://picsum.photos/150/150?random=9', categories: ['Grains', 'Bulk'] },
  { id: '10', name: 'Maize Grains (Corn)', price: 2400, unit: 'quintal (100kg)', image: 'https://picsum.photos/150/150?random=10', categories: ['Grains', 'Bulk'] },
  { id: '11', name: 'Barley Grains', price: 2200, unit: 'quintal (100kg)', image: 'https://picsum.photos/150/150?random=11', categories: ['Grains', 'Bulk'] },
  { id: '12', name: 'Mustard Seeds', price: 6500, unit: 'quintal (100kg)', image: 'https://picsum.photos/150/150?random=12', categories: ['Seeds', 'Bulk'] },
  { id: '13', name: 'Soybean Seeds', price: 4800, unit: 'quintals (100kg)', image: 'https://picsum.photos/150/150?random=13', categories: ['Seeds', 'Bulk'] },
  { id: '14', name: 'Cotton Seeds', price: 5500, unit: 'quintal (100kg)', image: 'https://picsum.photos/150/150?random=14', categories: ['Seeds', 'Bulk'] },
  { id: '15', name: 'Cow Manure (Organic)', price: 1500, unit: 'bag (30kg)', image: 'https://picsum.photos/150/150?random=15', categories: ['Fertilizers', 'Organic', 'Bulk'] },
  { id: '16', name: 'Neem Oil Pesticide', price: 3800, unit: 'can (20L)', image: 'https://picsum.photos/150/150?random=16', categories: ['Pesticides', 'Organic', 'Bulk'] },
];

export const customers = [
  { id: '101', name: 'Rahul Sharma', phone: '+91 98765 43210', email: 'rahul.s@example.com', address: '123 MG Road, Bangalore', joinDate: '2023-01-15', totalOrders: 42, lifetimeValue: 5600.50, status: 'Active', customerType: 'B2B' },
  { id: '102', name: 'Priya Patel', phone: '+91 87654 32109', email: 'priya.p@example.com', address: '456 Linking Road, Mumbai', joinDate: '2023-03-22', totalOrders: 18, lifetimeValue: 2150.00, status: 'Active', customerType: 'B2C' },
  { id: '103', name: 'Amit Kumar', phone: '+91 76543 21098', email: 'amit.k@example.com', address: '789 Connaught Place, Delhi', joinDate: '2022-11-05', totalOrders: 115, lifetimeValue: 12450.75, status: 'VIP', customerType: 'B2B' },
  { id: '104', name: 'Neha Gupta', phone: '+91 65432 10987', email: 'neha.g@example.com', address: '101 Park Street, Kolkata', joinDate: '2023-06-10', totalOrders: 5, lifetimeValue: 850.25, status: 'Active', customerType: 'B2C' },
  { id: '105', name: 'Sanjay Singh', phone: '+91 54321 09876', email: 'sanjay.s@example.com', address: '202 Banjara Hills, Hyderabad', joinDate: '2024-01-02', totalOrders: 2, lifetimeValue: 320.00, status: 'New', customerType: 'B2C' },
  { id: '106', name: 'Kavita Reddy', phone: '+91 91234 56780', email: 'kavita.r@example.com', address: '303 Anna Salai, Chennai', joinDate: '2023-08-18', totalOrders: 27, lifetimeValue: 3400.00, status: 'Active', customerType: 'B2B' },
  { id: '107', name: 'Vikram Mehta', phone: '+91 82345 67891', email: 'vikram.m@example.com', address: '404 CG Road, Ahmedabad', joinDate: '2022-05-12', totalOrders: 89, lifetimeValue: 9800.50, status: 'VIP', customerType: 'B2B' },
  { id: '108', name: 'Pooja Desai', phone: '+91 73456 78902', email: 'pooja.d@example.com', address: '505 FC Road, Pune', joinDate: '2023-10-30', totalOrders: 12, lifetimeValue: 1560.80, status: 'Active', customerType: 'B2C' },
];

export const orders = [
  { id: 'ORD-1001', customerId: '101', customerName: 'Rahul Sharma', date: '2024-03-24T10:30:00Z', total: 4550, status: 'Delivered', items: 5, paymentMethod: 'UPI', orderType: 'B2B' },
  { id: 'ORD-1002', customerId: '103', customerName: 'Amit Kumar', date: '2024-03-24T11:15:00Z', total: 12000, status: 'Processing', items: 12, paymentMethod: 'Card', orderType: 'B2B' },
  { id: 'ORD-1003', customerId: '105', customerName: 'Sanjay Singh', date: '2024-03-23T09:45:00Z', total: 3280, status: 'Delivered', items: 3, paymentMethod: 'Cash', orderType: 'B2C' },
  { id: 'ORD-1004', customerId: '102', customerName: 'Priya Patel', date: '2024-03-23T14:20:00Z', total: 6500, status: 'Cancelled', items: 7, paymentMethod: 'UPI', orderType: 'B2C' },
  { id: 'ORD-1005', customerId: '107', customerName: 'Vikram Mehta', date: '2024-03-22T16:50:00Z', total: 18050, status: 'Delivered', items: 15, paymentMethod: 'Card', orderType: 'B2B' },
  { id: 'ORD-1006', customerId: '104', customerName: 'Neha Gupta', date: '2024-03-22T10:10:00Z', total: 4200, status: 'Delivered', items: 4, paymentMethod: 'UPI', orderType: 'B2C' },
  { id: 'ORD-1007', customerId: '106', customerName: 'Kavita Reddy', date: '2024-03-21T13:30:00Z', total: 8525, status: 'Delivered', items: 9, paymentMethod: 'Card', orderType: 'B2B' },
  { id: 'ORD-1008', customerId: '108', customerName: 'Pooja Desai', date: '2024-03-21T08:15:00Z', total: 2550, status: 'Delivered', items: 2, paymentMethod: 'Cash', orderType: 'B2C' },
  { id: 'ORD-1009', customerId: '101', customerName: 'Rahul Sharma', date: '2024-03-20T17:40:00Z', total: 5500, status: 'Delivered', items: 6, paymentMethod: 'UPI', orderType: 'B2B' },
  { id: 'ORD-1010', customerId: '103', customerName: 'Amit Kumar', date: '2024-03-20T11:05:00Z', total: 9575, status: 'Delivered', items: 10, paymentMethod: 'Card', orderType: 'B2B' },
];

export const summaryData = {
  totalRevenue: '₹ 1,52,450',
  totalOrders: 1450,
  activeCustomers: 856,
  productsInStock: 245
};

export const initialCartItems = [
  {
    productId: '5',
    quantity: 1,
  },
];

export const notifications = [
  {
    id: 'NOT-001',
    title: 'Order Delivered',
    message: 'ORD-1001 has been delivered to Rahul Sharma.',
    type: 'order',
    createdAt: '2026-03-24T09:30:00Z',
    isRead: false,
    targetOrderId: 'ORD-1001',
  },
  {
    id: 'NOT-002',
    title: 'Low Stock Alert',
    message: 'Neem Oil Pesticide stock is running low. Restock soon.',
    type: 'product',
    createdAt: '2026-03-24T08:15:00Z',
    isRead: false,
    targetProductId: '16',
  },
  {
    id: 'NOT-003',
    title: 'New Customer Registered',
    message: 'Kavita Reddy joined as a new customer profile.',
    type: 'customer',
    createdAt: '2026-03-23T17:45:00Z',
    isRead: true,
    targetCustomerId: '106',
  },
];

export const chatThreads = [
  {
    id: 'CHAT-001',
    name: 'Rahul Sharma',
    role: 'Retail Buyer',
    unreadCount: 2,
    lastMessage: 'Please confirm today dispatch timing.',
    lastMessageAt: '2026-03-24T09:25:00Z',
    messages: [
      {
        id: 'MSG-001',
        sender: 'Rahul Sharma',
        text: 'Need 5 bags of DAP by evening.',
        createdAt: '2026-03-24T08:45:00Z',
        isMine: false,
      },
      {
        id: 'MSG-002',
        sender: 'You',
        text: 'Confirmed, packing has started.',
        createdAt: '2026-03-24T08:50:00Z',
        isMine: true,
      },
      {
        id: 'MSG-003',
        sender: 'Rahul Sharma',
        text: 'Please confirm today dispatch timing.',
        createdAt: '2026-03-24T09:25:00Z',
        isMine: false,
      },
    ],
  },
  {
    id: 'CHAT-002',
    name: 'Priya Patel',
    role: 'Distributor',
    unreadCount: 0,
    lastMessage: 'Received goods in proper condition.',
    lastMessageAt: '2026-03-23T15:10:00Z',
    messages: [
      {
        id: 'MSG-004',
        sender: 'Priya Patel',
        text: 'Shipment reached Mumbai warehouse.',
        createdAt: '2026-03-23T14:20:00Z',
        isMine: false,
      },
      {
        id: 'MSG-005',
        sender: 'You',
        text: 'Great, please share quality feedback once checked.',
        createdAt: '2026-03-23T14:24:00Z',
        isMine: true,
      },
      {
        id: 'MSG-006',
        sender: 'Priya Patel',
        text: 'Received goods in proper condition.',
        createdAt: '2026-03-23T15:10:00Z',
        isMine: false,
      },
    ],
  },
];
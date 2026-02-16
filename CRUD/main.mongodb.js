use("ecommerce");



// insert multiple PRODUCTS data using InsertMany() method.
db.products.insertMany([
  {
    name: "Mechanical Keyboard",
    price: 2499,
    category: "Electronics",
    stock: 80,
    ratings: 4.8,
    tags: ["keyboard", "mechanical"],
    createdAt: new Date()
  },
  {
    name: "Wireless Mouse",
    price: 1299,
    category: "Electronics",
    stock: 120,
    ratings: 4.5,
    tags: ["mouse", "wireless"],
    createdAt: new Date()
  },
  {
    name: "Bluetooth Headphones",
    price: 3499,
    category: "Electronics",
    stock: 60,
    ratings: 4.6,
    tags: ["headphones", "bluetooth", "audio"],
    createdAt: new Date()
  },
  {
    name: "Laptop Backpack",
    price: 1999,
    category: "Accessories",
    stock: 45,
    ratings: 4.3,
    tags: ["bag", "laptop", "travel"],
    createdAt: new Date()
  },
  {
    name: "USB-C Fast Charger",
    price: 999,
    category: "Electronics",
    stock: 150,
    ratings: 4.4,
    tags: ["charger", "usb-c", "fast-charging"],
    createdAt: new Date()
  }
]);


// insert multiple CONTACT data using InsertMany() method.
db.contacts.insertMany([
  {
    name: "Rahul Sharma",
    email: "rahul.sharma@gmail.com",
    phone: "9876543210",
    city: "Delhi",
    state: "Delhi",
    country: "India",
    isActive: true,
    createdAt: new Date()
  },
  {
    name: "Priya Patel",
    email: "priya.patel@yahoo.com",
    phone: "9123456789",
    city: "Ahmedabad",
    state: "Gujarat",
    country: "India",
    isActive: true,
    createdAt: new Date()
  },
  {
    name: "Amit Verma",
    email: "amit.verma@outlook.com",
    phone: "9988776655",
    city: "Lucknow",
    state: "Uttar Pradesh",
    country: "India",
    isActive: false,
    createdAt: new Date()
  },
  {
    name: "Sneha Iyer",
    email: "sneha.iyer@gmail.com",
    phone: "9012345678",
    city: "Chennai",
    state: "Tamil Nadu",
    country: "India",
    isActive: true,
    createdAt: new Date()
  },
  {
    name: "Rohit Mehta",
    email: "rohit.mehta@gmail.com",
    phone: "8899776655",
    city: "Mumbai",
    state: "Maharashtra",
    country: "India",
    isActive: true,
    createdAt: new Date()
  }
]);




// insert multiple ORDERS data using InsertMany() method.
db.orders.insertMany([
  {
    orderId: "ORD1001",
    customerName: "Rahul Sharma",
    email: "rahul.sharma@gmail.com",
    items: [
      { productName: "Mechanical Keyboard", quantity: 1, price: 2499 },
      { productName: "Wireless Mouse", quantity: 1, price: 1299 }
    ],
    totalAmount: 3798,
    paymentMethod: "UPI",
    orderStatus: "Delivered",
    shippingAddress: {
      city: "Delhi",
      state: "Delhi",
      country: "India"
    },
    orderedAt: new Date()
  },
  {
    orderId: "ORD1002",
    customerName: "Priya Patel",
    email: "priya.patel@yahoo.com",
    items: [
      { productName: "Bluetooth Headphones", quantity: 1, price: 3499 }
    ],
    totalAmount: 3499,
    paymentMethod: "Credit Card",
    orderStatus: "Shipped",
    shippingAddress: {
      city: "Ahmedabad",
      state: "Gujarat",
      country: "India"
    },
    orderedAt: new Date()
  },
  {
    orderId: "ORD1003",
    customerName: "Amit Verma",
    email: "amit.verma@outlook.com",
    items: [
      { productName: "Laptop Backpack", quantity: 2, price: 1999 }
    ],
    totalAmount: 3998,
    paymentMethod: "Cash on Delivery",
    orderStatus: "Pending",
    shippingAddress: {
      city: "Lucknow",
      state: "Uttar Pradesh",
      country: "India"
    },
    orderedAt: new Date()
  },
  {
    orderId: "ORD1004",
    customerName: "Sneha Iyer",
    email: "sneha.iyer@gmail.com",
    items: [
      { productName: "USB-C Fast Charger", quantity: 1, price: 999 },
      { productName: "Wireless Mouse", quantity: 1, price: 1299 }
    ],
    totalAmount: 2298,
    paymentMethod: "Debit Card",
    orderStatus: "Delivered",
    shippingAddress: {
      city: "Chennai",
      state: "Tamil Nadu",
      country: "India"
    },
    orderedAt: new Date()
  },
  {
    orderId: "ORD1005",
    customerName: "Rohit Mehta",
    email: "rohit.mehta@gmail.com",
    items: [
      { productName: "Mechanical Keyboard", quantity: 1, price: 2499 }
    ],
    totalAmount: 2499,
    paymentMethod: "UPI",
    orderStatus: "Cancelled",
    shippingAddress: {
      city: "Mumbai",
      state: "Maharashtra",
      country: "India"
    },
    orderedAt: new Date()
  }
]);

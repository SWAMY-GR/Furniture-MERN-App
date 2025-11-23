// src/services/adminService.js
// Simple admin data store using localStorage. Seeds with dummy data on first run.

const KEY = "furni_admin_data_v1";

const seed = {
  products: [
    {
      id: 1,
      name: "Luxury Sofa",
      price: 14999,
      category: "Sofa",
      status: "pending",
      image:
        "https://images.pexels.com/photos/1866149/pexels-photo-1866149.jpeg?auto=compress&cs=tinysrgb&w=800",
      createdAt: "2025-01-12",
    },
    {
      id: 2,
      name: "Wooden Dining Table",
      price: 18999,
      category: "Table",
      status: "approved",
      image:
        "https://images.pexels.com/photos/276528/pexels-photo-276528.jpeg?auto=compress&cs=tinysrgb&w=800",
      createdAt: "2025-05-02",
    },
    {
      id: 3,
      name: "Modern Office Chair",
      price: 6999,
      category: "Chair",
      status: "rejected",
      image:
        "https://images.pexels.com/photos/813140/pexels-photo-813140.jpeg?auto=compress&cs=tinysrgb&w=800",
      createdAt: "2025-08-01",
    },
  ],
  orders: [
    {
      id: 1001,
      userId: 201,
      userName: "Rohit Sharma",
      productId: 1,
      productName: "Luxury Sofa",
      price: 14999,
      date: "2025-09-10",
      status: "Delivered",
    },
    {
      id: 1002,
      userId: 202,
      userName: "Ananya Verma",
      productId: 2,
      productName: "Wooden Dining Table",
      price: 18999,
      date: "2025-09-12",
      status: "Pending",
    },
    {
      id: 1003,
      userId: 203,
      userName: "Arjun Singh",
      productId: 3,
      productName: "Modern Office Chair",
      price: 6999,
      date: "2025-09-14",
      status: "Cancelled",
    },
  ],
  users: [
    {
      id: 201,
      name: "Rohit Sharma",
      phone: "+91 98765 43210",
      email: "rohit@example.com",
      ordersCount: 2,
      joined: "2024-03-02",
    },
    {
      id: 202,
      name: "Ananya Verma",
      phone: "+91 91234 56789",
      email: "ananya@example.com",
      ordersCount: 1,
      joined: "2024-08-14",
    },
    {
      id: 203,
      name: "Arjun Singh",
      phone: "+91 99887 66554",
      email: "arjun@example.com",
      ordersCount: 0,
      joined: "2025-01-10",
    },
  ],
};

function readStore() {
  const raw = localStorage.getItem(KEY);
  if (!raw) {
    localStorage.setItem(KEY, JSON.stringify(seed));
    return JSON.parse(JSON.stringify(seed)); // deep copy
  }
  return JSON.parse(raw);
}

function writeStore(state) {
  localStorage.setItem(KEY, JSON.stringify(state));
}

let state = readStore();

const adminService = {
  // PRODUCTS
  getProducts() {
    state = readStore();
    return [...state.products].sort((a, b) => b.id - a.id);
  },
  addProduct(prod) {
    state = readStore();
    const id = state.products.length
      ? Math.max(...state.products.map((p) => p.id)) + 1
      : 1;
    const newProd = {
      id,
      ...prod,
      status: "pending",
      createdAt: new Date().toISOString().slice(0, 10),
    };
    state.products.push(newProd);
    writeStore(state);
    return newProd;
  },
  updateProductStatus(id, status) {
    state = readStore();
    state.products = state.products.map((p) =>
      p.id === id ? { ...p, status } : p
    );
    writeStore(state);
    return true;
  },
  deleteProduct(id) {
    state = readStore();
    state.products = state.products.filter((p) => p.id !== id);
    writeStore(state);
  },

  // ORDERS
  getOrders() {
    state = readStore();
    return [...state.orders].sort((a, b) => b.id - a.id);
  },
  updateOrderStatus(id, status) {
    state = readStore();
    state.orders = state.orders.map((o) => (o.id === id ? { ...o, status } : o));
    writeStore(state);
    return true;
  },

  // USERS
  getUsers() {
    state = readStore();
    return [...state.users].sort((a, b) => b.id - a.id);
  },

  // ANALYTICS / STATS
  getStats() {
    state = readStore();
    const totalUsers = state.users.length;
    const totalProducts = state.products.length;
    const totalOrders = state.orders.length;
    const totalRevenue = state.orders.reduce((s, o) => s + (o.price || 0), 0);

    // category-wise sales (count of approved products per category as simple proxy)
    const categories = {};
    state.products.forEach((p) => {
      categories[p.category] = (categories[p.category] || 0) + 1;
    });

    // product status counts
    const statusCounts = state.products.reduce((acc, p) => {
      acc[p.status] = (acc[p.status] || 0) + 1;
      return acc;
    }, {});

    return {
      totalUsers,
      totalProducts,
      totalOrders,
      totalRevenue,
      categories,
      statusCounts,
    };
  },

  // helper to reset to seed (for dev)
  resetToSeed() {
    state = JSON.parse(JSON.stringify(seed));
    writeStore(state);
  },
};

export default adminService;

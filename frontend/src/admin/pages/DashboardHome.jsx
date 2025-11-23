// src/pages/DashboardHome.jsx
import React, { useEffect, useState } from "react";
import adminService from "../../services/adminService";
import { Line, Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

export default function DashboardHome() {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalProducts: 0,
    totalOrders: 0,
    totalRevenue: 0,
    categories: {},
    statusCounts: {},
  });

  useEffect(() => {
    setStats(adminService.getStats());
  }, []);

  // build chart data
  const lineData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [
      {
        label: "Monthly revenue (dummy)",
        data: [45000, 52000, 48000, 61000, 72000, 69000],
        borderColor: "#3B82F6",
        backgroundColor: "rgba(59,130,246,0.2)",
        tension: 0.4,
        borderWidth: 3,
      },
    ],
  };

  const pieData = {
    labels: Object.keys(stats.statusCounts).length
      ? Object.keys(stats.statusCounts)
      : ["approved", "pending", "rejected"],
    datasets: [
      {
        data: Object.keys(stats.statusCounts).length
          ? Object.values(stats.statusCounts)
          : [1, 1, 1],
        backgroundColor: ["#10B981", "#F59E0B", "#EF4444"],
      },
    ],
  };

  return (
    <div className="admin-container">
      <h1 className="admin-page-title">Dashboard</h1>

      <div
        className="admin-section"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3,1fr)",
          gap: 16,
        }}
      >
        <div className="card">
          <p className="text-sm text-gray-500">Total Users</p>
          <h2 style={{ fontSize: 28, marginTop: 8 }}>{stats.totalUsers}</h2>
        </div>
        <div className="card">
          <p className="text-sm text-gray-500">Total Products</p>
          <h2 style={{ fontSize: 28, marginTop: 8 }}>{stats.totalProducts}</h2>
        </div>
        <div className="card">
          <p className="text-sm text-gray-500">Total Orders</p>
          <h2 style={{ fontSize: 28, marginTop: 8 }}>{stats.totalOrders}</h2>
        </div>
      </div>

      <div
        className="admin-section"
        style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}
      >
        <div className="card chart-box">
          <h3 style={{ marginBottom: 12 }}>Revenue Trend</h3>
          <Line data={lineData} />
        </div>

        <div className="card chart-box">
          <h3 style={{ marginBottom: 12 }}>Product Status</h3>
          <Pie data={pieData} />
        </div>
      </div>

      <div className="admin-section">
        <div className="card">
          <h3 style={{ marginBottom: 12 }}>Category summary</h3>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            {Object.keys(stats.categories).length ? (
              Object.entries(stats.categories).map(([k, v]) => (
                <div
                  key={k}
                  style={{
                    minWidth: 140,
                    padding: 12,
                    background: "#f8fafc",
                    borderRadius: 8,
                  }}
                >
                  <strong style={{ display: "block" }}>{k}</strong>
                  <small className="text-gray-500">{v} products</small>
                </div>
              ))
            ) : (
              <p className="text-gray-500">No categories yet</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

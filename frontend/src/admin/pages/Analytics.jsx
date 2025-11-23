// src/pages/Analytics.jsx
import React, { useEffect, useState } from "react";
import adminService from "../../services/adminService";
import { Line, Doughnut } from "react-chartjs-2";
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

export default function Analytics() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    setStats(adminService.getStats());
  }, []);

  if (!stats) return null;

  const lineData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [
      {
        label: "Revenue (dummy)",
        data: [42000, 48000, 54000, 60000, 69000, 73000],
        borderColor: "#3B82F6",
        backgroundColor: "rgba(59,130,246,0.2)",
        tension: 0.4,
        borderWidth: 3,
      },
    ],
  };

  const doughData = {
    labels: Object.keys(stats.statusCounts),
    datasets: [
      {
        data: Object.values(stats.statusCounts),
        backgroundColor: ["#10B981", "#F59E0B", "#EF4444"],
      },
    ],
  };

  return (
    <div className="admin-container">
      <h1 className="admin-page-title">Analytics</h1>

      <div
        className="admin-section"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4,1fr)",
          gap: 12,
        }}
      >
        <div className="card">
          <p>Total Revenue</p>
          <h3>₹{stats.totalRevenue.toLocaleString()}</h3>
        </div>
        <div className="card">
          <p>Total Orders</p>
          <h3>{stats.totalOrders}</h3>
        </div>
        <div className="card">
          <p>Total Users</p>
          <h3>{stats.totalUsers}</h3>
        </div>
        <div className="card">
          <p>Total Products</p>
          <h3>{stats.totalProducts}</h3>
        </div>
      </div>

      <div
        className="admin-section"
        style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}
      >
        <div className="card chart-box">
          <h3>Revenue Trend</h3>
          <Line data={lineData} />
        </div>

        <div className="card chart-box">
          <h3>Orders by Status</h3>
          <Doughnut data={doughData} />
        </div>
      </div>

      <div className="admin-section">
        <div className="card">
          <h3>Category-wise Products</h3>
          <div
            style={{
              display: "flex",
              gap: 12,
              flexWrap: "wrap",
              marginTop: 12,
            }}
          >
            {Object.entries(stats.categories).map(([k, v]) => (
              <div
                key={k}
                style={{
                  padding: 12,
                  borderRadius: 8,
                  background: "#fff",
                  border: "1px solid #eef2f7",
                  minWidth: 140,
                }}
              >
                <strong>{k}</strong>
                <div style={{ marginTop: 8, color: "#6b7280" }}>
                  {v} products
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

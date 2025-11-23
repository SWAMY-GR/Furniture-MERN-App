// src/admin/pages/Orders.jsx
import React, { useState } from "react";
import {
  useGetAllOrdersQuery,
  useUpdateOrderStatusMutation,
} from "../../services/orderApi";
import { toast } from "react-toastify";

export default function Orders() {
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  const {
    data: orders = [],
    isLoading,
    error,
    refetch,
  } = useGetAllOrdersQuery();
  const [updateOrderStatus] = useUpdateOrderStatusMutation();

  const filtered = orders.filter((o) => {
    const matchesFilter =
      filter === "all" ? true : o.status.toLowerCase() === filter.toLowerCase();
    const matchesSearch =
      search === ""
        ? true
        : o.userId?.UserName?.toLowerCase().includes(search.toLowerCase()) ||
          o.items?.[0]?.name?.toLowerCase().includes(search.toLowerCase()) ||
          String(o._id).includes(search);
    return matchesFilter && matchesSearch;
  });

  const changeStatus = async (id, status) => {
    try {
      await updateOrderStatus({ orderId: id, status }).unwrap();
      toast.success(`Order ${id} updated to ${status}`);
      refetch();
    } catch (err) {
      toast.error("Failed to update order status");
    }
  };

  if (isLoading) return <div>Loading orders...</div>;
  if (error) return <div>Error loading orders</div>;

  return (
    <div className="admin-container">
      <h1 className="admin-page-title">Orders</h1>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 12,
        }}
      >
        <input
          placeholder="Search by user / product / id"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            padding: 8,
            borderRadius: 8,
            border: "1px solid #e2e8f0",
            width: "40%",
          }}
        />
        <div style={{ display: "flex", gap: 8 }}>
          {["all", "pending", "delivered", "cancelled"].map((f) => (
            <button
              key={f}
              className={filter === f ? "btn-primary" : ""}
              onClick={() => setFilter(f)}
              style={{ padding: 8, borderRadius: 8 }}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="admin-section">
        <table>
          <thead>
            <tr>
              <th>Order ID</th>
              <th>User</th>
              <th>Product</th>
              <th>Date</th>
              <th>Price</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length ? (
              filtered.map((o) => (
                <tr key={o._id}>
                  <td>{o._id}</td>
                  <td>{o.userId?.UserName || "N/A"}</td>
                  <td>{o.items?.[0]?.name || "N/A"}</td>
                  <td>{new Date(o.createdAt).toLocaleDateString()}</td>
                  <td>₹{Math.round(o.totalAmount * 83)}</td>
                  <td>
                    <span
                      className="badge"
                      style={{
                        background:
                          o.status === "Delivered"
                            ? "#10B981"
                            : o.status === "Pending"
                            ? "#F59E0B"
                            : "#EF4444",
                      }}
                    >
                      {o.status}
                    </span>
                  </td>
                  <td>
                    <select
                      value={o.status}
                      onChange={(e) => changeStatus(o._id, e.target.value)}
                    >
                      <option value="Pending">Pending</option>
                      <option value="Shipped">Shipped</option>
                      <option value="Delivered">Delivered</option>
                      <option value="Cancelled">Cancelled</option>
                    </select>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" style={{ textAlign: "center", padding: 20 }}>
                  No orders.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

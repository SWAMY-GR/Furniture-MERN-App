// src/pages/Products.jsx
import React, { useEffect, useState } from "react";
import adminService from "../../services/adminService";
import { toast } from "react-toastify";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [tab, setTab] = useState("pending");
  const [categoryFilter, setCategoryFilter] = useState("all");

  const reload = () => setProducts(adminService.getProducts());

  useEffect(() => reload(), []);

  const onApprove = (id) => {
    adminService.updateProductStatus(id, "approved");
    toast.success("Product approved");
    reload();
  };
  const onReject = (id) => {
    adminService.updateProductStatus(id, "rejected");
    toast.error("Product rejected");
    reload();
  };
  const onDelete = (id) => {
    adminService.deleteProduct(id);
    toast.info("Product deleted");
    reload();
  };

  const categories = Array.from(
    new Set(products.map((p) => p.category))
  ).filter(Boolean);

  const filtered = products.filter(
    (p) =>
      p.status === tab &&
      (categoryFilter === "all" ? true : p.category === categoryFilter)
  );

  return (
    <div className="admin-container">
      <h1 className="admin-page-title">Products</h1>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 16,
        }}
      >
        <div style={{ display: "flex", gap: 8 }}>
          <button
            onClick={() => setTab("pending")}
            className={`btn ${tab === "pending" ? "btn-primary" : ""}`}
          >
            Pending
          </button>
          <button
            onClick={() => setTab("approved")}
            className={`btn ${tab === "approved" ? "btn-primary" : ""}`}
          >
            Approved
          </button>
          <button
            onClick={() => setTab("rejected")}
            className={`btn ${tab === "rejected" ? "btn-primary" : ""}`}
          >
            Rejected
          </button>
        </div>

        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <label style={{ marginRight: 8 }}>Category</label>
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            style={{ padding: 8, borderRadius: 8, border: "1px solid #e2e8f0" }}
          >
            <option value="all">All</option>
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="admin-section">
        <table>
          <thead>
            <tr>
              <th>Image</th>
              <th>Product</th>
              <th>Category</th>
              <th>Price</th>
              <th>Status</th>
              <th style={{ textAlign: "center" }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length ? (
              filtered.map((p) => (
                <tr key={p.id}>
                  <td>
                    <img
                      src={p.image}
                      alt={p.name}
                      style={{
                        width: 60,
                        height: 60,
                        objectFit: "cover",
                        borderRadius: 8,
                      }}
                    />
                  </td>
                  <td>{p.name}</td>
                  <td>{p.category}</td>
                  <td>₹{p.price.toLocaleString()}</td>
                  <td>
                    <span
                      className="badge"
                      style={{
                        background:
                          p.status === "approved"
                            ? "#10B981"
                            : p.status === "pending"
                            ? "#F59E0B"
                            : "#EF4444",
                      }}
                    >
                      {p.status}
                    </span>
                  </td>
                  <td style={{ textAlign: "center" }}>
                    {p.status !== "approved" && (
                      <button
                        onClick={() => onApprove(p.id)}
                        style={{ marginRight: 8 }}
                        className="btn-primary"
                      >
                        Approve
                      </button>
                    )}
                    {p.status !== "rejected" && (
                      <button
                        onClick={() => onReject(p.id)}
                        className="btn-danger"
                      >
                        Reject
                      </button>
                    )}
                    <button
                      onClick={() => onDelete(p.id)}
                      style={{ marginLeft: 8 }}
                      className="btn-danger"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" style={{ textAlign: "center", padding: 20 }}>
                  No products in this tab.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// src/pages/AddProduct.jsx
import React, { useState } from "react";
import adminService from "../../services/adminService";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export default function AddProduct() {
  const navigate = useNavigate();
  const [imagePreview, setImagePreview] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    category: "",
    stock: "",
    description: "",
    image: "",
  });

  const categories = [
    "Sofa",
    "Chair",
    "Table",
    "Bed",
    "Cupboard",
    "Office Furniture",
    "Outdoor Furniture",
  ];

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      setImagePreview(reader.result);
      setFormData({ ...formData, image: reader.result });
    };
    reader.readAsDataURL(file);
  };

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    // minimal validation
    if (!formData.name || !formData.price || !formData.category) {
      toast.error("Please fill required fields");
      return;
    }
    // create product
    adminService.addProduct({
      name: formData.name,
      price: Number(formData.price),
      category: formData.category,
      image:
        formData.image ||
        "https://images.pexels.com/photos/276528/pexels-photo-276528.jpeg?auto=compress&cs=tinysrgb&w=800",
      description: formData.description || "",
      stock: formData.stock || 0,
    });
    toast.success("Product added (pending)");
    navigate("/admin/dashboard/products");
  };

  return (
    <div className="admin-container">
      <h1 className="admin-page-title">Add Product</h1>

      <div className="admin-section admin-form">
        <form onSubmit={handleSubmit}>
          <label>Product Image</label>
          <div style={{ marginBottom: 12 }}>
            {imagePreview ? (
              <img
                src={imagePreview}
                alt="preview"
                style={{
                  width: 120,
                  height: 120,
                  objectFit: "cover",
                  borderRadius: 8,
                }}
              />
            ) : (
              <div
                style={{
                  width: 120,
                  height: 120,
                  background: "#f3f4f6",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  borderRadius: 8,
                }}
              >
                No Image
              </div>
            )}
          </div>
          <input type="file" accept="image/*" onChange={handleImageChange} />

          <label>Product Name</label>
          <input name="name" value={formData.name} onChange={handleChange} />

          <div
            style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}
          >
            <div>
              <label>Price (₹)</label>
              <input
                name="price"
                type="number"
                value={formData.price}
                onChange={handleChange}
              />
            </div>
            <div>
              <label>Stock</label>
              <input
                name="stock"
                type="number"
                value={formData.stock}
                onChange={handleChange}
              />
            </div>
          </div>

          <label>Category</label>
          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
          >
            <option value="">Select</option>
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>

          <label>Description</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows="4"
          />

          <div style={{ marginTop: 12 }}>
            <button type="submit" className="btn-primary">
              Add Product
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

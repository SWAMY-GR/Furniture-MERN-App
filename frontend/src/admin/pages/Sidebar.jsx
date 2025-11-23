// src/pages/Sidebar.jsx
import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import DashboardIcon from "@mui/icons-material/Dashboard";
import InventoryIcon from "@mui/icons-material/Inventory";
import AddBoxIcon from "@mui/icons-material/AddBox";
import CategoryIcon from "@mui/icons-material/Category";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import PeopleIcon from "@mui/icons-material/People";
import BarChartIcon from "@mui/icons-material/BarChart";
import LogoutIcon from "@mui/icons-material/Logout";

export default function Sidebar() {
  const navigate = useNavigate();
  const menuItems = [
    { label: "Dashboard", icon: <DashboardIcon />, path: "/admin/dashboard" },
    { label: "Products", icon: <InventoryIcon />, path: "/admin/dashboard/products" },
    { label: "Add Product", icon: <AddBoxIcon />, path: "/admin/dashboard/add-product" },
    { label: "Orders", icon: <ShoppingCartIcon />, path: "/admin/dashboard/orders" },
    { label: "Users", icon: <PeopleIcon />, path: "/admin/dashboard/users" },
    { label: "Analytics", icon: <BarChartIcon />, path: "/admin/dashboard/analytics" },
  ];

  return (
    <div className="sidebar-container">
      <h2>Furni Admin</h2>
      <div className="sidebar-menu">
        {menuItems.map((m) => (
          <NavLink key={m.label} to={m.path} className={({isActive}) => isActive ? 'sidebar-link active' : 'sidebar-link'}>
            <span style={{display:'inline-flex', alignItems:'center', marginRight:8}}>{m.icon}</span>
            {m.label}
          </NavLink>
        ))}
      </div>

      <div style={{marginTop:20}}>
        <button className="btn-danger" style={{width:'100%'}} onClick={() => { localStorage.removeItem('furni_admin_user'); navigate('/admin/login'); }}>
          <span style={{verticalAlign:'middle', marginRight:8}}><LogoutIcon /></span> Logout
        </button>
      </div>
    </div>
  );
}

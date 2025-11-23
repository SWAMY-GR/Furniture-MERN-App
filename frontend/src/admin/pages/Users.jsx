// src/pages/Users.jsx
import React, { useEffect, useState } from "react";
import adminService from "../services/adminService";

export default function Users() {
  const [users, setUsers] = useState([]);
  useEffect(()=> setUsers(adminService.getUsers()), []);
  return (
    <div className="admin-container">
      <h1 className="admin-page-title">Users</h1>

      <div className="admin-section">
        <table>
          <thead>
            <tr><th>Name</th><th>Phone</th><th>Email</th><th>Orders</th><th>Joined</th></tr>
          </thead>
          <tbody>
            {users.length ? users.map(u => (
              <tr key={u.id}>
                <td>{u.name}</td>
                <td>{u.phone}</td>
                <td>{u.email}</td>
                <td>{u.ordersCount}</td>
                <td>{u.joined}</td>
              </tr>
            )) : <tr><td colSpan="5" style={{textAlign:'center'}}>No users.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}

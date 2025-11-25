import { useEffect, useState } from "react";
import axios from "axios";

export default function AdminDashboard() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/admin/users", {
        headers: { Authorization: localStorage.getItem("token") },
      })
      .then((res) => setUsers(res.data));
  }, []);

  const logout = () => {
    localStorage.removeItem("token");
    window.location.href = "/";
  };

  return (
    <>
      {/* INTERNAL CSS */}
      <style>{`
        .admin-wrapper {
          min-height: 100vh;
          background: linear-gradient(180deg, #e9f1ff, #eef4ff);
          padding: 40px;
        }

        .admin-card {
          max-width: 1200px;
          margin: 0 auto;
          background: white;
          border-radius: 20px;
          padding: 35px;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.12);
          animation: fadeIn 0.4s ease-in-out;
        }

        .header-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 25px;
        }

        .admin-title {
          font-size: 28px;
          font-weight: 700;
          color: #003c80;
        }

        .logout-btn {
          background: #dc3545;
          border: none;
          padding: 10px 20px;
          border-radius: 8px;
          color: white;
          font-size: 16px;
          cursor: pointer;
          transition: 0.3s;
        }

        .logout-btn:hover {
          background: #b52a36;
        }

        /* TABLE STYLING */
        .styled-table {
          width: 100%;
          border-collapse: collapse;
          margin-top: 20px;
          font-size: 15px;
          border-radius: 10px;
          overflow: hidden;
        }

        .styled-table thead {
          background: #0d6efd;
          color: white;
        }

        .styled-table th,
        .styled-table td {
          padding: 12px 15px;
        }

        .styled-table tbody tr:nth-child(even) {
          background: #f5f9ff;
        }

        .styled-table tbody tr:hover {
          background: #e0edff;
          cursor: pointer;
          transition: 0.2s;
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      {/* UI */}
      <div className="admin-wrapper">
        <div className="admin-card">
          {/* HEADER */}
          <div className="header-top">
            <h2 className="admin-title">Admin Dashboard</h2>
            <button className="logout-btn" onClick={logout}>
              Logout
            </button>
          </div>

          {/* TABLE */}
          <table className="styled-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>DOB</th>
                <th>Location</th>
                <th>Qualification</th>
                <th>Registered On</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u, i) => (
                <tr key={i}>
                  <td>{u.full_name}</td>
                  <td>{u.email}</td>
                  <td>{u.dob}</td>
                  <td>{u.location}</td>
                  <td>{u.qualification}</td>
                  <td>{u.created_at}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

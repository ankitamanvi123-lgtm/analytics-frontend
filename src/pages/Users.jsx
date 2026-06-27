import { useEffect, useState } from "react";
import axios from "axios";
import Layout from "../components/Layout";

export default function Users() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchUsers();
  }, []);

  // Fetch Users
  const fetchUsers = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get(
        "https://analytics-backend-ypi0.onrender.com/api/users",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setUsers(res.data);
    } catch (err) {
      console.log(err.response?.data || err.message);
    }
  };

  // Delete User
  const handleDelete = async (id) => {
    try {
      const token = localStorage.getItem("token");

      await axios.delete(
        `https://analytics-backend-ypi0.onrender.com/api/users/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setUsers(users.filter((user) => user._id !== id));
    } catch (err) {
      console.log(err.response?.data || err.message);
    }
  };

  // Search Filter
  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(search.toLowerCase()) ||
      user.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Layout>
      <h1 style={styles.heading}>👥 Users Management</h1>

      <input
        type="text"
        placeholder="Search by name or email..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={styles.search}
      />

      <table style={styles.table}>
        <thead>
          <tr style={styles.headerRow}>
            <th style={styles.cell}>Name</th>
            <th style={styles.cell}>Email</th>
            <th style={styles.cell}>Action</th>
          </tr>
        </thead>

        <tbody>
          {filteredUsers.length > 0 ? (
            filteredUsers.map((user) => (
              <tr key={user._id}>
                <td style={styles.cell}>{user.name}</td>
                <td style={styles.cell}>{user.email}</td>
                <td style={styles.cell}>
                  <button
                    style={styles.deleteBtn}
                    onClick={() => handleDelete(user._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan="3"
                style={{
                  textAlign: "center",
                  padding: "20px",
                  color: "white",
                }}
              >
                No users found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </Layout>
  );
}

const styles = {
  heading: {
    color: "white",
    marginBottom: "20px",
  },

  search: {
    width: "100%",
    padding: "12px",
    marginBottom: "20px",
    borderRadius: "10px",
    border: "1px solid #334155",
    background: "#1e293b",
    color: "white",
    outline: "none",
    fontSize: "15px",
  },

  table: {
    width: "100%",
    borderCollapse: "collapse",
    background: "#1e293b",
    color: "white",
    borderRadius: "10px",
    overflow: "hidden",
  },

  headerRow: {
    background: "#334155",
  },

  cell: {
    padding: "14px",
    borderBottom: "1px solid #334155",
    textAlign: "left",
  },

  deleteBtn: {
    background: "#ef4444",
    color: "white",
    border: "none",
    padding: "8px 14px",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "bold",
  },
};
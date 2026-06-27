import { useNavigate, useLocation } from "react-router-dom";

export default function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <div style={styles.sidebar}>
      <h2 style={styles.logo}>📊 SaaS</h2>

      <button
        style={{
          ...styles.btn,
          background: isActive("/dashboard") ? "#3b82f6" : "#334155",
        }}
        onClick={() => navigate("/dashboard")}
      >
        Dashboard
      </button>

      <button
        style={{
          ...styles.btn,
          background: isActive("/users") ? "#3b82f6" : "#334155",
        }}
        onClick={() => navigate("/users")}
      >
        Users
      </button>

      <button
        style={{
          ...styles.btn,
          background: isActive("/reports") ? "#3b82f6" : "#334155",
        }}
        onClick={() => navigate("/reports")}
      >
        Reports
      </button>
    </div>
  );
}

const styles = {
  sidebar: {
    width: "220px",
    height: "100vh",
    background: "#1e293b",
    padding: "20px",
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },

  logo: {
    color: "white",
    marginBottom: "20px",
  },

  btn: {
    padding: "12px",
    border: "none",
    borderRadius: "10px",
    color: "white",
    cursor: "pointer",
    fontSize: "16px",
  },
};
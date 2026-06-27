import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));
  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div style={styles.navbar}>
      <h3 style={{ color: "white" }}>
  Welcome, {user?.name || "User"} 👋
</h3>

      <div style={styles.right}>
        {token ? (
          <button style={styles.logout} onClick={handleLogout}>
            Logout
          </button>
        ) : (
          <button style={styles.login} onClick={() => navigate("/")}>
            Login
          </button>
        )}
      </div>
    </div>
  );
}

const styles = {
  navbar: {
    height: "60px",
    background: "#0f172a",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "0 20px",
    borderBottom: "1px solid #334155",
    flexShrink: 0, // 🔥 prevents layout shifting
  },

  title: {
    color: "white",
    fontSize: "18px",
    fontWeight: "600",
    margin: 0,
  },

  right: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
  },

  logout: {
    padding: "8px 14px",
    background: "#ef4444",
    border: "none",
    color: "white",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold",
  },

  login: {
    padding: "8px 14px",
    background: "#22c55e",
    border: "none",
    color: "white",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold",
  },
};
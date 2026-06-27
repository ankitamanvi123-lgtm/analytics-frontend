import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function Register() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleRegister = async () => {
    try {
      setLoading(true);
      setMessage("");

      const res = await axios.post(
        "https://analytics-backend-ypi0.onrender.com/api/auth/register",
        {
          name,
          email,
          password,
        }
      );

      setMessage("✅ Registration Successful");

      setTimeout(() => {
        navigate("/");
      }, 1000);

    } catch (err) {
      console.log(err.response?.data);
      setMessage(err.response?.data?.message || "❌ Registration Failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>

        <div style={styles.logo}>📝</div>

        <h1 style={styles.title}>Create Account</h1>

        <p style={styles.subtitle}>
          Register to start using Analytics App
        </p>

        <input
          type="text"
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={styles.input}
        />

        <input
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={styles.input}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={styles.input}
        />

        <button
          onClick={handleRegister}
          disabled={loading}
          style={styles.button}
        >
          {loading ? "Creating Account..." : "Register"}
        </button>

        {message && (
          <p
            style={{
              marginTop: 18,
              color: message.includes("✅")
                ? "#22c55e"
                : "#ef4444",
              fontWeight: "bold",
            }}
          >
            {message}
          </p>
        )}

        <p
          style={styles.link}
          onClick={() => navigate("/")}
        >
          Already have an account? Login
        </p>

      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#0f172a",
    fontFamily: "Arial, sans-serif",
  },

  card: {
    width: "430px",
    background: "#1e293b",
    padding: "40px",
    borderRadius: "22px",
    boxShadow: "0 20px 50px rgba(0,0,0,0.4)",
    textAlign: "center",
  },

  logo: {
    fontSize: "72px",
    lineHeight: "72px",
    marginBottom: "15px",
  },

  title: {
    color: "#fff",
    fontSize: "40px",
    fontWeight: "700",
    margin: "0",
  },

  subtitle: {
    color: "#cbd5e1",
    fontSize: "18px",
    marginTop: "25px",
    marginBottom: "35px",
  },

  input: {
    width: "100%",
    padding: "16px",
    marginBottom: "18px",
    borderRadius: "12px",
    border: "1px solid #475569",
    fontSize: "17px",
    outline: "none",
    boxSizing: "border-box",
  },

  button: {
    width: "100%",
    padding: "16px",
    background: "#22c55e",
    color: "white",
    border: "none",
    borderRadius: "12px",
    fontSize: "20px",
    fontWeight: "bold",
    cursor: "pointer",
  },

  link: {
    marginTop: "30px",
    color: "#60a5fa",
    cursor: "pointer",
    fontSize: "18px",
  },
};
export default function StatCard({ title, value, icon }) {
  return (
    <div style={styles.card}>
      <div style={styles.icon}>{icon}</div>
      <div>
        <h3 style={styles.title}>{title}</h3>
        <p style={styles.value}>{value}</p>
      </div>
    </div>
  );
}

const styles = {
  card: {
    background: "#1e293b",
    padding: "20px",
    borderRadius: "15px",
    display: "flex",
    alignItems: "center",
    gap: "15px",
    color: "white",
    minWidth: "200px",
  },

  icon: {
    fontSize: "28px",
  },

  title: {
    margin: 0,
    fontSize: "14px",
    color: "#94a3b8",
  },

  value: {
    margin: 0,
    fontSize: "22px",
    fontWeight: "bold",
  },
};
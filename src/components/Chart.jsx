export default function Chart({ children }) {
  return (
    <div style={styles.card}>
      {children}
    </div>
  );
}

const styles = {
  card: {
    background: "#1e293b",
    padding: "20px",
    borderRadius: "15px",
    marginTop: "20px",
    color: "white",
  },
};
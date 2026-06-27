import Layout from "../components/Layout";
import ReportChart from "../components/ReportChart";

const reportData = [
  { type: "Sales", value: 40 },
  { type: "Marketing", value: 25 },
  { type: "Finance", value: 20 },
  { type: "Operations", value: 15 },
];

export default function Reports() {
  return (
    <Layout>
      <h1 style={styles.heading}>📄 Reports Dashboard</h1>

      <div style={styles.cards}>
        <div style={styles.card}>
          <h3>Total Reports</h3>
          <h1>100</h1>
        </div>

        <div style={styles.card}>
          <h3>Completed</h3>
          <h1>82</h1>
        </div>

        <div style={styles.card}>
          <h3>Pending</h3>
          <h1>18</h1>
        </div>
      </div>

      <div style={{ marginTop: "30px" }}>
        <ReportChart data={reportData} />
      </div>
    </Layout>
  );
}

const styles = {
  heading: {
    color: "white",
    marginBottom: "20px",
  },

  cards: {
    display: "flex",
    gap: "20px",
    flexWrap: "wrap",
  },

  card: {
    flex: 1,
    minWidth: "220px",
    background: "#1e293b",
    color: "white",
    padding: "20px",
    borderRadius: "12px",
    textAlign: "center",
  },
};
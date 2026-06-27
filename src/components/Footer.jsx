export default function Footer() {
  return (
    <footer style={styles.footer}>
      <p>© 2026 Analytics Dashboard | Built with MERN Stack</p>
    </footer>
  );
}

const styles = {
  footer: {
    marginTop: "30px",
    padding: "15px",
    textAlign: "center",
    color: "#cbd5e1",
    borderTop: "1px solid #334155",
    background: "#0f172a",
  },
};
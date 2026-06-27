import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function Layout({ children }) {
  return (
    <div style={styles.container}>
      <Sidebar />

      <div style={styles.main}>
  <Navbar />

  <div style={styles.content}>
    {children}
  </div>

  <Footer />
</div>
 </div>
  );
}

const styles = {
  container: {
    display: "flex",
    height: "100vh",   // 🔥 IMPORTANT (fix alignment)
    background: "#0f172a",
    fontFamily: "Arial",
  },

  main: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    overflow: "hidden", // 🔥 prevents overflow shift
  },

  content: {
    flex: 1,            // 🔥 IMPORTANT
    padding: "20px",
    overflowY: "auto",  // 🔥 scroll fix
  },
};
import { useEffect, useState } from "react";
import axios from "axios";

import Layout from "../components/Layout";
import StatCard from "../components/StatCard";

import UserChart from "../components/UserChart";
import RevenueChart from "../components/RevenueChart";
import ReportChart from "../components/ReportChart";

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const today = new Date().toLocaleDateString();
  const currentTime = new Date().toLocaleTimeString();

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError("");

        const token = localStorage.getItem("token");

        const res = await axios.get(
          "https://analytics-backend-ypi0.onrender.com/api/dashboard/stats",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setData(res.data);
      } catch (err) {
        console.log(err);
        setError(
          err.response?.data?.message || "Failed to load analytics data"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (error) {
    return (
      <Layout>
        <h2 style={{ color: "red" }}>{error}</h2>
      </Layout>
    );
  }

  if (loading || !data) {
    return (
      <Layout>
        <h2 style={{ color: "white" }}>⏳ Loading analytics...</h2>
      </Layout>
    );
  }

  const totalUsers = data.users?.at(-1)?.count || 0;
  const totalRevenue = data.revenue?.at(-1)?.amount || 0;
  const totalReports =
    data.reports?.reduce((sum, item) => sum + item.value, 0) || 0;

  return (
    <Layout>
      {/* Welcome Section */}
      <div
        style={{
          background: "#1e293b",
          padding: "20px",
          borderRadius: "12px",
          marginBottom: "20px",
          color: "white",
        }}
      >
        <h1>👋 Welcome, Ankita!</h1>
        <p style={{ color: "#cbd5e1" }}>
          Here's your analytics dashboard overview.
        </p>

        <p>📅 Today: {today}</p>
        <p>🕒 Current Time: {currentTime}</p>
      </div>

      {/* KPI Cards */}
      <div
        style={{
          display: "flex",
          gap: "15px",
          flexWrap: "wrap",
          marginBottom: "30px",
        }}
      >
        <StatCard title="Total Users" value={totalUsers} icon="👥" />
        <StatCard title="Revenue" value={`₹${totalRevenue}`} icon="💰" />
        <StatCard title="Reports" value={totalReports} icon="📄" />
        <StatCard title="Growth" value="+12%" icon="📈" />
      </div>

      {/* Charts */}
      <div style={{ marginTop: "20px" }}>
        <UserChart data={data.users} />
        <RevenueChart data={data.revenue} />
        <ReportChart data={data.reports} />
      </div>

      {/* Recent Activity */}
      <div
        style={{
          background: "#1e293b",
          padding: "20px",
          borderRadius: "12px",
          marginTop: "30px",
          color: "white",
        }}
      >
        <h2>📌 Recent Activity</h2>

        <ul style={{ lineHeight: "2" }}>
          <li>✅ New user registered successfully</li>
          <li>📈 Revenue statistics updated</li>
          <li>📄 Reports generated successfully</li>
          <li>👥 Users list synchronized with database</li>
        </ul>
      </div>
    </Layout>
  );
}
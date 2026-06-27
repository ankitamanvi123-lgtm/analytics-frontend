import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

export default function UserChart({ data }) {
  return (
    <div style={{ background: "#1e293b", padding: 20, borderRadius: 15, marginTop: 20 }}>
      <h3 style={{ color: "white" }}>User Growth</h3>

      <ResponsiveContainer width="100%" height={250}>
        <LineChart data={data}>
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="count" stroke="#3b82f6" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
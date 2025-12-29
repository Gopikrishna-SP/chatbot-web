import React, { useEffect, useState } from "react";
import { fetchWithAuth, logout } from "../api/Auth";

const Dashboard = () => {
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await fetchWithAuth("/api/super/banks");
        setMessage(JSON.stringify(data, null, 2));
      } catch (err) {
        console.error("Failed to fetch protected data:", err);
      }
    };

    fetchData();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Dashboard</h1>
      <button onClick={logout}>Logout</button>

      <h2>Protected Data:</h2>
      <pre>{message}</pre>
    </div>
  );
};

export default Dashboard;

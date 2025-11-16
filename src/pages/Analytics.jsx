import { useEffect, useState } from "react";
import AppLayout from "../layout/AppLayout";

export default function Analytics() {
  const [total, setTotal] = useState(0);
  const [high, setHigh] = useState(0);
  const [medium, setMedium] = useState(0);
  const [low, setLow] = useState(0);
  const [resolved, setResolved] = useState(0);

  useEffect(() => {
    fetch("http://localhost:5000/api/queries/all")
      .then((r) => r.json())
      .then((data) => {
        console.log("Analytics API Response:", data);

        let q = [];

        if (Array.isArray(data)) {
          q = data;
        } else if (data.success && Array.isArray(data.queries)) {
          q = data.queries;
        }

        setTotal(q.length);
        setHigh(q.filter((i) => i.priority === "High").length);
        setMedium(q.filter((i) => i.priority === "Medium").length);
        setLow(q.filter((i) => i.priority === "Low").length);
        setResolved(q.filter((i) => i.status === "Resolved").length);
      })
      .catch((err) => console.log("Analytics Fetch Error:", err));
  }, []);

  return (
    <AppLayout>
      <div className="p-6">
        <h2 className="text-2xl font-semibold mb-6">📊 Analytics</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="p-6 bg-white shadow rounded-xl">
            <p className="text-gray-500">Total Queries</p>
            <p className="text-3xl font-bold">{total}</p>
          </div>

          <div className="p-6 bg-white shadow rounded-xl">
            <p className="text-gray-500">High Priority</p>
            <p className="text-3xl font-bold text-red-600">{high}</p>
          </div>

          <div className="p-6 bg-white shadow rounded-xl">
            <p className="text-gray-500">Medium Priority</p>
            <p className="text-3xl font-bold text-yellow-600">{medium}</p>
          </div>

          <div className="p-6 bg-white shadow rounded-xl">
            <p className="text-gray-500">Low Priority</p>
            <p className="text-3xl font-bold text-green-600">{low}</p>
          </div>

          <div className="p-6 bg-white shadow rounded-xl">
            <p className="text-gray-500">Resolved Queries</p>
            <p className="text-3xl font-bold text-blue-600">{resolved}</p>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}

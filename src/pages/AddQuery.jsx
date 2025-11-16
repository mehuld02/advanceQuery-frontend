import { useState } from "react";
import AppLayout from "../layout/AppLayout";

export default function AddQuery() {
  const [form, setForm] = useState({
    customerName: "",
    message: "",
    category: "",
    priority: "",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:5000/api/queries/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (data.success) {
        alert("Query Added Successfully!");
        setForm({
          customerName: "",
          message: "",
          category: "",
          priority: "",
        });
      } else {
        alert("Error adding query.");
      }
    } catch (err) {
      alert("Backend Error: " + err.message);
    }
  };

  return (
    <AppLayout>
      <div className="max-w-3xl mx-auto mt-10 bg-white/20 backdrop-blur-xl border border-white/30 shadow-2xl p-8 rounded-2xl">
        <h2 className="text-3xl font-semibold mb-6 text-white flex items-center gap-2">
          ➕ Add New Query
        </h2>

        <form onSubmit={handleSubmit} className="grid gap-5">
          <input
            name="customerName"
            placeholder="Customer Name"
            className="p-4 rounded-xl bg-white/80 focus:bg-white border border-gray-300 outline-none text-gray-800"
            value={form.customerName}
            onChange={handleChange}
          />

          <textarea
            name="message"
            placeholder="Query Message"
            rows="4"
            className="p-4 rounded-xl bg-white/80 focus:bg-white border border-gray-300 outline-none text-gray-800"
            value={form.message}
            onChange={handleChange}
          ></textarea>

          <select
            name="category"
            className="p-4 rounded-xl bg-white/80 focus:bg-white border border-gray-300 outline-none text-gray-800"
            value={form.category}
            onChange={handleChange}
          >
            <option>Select Category</option>
            <option>Question</option>
            <option>Request</option>
            <option>Complaint</option>
          </select>

          <select
            name="priority"
            className="p-4 rounded-xl bg-white/80 focus:bg-white border border-gray-300 outline-none text-gray-800"
            value={form.priority}
            onChange={handleChange}
          >
            <option>Select Priority</option>
            <option>High</option>
            <option>Medium</option>
            <option>Low</option>
          </select>

          <button
            type="submit"
            className="bg-gradient-to-r to-purple-600 hover:opacity-90 py-3 rounded-xl text-white font-semibold transition"
          >
            Add Query
          </button>
        </form>
      </div>
    </AppLayout>
  );
}

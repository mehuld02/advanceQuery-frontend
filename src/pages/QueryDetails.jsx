import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import AppLayout from "../layout/AppLayout";

export default function QueryDetails() {
  const { id } = useParams();

  const [query, setQuery] = useState(null);
  const [reply, setReply] = useState("");

  useEffect(() => {
    if (!id) return;

    fetch(`http://localhost:5000/api/queries/${id}`)
      .then((r) => r.json())
      .then((data) => {
        if (data.success) setQuery(data.query);
      })
      .catch(console.error);
  }, [id]);

  const sendReply = async () => {
    if (!reply.trim()) return alert("Reply cannot be empty");

    const res = await fetch(`http://localhost:5000/api/queries/${id}/reply`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        message: reply,
        repliedBy: "Support Agent",
      }),
    });

    const data = await res.json();

    if (data.success) {
      alert("Reply sent");
      setReply("");
      setQuery(data.data);
    }
  };

  if (!query)
    return (
      <AppLayout>
        <div className="p-6 text-center text-gray-500">Loading...</div>
      </AppLayout>
    );

  return (
    <AppLayout>
      <div className="p-6">
        <div className="bg-white p-6 rounded-xl shadow mb-6">
          <h2 className="text-2xl font-semibold mb-2">{query.customerName}</h2>
          <p className="text-gray-700 mb-4">{query.message}</p>

          <div className="flex gap-4 text-sm text-gray-600">
            <span>
              <strong>Category:</strong> {query.category}
            </span>
            <span>
              <strong>Priority:</strong> {query.priority}
            </span>
            <span>
              <strong>Status:</strong> {query.status}
            </span>
          </div>
        </div>

        <h3 className="text-xl font-semibold mb-3">Replies</h3>

        <div className="space-y-3 mb-6">
          {query.replies?.length === 0 && (
            <p className="text-gray-500">No replies yet</p>
          )}

          {query.replies?.map((r, index) => (
            <div
              key={index}
              className="bg-blue-50 p-4 rounded-xl border border-blue-200"
            >
              <p className="text-gray-800 mb-1">{r.message}</p>
              <p className="text-xs text-gray-500">
                By {r.repliedBy} • {new Date(r.createdAt).toLocaleString()}
              </p>
            </div>
          ))}
        </div>

        <div className="bg-white p-4 rounded-xl shadow">
          <textarea
            value={reply}
            onChange={(e) => setReply(e.target.value)}
            placeholder="Type your reply here…"
            rows="3"
            className="w-full p-3 border rounded-lg"
          ></textarea>

          <button
            onClick={sendReply}
            className="mt-3 bg-blue-600 text-white py-2 px-5 rounded-lg hover:bg-blue-700"
          >
            Send Reply
          </button>
        </div>
      </div>
    </AppLayout>
  );
}

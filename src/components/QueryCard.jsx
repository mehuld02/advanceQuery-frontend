import { Link } from "react-router-dom";

export default function QueryCard({ q }) {
  const getPriorityColor = (p) => {
    if (p === "High") return "bg-red-100 text-red-700";
    if (p === "Medium") return "bg-yellow-100 text-yellow-700";
    return "bg-green-100 text-green-700";
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition border">
      <div className="flex justify-between">
        <h3 className="text-lg font-semibold">{q.customerName}</h3>

        <span
          className={`px-3 py-1 rounded-full text-sm ${getPriorityColor(
            q.priority
          )}`}
        >
          {q.priority}
        </span>
      </div>

      <p className="mt-2 text-gray-700">{q.message}</p>

      <p className="mt-3 text-sm text-gray-500">
        Type: <b>{q.category}</b> • Status: <b>{q.status}</b>
      </p>

      <Link
        to={`/query/${q._id}`}
        className="mt-4 inline-block bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700"
      >
        View Details
      </Link>
    </div>
  );
}

import { useEffect, useState } from "react";
import QueryCard from "../components/QueryCard";
import AppLayout from "../layout/AppLayout";

export default function Inbox() {
  const [queries, setQueries] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/queries/all")
      .then((res) => res.json())
      .then((data) => {
        console.log("INBOX DATA:", data);
        setQueries(data);
      })
      .catch((err) => console.error("FETCH ERROR:", err));
  }, []);

  return (
    <AppLayout>
      <div className="mt-4">
        {" "}
       
        <div className="bg-white p-6 rounded-xl shadow mb-6 flex justify-between items-center">
          <h2 className="text-2xl font-semibold flex items-center gap-2">
            📥 Inbox
          </h2>
          <p className="text-gray-600 text-lg">Total: {queries.length}</p>
        </div>

        <div className="space-y-6">
          {queries.length > 0 ? (
            queries.map((q) => <QueryCard key={q._id} q={q} />)
          ) : (
            <p className="text-gray-500 text-lg text-center py-10">
              No queries available.
            </p>
          )}
        </div>
      </div>
    </AppLayout>
  );
}

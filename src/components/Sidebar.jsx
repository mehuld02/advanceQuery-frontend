import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <div className="w-64 h-full fixed left-0 top-0 bg-white shadow-md p-6 flex flex-col gap-10">
      <div className="flex items-center gap-3">
        <img src="/image.png" className="w-10 h-10 rounded-lg" />
        <h2 className="text-xl font-bold leading-tight text-gray-800 ">
          U A Q M
          <div className="text-xs text-gray-500">Unified Audience Manager</div>
        </h2>
      </div>

      <nav className="flex flex-col gap-8 mt-6 text-lg text-gray-700 font-medium">
        <Link
          to="/inbox"
          className="flex items-center gap-3 hover:text-blue-600"
        >
          📥 Inbox
        </Link>

        <Link
          to="/add"
          className="flex items-center gap-3 hover:text-green-600"
        >
          ➕ Add Query
        </Link>

        <Link
          to="/analytics"
          className="flex items-center gap-3 hover:text-purple-600"
        >
          📊 Analytics
        </Link>
      </nav>
    </div>
  );
}

export default function Header() {
  return (
    <div className="fixed top-0 left-64 w-[calc(100%-16rem)] h-20 flex justify-between items-center px-8 bg-white shadow z-50">
      <h1 className="text-2xl font-bold">Audience Query Manager</h1>

      <div className="flex items-center gap-4">
        <input
          type="text"
          placeholder="Search..."
          className="px-4 py-2 border rounded-xl w-72 bg-gray-50 focus:outline-none"
        />

        <button className="relative">
          <span className="material-icons text-gray-600 text-2xl cursor-pointer">
            notifications
          </span>
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full px-1">
            3
          </span>
        </button>

        <img
          src="https://randomuser.me/api/portraits/men/46.jpg"
          className="w-12 h-12 rounded-full border"
          alt="profile"
        />
      </div>
    </div>
  );
}

import Sidebar from "../components/Sidebar";
import Header from "../components/Header";

export default function AppLayout({ children }) {
  return (
    <div className="min-h-screen flex bg-gradient-to-br from-indigo-500 via-purple-500 to-fuchsia-500">
      <Sidebar />

      <div className="flex-1 min-h-screen ml-64 pt-24 px-6 ">
        <Header />
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
}

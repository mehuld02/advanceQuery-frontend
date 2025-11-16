import { BrowserRouter, Routes, Route } from "react-router-dom";
import QueryDetails from "./pages/QueryDetails";

import Inbox from "./pages/Inbox";
import AddQuery from "./pages/AddQuery";
import Analytics from "./pages/Analytics";

export default function App() {
  return (
    <BrowserRouter>
      <div className="flex">
        <div className="flex-1">
          <Routes>
            <Route path="/" element={<Inbox />} />
            <Route path="/inbox" element={<Inbox />} />
            <Route path="/add" element={<AddQuery />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/query/:id" element={<QueryDetails />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

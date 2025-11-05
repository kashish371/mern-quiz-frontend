import React, { useState } from "react";
import Quiz from "./Quiz";
import AdminPanel from "./AdminPanel";

const App = () => {
  const [view, setView] = useState("user"); // "user" or "admin"

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="flex justify-center space-x-4 mb-6">
        <button 
          onClick={() => setView("user")} 
          className={`px-4 py-2 rounded ${view==="user" ? "bg-blue-500 text-white":"bg-white shadow"}`}>
          User Panel
        </button>
        <button 
          onClick={() => setView("admin")} 
          className={`px-4 py-2 rounded ${view==="admin" ? "bg-green-500 text-white":"bg-white shadow"}`}>
          Admin Panel
        </button>
      </div>

      {view === "user" ? <Quiz /> : <AdminPanel />}
    </div>
  );
};

export default App;

import { useState } from "react";
import Login from "./components/Login";
import Register from "./components/Register";
import Dashboard from "./components/Dashboard";

export default function App() {
  const [page, setPage] = useState("login");
  const token = localStorage.getItem("token");

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      {!token && page === "login" && <Login setPage={setPage} />}
      {!token && page === "register" && <Register setPage={setPage} />}
      {token && <Dashboard setPage={setPage} />}
    </div>
  );
}

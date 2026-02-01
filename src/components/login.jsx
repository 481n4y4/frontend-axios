import { useState } from "react";
import { login } from "../api/axios";

export default function Login({ setPage }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      const res = await login(email, password);
      localStorage.setItem("token", res.token);
      setPage("dashboard");
    } catch (err) {
      alert("Login gagal", err);
    }
  };

  return (
    <div className="bg-white p-8 rounded-xl shadow w-80">
      <h2 className="text-2xl font-bold mb-4 text-center">Login</h2>

      <input
        onChange={(e) => setEmail(e.target.value)}
        className="w-full border p-2 rounded mb-3"
        placeholder="Email"
      />

      <input
        type="password"
        onChange={(e) => setPassword(e.target.value)}
        className="w-full border p-2 rounded mb-4"
        placeholder="Password"
      />

      <button
        onClick={handleLogin}
        className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
      >
        Login
      </button>
    </div>
  );
}

import { login } from "../api/axios";

export default function Login({ setPage }) {
  let email, password;
  const handleLogin = async () => {
    const res = await login(email, password);
    localStorage.setItem("token", res.token);
    setPage("dashboard");
  };

  return (
    <div className="bg-white p-8 rounded-xl shadow w-80">
      <h2 className="text-2xl font-bold mb-4 text-center">Login</h2>

      <input
        onChange={(e) => (email = e.target.value)}
        className="w-full border p-2 rounded mb-3"
        placeholder="Email"
      />

      <input
        type="password"
        onChange={(e) => (password = e.target.value)}
        className="w-full border p-2 rounded mb-4"
        placeholder="Password"
      />

      <button
        onClick={handleLogin}
        className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
      >
        Login
      </button>

      <p
        onClick={() => setPage("register")}
        className="text-sm text-center mt-4 text-blue-600 cursor-pointer"
      >
        Belum punya akun? Daftar
      </p>
    </div>
  );
}

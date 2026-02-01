import { register } from "../api/axios";

export default function Register({setPage}) {
    let name, email, password

    const handleRegister = async () => {
        await register(name, email, password)
        alert('Register berhasil')
        setPage('login')
    }

    return (
        <div className="bg-white p-8 rounded-xl shadow w-80">
      <h2 className="text-2xl font-bold mb-4 text-center">Register</h2>

      <input
        onChange={(e) => (name = e.target.value)}
        className="w-full border p-2 rounded mb-3"
        placeholder="Nama"
      />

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
        onClick={handleRegister}
        className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700"
      >
        Daftar
      </button>

      <p
        onClick={() => setPage("login")}
        className="text-sm text-center mt-4 text-blue-600 cursor-pointer"
      >
        Sudah punya akun? Login
      </p>
    </div>
    )
}
import { create } from "../api/axios";

export default function ProductForm() {
    let name, desc, stock ,price

    const handleSubmit = async () => {
        await create({name, desc, stock ,price})
        window.location.reload()
    }

    return (
    <div className="mb-6">
      <h3 className="font-semibold mb-2">Tambah Produk</h3>

      <div className="flex gap-2">
        <input
          onChange={(e) => (name = e.target.value)}
          className="border p-2 rounded w-full"
          placeholder="Nama produk"
        />

        <input
          onChange={(e) => (desc = e.target.value)}
          className="border p-2 rounded w-full"
          placeholder="Deskripsi"
        />
        <input
          onChange={(e) => (stock = e.target.value)}
          className="border p-2 rounded w-full"
          placeholder="Stok"
        />
        <input
          onChange={(e) => (price = e.target.value)}
          className="border p-2 rounded w-full"
          placeholder="Harga"
        />

        <button
          onClick={handleSubmit}
          className="bg-blue-600 text-white px-4 rounded hover:bg-blue-700"
        >
          Tambah
        </button>
      </div>
    </div>
  );
}
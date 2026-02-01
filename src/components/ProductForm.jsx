import { create } from "../api/axios";
import { useState } from "react";

export default function ProductForm() {
  const [nama_barang, setNamaBarang] = useState("");
  const [deskripsi, setDeskripsi] = useState("");
  const [stok, setStok] = useState("");
  const [harga, setHarga] = useState("");

  const handleSubmit = async () => {
    await create({
      nama_barang,
      deskripsi,
      stok,
      harga,
    });

    setNamaBarang("");
    setDeskripsi("");
    setStok("");
    setHarga("");
    
    onSuccess();
  };

  return (
    <div className="mb-6">
      <h3 className="font-semibold mb-2">Tambah Produk</h3>

      <div className="grid grid-cols-2 gap-2">
        <input
          value={nama_barang}
          onChange={(e) => setNamaBarang(e.target.value)}
          className="border p-2 rounded"
          placeholder="Nama Barang"
        />

        <input
          value={stok}
          onChange={(e) => setStok(e.target.value)}
          className="border p-2 rounded"
          placeholder="Stok"
          type="number"
        />

        <input
          value={harga}
          onChange={(e) => setHarga(e.target.value)}
          className="border p-2 rounded"
          placeholder="Harga"
          type="number"
        />

        <input
          value={deskripsi}
          onChange={(e) => setDeskripsi(e.target.value)}
          className="border p-2 rounded col-span-2"
          placeholder="Deskripsi"
        />
      </div>

      <button
        onClick={handleSubmit}
        className="mt-3 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
      >
        Simpan
      </button>
    </div>
  );
}

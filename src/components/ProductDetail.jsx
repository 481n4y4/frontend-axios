import { useEffect, useState } from "react";
import { getProductById, update } from "../api/axios";

export default function ProductDetail({ id, onBack }) {
  const [product, setProduct] = useState(null);
  const [isEdit, setIsEdit] = useState(false);

  const [form, setForm] = useState({
    nama_barang: "",
    deskripsi: "",
    stok: "",
    harga: "",
  });

  useEffect(() => {
    if (id) {
      loadDetail();
    }
  }, [id]);

  const loadDetail = async () => {
    const res = await getProductById(id);
    const barang = res.data; // 🔥 ambil isi object data

    setProduct(barang);
    setForm({
      nama_barang: barang.nama_barang,
      deskripsi: barang.deskripsi,
      stok: barang.stok,
      harga: barang.harga,
    });
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  console.log(product);

  const handleEdit = () => {
    setForm({
      nama_barang: product.nama_barang,
      deskripsi: product.deskripsi,
      stok: product.stok,
      harga: product.harga,
    });
    setIsEdit(true);
  };

  const handleUpdate = async () => {
    await update(id, form);
    setIsEdit(false);
    loadDetail(); // refresh detail
  };

  if (!product) return <p>Loading...</p>;

  return (
    <div className="bg-white p-6 rounded shadow w-full max-w-lg">
      <h2 className="text-xl font-bold mb-4">Detail Barang</h2>

      {!isEdit ? (
        <>
          <p>
            <b>Nama:</b> {product.nama_barang}
          </p>
          <p>
            <b>Deskripsi:</b> {product.deskripsi}
          </p>
          <p>
            <b>Stok:</b> {product.stok}
          </p>
          <p>
            <b>Harga:</b> {product.harga}
          </p>

          <div className="flex gap-2 mt-4">
            <button
              onClick={handleEdit}
              className="bg-yellow-500 text-white px-4 py-2 rounded"
            >
              Edit
            </button>

            <button
              onClick={onBack}
              className="bg-gray-500 text-white px-4 py-2 rounded"
            >
              Kembali
            </button>
          </div>
        </>
      ) : (
        <>
          <input
            name="nama_barang"
            value={form.nama_barang}
            onChange={handleChange}
            className="border p-2 rounded w-full mb-2"
            placeholder="Nama Barang"
          />

          <input
            name="deskripsi"
            value={form.deskripsi}
            onChange={handleChange}
            className="border p-2 rounded w-full mb-2"
            placeholder="Deskripsi"
          />

          <input
            name="stok"
            type="number"
            value={form.stok}
            onChange={handleChange}
            className="border p-2 rounded w-full mb-2"
            placeholder="Stok"
          />

          <input
            name="harga"
            type="number"
            value={form.harga}
            onChange={handleChange}
            className="border p-2 rounded w-full mb-4"
            placeholder="Harga"
          />

          <div className="flex gap-2">
            <button
              onClick={handleUpdate}
              className="bg-blue-600 text-white px-4 py-2 rounded"
            >
              Simpan
            </button>

            <button
              onClick={() => setIsEdit(false)}
              className="bg-gray-500 text-white px-4 py-2 rounded"
            >
              Batal
            </button>
          </div>
        </>
      )}
    </div>
  );
}

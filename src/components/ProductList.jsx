export default function ProductList({ products, onDelete, onDetail }) {
  return (
    <div>
      <h3 className="font-semibold mb-2">Daftar Produk</h3>

      <table className="w-full border">
        <thead className="bg-gray-100">
          <tr>
            <th className="border p-2">Nama</th>
            <th className="border p-2">Deskripsi</th>
            <th className="border p-2">Stok</th>
            <th className="border p-2">Harga</th>
            <th className="border p-2">Aksi</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr key={p.id_barang} className="border">
              <td className="border p-2">{p.nama_barang}</td>
              <td className="border p-2">{p.deskripsi}</td>
              <td className="border p-2">{p.stok}</td>
              <td className="border p-2">{p.harga}</td>
              <td className="border p-2 text-center flex gap-1">
                <button
                  onClick={() => onDetail(p.id_barang)}
                  className="bg-blue-500 text-white px-3 py-1 rounded"
                >
                  Detail
                </button>
                <button
                  onClick={() => onDelete(p.id_barang)}
                  className="bg-red-500 text-white px-3 py-1 rounded"
                >
                  Hapus
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

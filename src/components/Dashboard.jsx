import { useEffect, useState } from "react";
import { getProducts } from "../api/axios";
import ProductForm from "./ProductForm";
import ProductList from "./ProductList";
import ProductDetail from "./ProductDetail";

export default function Dashboard({ setPage }) {
  const [products, setProducts] = useState([]);
  const [view, setView] = useState("list"); // list | detail
  const [selectedId, setSelectedId] = useState(null);

  const logout = () => {
    localStorage.removeItem("token");
    setPage("login");
  };

  const loadData = async () => {
    const data = await getProducts();
    setProducts(data);
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <div className="w-full max-w-4xl bg-white rounded-xl shadow p-6">
      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold">Dashboard Produk</h2>
        <button
          onClick={logout}
          className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
        >
          Logout
        </button>
      </div>

      {/* CONTENT */}
      {view === "list" && (
        <>
          <ProductForm onSuccess={loadData} />
          <ProductList
            products={products}
            onDelete={loadData}
            onDetail={(id) => {
              setSelectedId(id);
              setView("detail");
            }}
          />
        </>
      )}

      {view === "detail" && (
        <ProductDetail
          id={selectedId}
          onBack={() => setView("list")}
        />
      )}
    </div>
    
  );
  
}

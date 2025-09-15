import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import Filters from "../components/Filters";
import ProductCard from "../components/ProductCard";
import CartDrawer from "../components/CartDrawer";
import ProductModal from "../components/ProductModal";
import { fetchProducts } from "../api/fakeApi";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState("new");
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [modalId, setModalId] = useState(null);

  useEffect(() => {
    fetchProducts().then(setProducts);
  }, []);

  const categories = Array.from(new Set(products.map((p) => p.category)));

  let filtered = products.filter(
    (p) =>
      (!category || p.category === category) &&
      (search === "" || p.title.toLowerCase().includes(search.toLowerCase()))
  );
  if (sort === "low") filtered = filtered.slice().sort((a, b) => a.price - b.price);
  else if (sort === "high") filtered = filtered.slice().sort((a, b) => b.price - a.price);
  else if (sort === "rating") filtered = filtered.slice().sort((a, b) => b.rating - a.rating);

  function addToCart(id) {
    setCart((prev) => {
      const found = prev.find((item) => item.id === id);
      if (found) {
        return prev.map((item) =>
          item.id === id ? { ...item, qty: item.qty + 1 } : item
        );
      } else {
        const prod = products.find((p) => p.id === id);
        return [...prev, { ...prod, qty: 1 }];
      }
    });
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Header
        onOpenCart={() => setCartOpen(true)}
        cartCount={cart.reduce((sum, item) => sum + item.qty, 0)}
        onSearch={setSearch}
        searchValue={search}
      />
      {/* Filter Bar */}
      <div className="max-w-6xl mx-auto px-4 mt-8 mb-6">
        <div className="flex flex-wrap gap-3 justify-center">
          <button
            className={`filter-btn px-5 py-2 rounded-full border-2 font-semibold transition-all duration-200 ${category === '' ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white text-indigo-600 border-indigo-600 hover:bg-indigo-50'}`}
            onClick={() => setCategory("")}
          >
            All Products
          </button>
          {categories.map((c) => (
            <button
              key={c}
              className={`filter-btn px-5 py-2 rounded-full border-2 font-semibold transition-all duration-200 ${category === c ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white text-indigo-600 border-indigo-600 hover:bg-indigo-50'}`}
              onClick={() => setCategory(c)}
            >
              {c} Wear
            </button>
          ))}
          <select
            className="ml-4 px-4 py-2 rounded-full border-2 border-indigo-200 bg-white text-indigo-700 font-semibold focus:outline-none"
            value={sort}
            onChange={e => setSort(e.target.value)}
          >
            <option value="new">Newest</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>
      </div>
      {/* Product Grid */}
      <div className="max-w-6xl mx-auto px-4 pb-12">
        <div className="product-grid grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {filtered.length === 0 ? (
            <div className="col-span-full text-center text-slate-500">No products found.</div>
          ) : (
            filtered.map((p) => (
              <ProductCard key={p.id} p={p} onOpen={setModalId} onAddToCart={addToCart} />
            ))
          )}
        </div>
      </div>
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} cartItems={cart} />
      {modalId && (
        <ProductModal
          id={modalId}
          onClose={() => setModalId(null)}
        />
      )}
    </div>
  );
}

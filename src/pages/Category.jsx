import React, { useEffect, useState } from "react";

export default function CasualPage() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");

  // Récupérer les catégories au chargement
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await fetch("https://fakestoreapi.com/products/categories");
        const data = await res.json();
        setCategories(data);
      } catch (error) {
        console.error("Erreur récupération catégories", error);
      }
    };
    fetchCategories();
  }, []);

  // Récupérer les produits selon catégorie sélectionnée
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const url = selectedCategory
          ? `https://fakestoreapi.com/products/category/${selectedCategory}`
          : "https://fakestoreapi.com/products/";
        const res = await fetch(url);
        const data = await res.json();
        setProducts(data);
      } catch (error) {
        console.error("Erreur récupération produits", error);
      }
    };
    fetchProducts();
  }, [selectedCategory]);

  return (
    <div className="bg-gray-50 min-h-screen p-6">
      <div className="flex space-x-8">
        {/* Barre latérale catégories */}
        <aside className="w-64 bg-white shadow rounded-lg p-6">
          <h2 className="text-lg font-semibold mb-6">Catégories</h2>
          <button
            className={`block w-full text-left px-3 py-2 mb-2 rounded ${
              selectedCategory === "" ? "bg-gray-300 font-semibold" : "hover:bg-gray-200"
            }`}
            onClick={() => setSelectedCategory("")}
          >
            Toutes les catégories
          </button>
          {categories.map(cat => (
            <button
              key={cat}
              className={`block w-full text-left px-3 py-2 mb-2 rounded ${
                selectedCategory === cat ? "bg-gray-300 font-semibold" : "hover:bg-gray-200"
              }`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </aside>

        {/* Section principale - produits */}
        <section className="flex-1">
          <header className="text-sm text-gray-500 mb-4">
            Home &gt; <span className="font-medium text-black">Casual</span>
          </header>
          <h1 className="text-2xl font-bold mb-6">Casual</h1>
          <div className="grid grid-cols-3 gap-8">
            {products.map(p => (
              <div key={p.id} className="bg-white p-4 rounded-lg shadow hover:shadow-lg transition">
                <img src={p.image} alt={p.title} className="h-44 mx-auto object-contain mb-3" />
                <div className="text-lg font-medium mb-1 truncate">{p.title}</div>
                <div className="text-xl font-bold">${p.price}</div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

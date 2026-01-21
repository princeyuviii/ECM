import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

export default function Product() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get("https://api.escuelajs.co/api/v1/products");
        setProducts(res.data);
      } catch (err) {
        setError("Failed to load products");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <div className="min-h-screen bg-linear-to-br from-gray-100 to-gray-200">
      {/* Header */}
      <header className="sticky top-0 z-20 bg-white border-b">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <h1 className="text-3xl sm:text-4xl font-bold text-indigo-600 text-center">
            Products
          </h1>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        {loading && (
          <p className="text-2xl text-center text-orange-700 animate-pulse">
            Loading products...
          </p>
        )}

        {error && (
          <p className="text-lg text-center text-red-600 font-medium">
            {error}
          </p>
        )}

        {!loading && !error && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {products.map((p) => {
              const imageUrl =
                p.images?.length > 0
                  ? p.images[0]
                  : "https://picsum.photos/400/300";

              return (
                <div
                  key={p.id}
                  className="bg-white rounded-xl overflow-hidden
                             shadow-sm hover:shadow-lg
                             transition-all duration-200
                             hover:-translate-y-1"
                >
                  {/* Image */}
                  <div className="h-44 bg-gray-100 overflow-hidden">
                    <img
                      src={imageUrl}
                      alt={p.title}
                      className="h-full w-full object-cover
                                 transition-transform duration-300
                                 hover:scale-105"
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = "https://picsum.photos/400/300";
                      }}
                    />
                  </div>

                  {/* Content */}
                  <div className="p-4">
                    <h3 className="font-semibold text-sm text-gray-800 truncate">
                      {p.title}
                    </h3>

                    <p className="text-xs text-gray-500 mt-1 uppercase tracking-wide">
                      {p.category?.name}
                    </p>

                    <p className="mt-2 text-lg font-bold text-indigo-600">
                      ₹ {p.price}
                    </p>

                    <Link to={`/productDetails/${p.id}`}>
                      <button
                        className="mt-4 w-full bg-indigo-600
                                   hover:bg-indigo-700
                                   text-white text-sm font-medium
                                   py-2 rounded-lg
                                   transition-colors"
                      >
                        Buy Now
                      </button>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}

import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="min-h-screen bg-linear-to-br from-gray-100 to-gray-200">
      {/* HERO SECTION */}
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          {/* Text */}
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
              Discover Products That{" "}
              <span className="text-indigo-600">Match Your Style</span>
            </h1>
            <p className="mt-4 text-gray-600 text-lg">
              Shop electronics, fashion, lifestyle essentials and more — curated
              for everyday needs.
            </p>

            <div className="mt-6 flex gap-4">
              <Link to="/products">
                <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg text-sm font-medium transition">
                  Shop Now
                </button>
              </Link>

              <Link to="/products">
                <button className="border border-gray-300 hover:border-gray-400 px-6 py-3 rounded-lg text-sm font-medium transition">
                  Explore Deals
                </button>
              </Link>
            </div>
          </div>

          {/* Image */}
          <div className="hidden md:block">
            <img
              src="https://picsum.photos/600/400"
              alt="Shopping"
              className="rounded-xl shadow-lg"
            />
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="max-w-7xl mx-auto px-6 py-14">
        <h2 className="text-2xl font-bold text-gray-800 mb-8 text-center">
          Shop by Category
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6">
          {[
            "Electronics",
            "Clothes",
            "Accessories",
            "Fitness",
            "Lifestyle",
          ].map((cat) => (
            <div
              key={cat}
              className="bg-white rounded-xl p-6 text-center shadow-sm hover:shadow-md transition"
            >
              <div className="h-16 w-16 mx-auto mb-4 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold">
                {cat[0]}
              </div>
              <p className="text-sm font-medium text-gray-700">{cat}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURED PRODUCTS TEASER */}
      <section className="bg-white py-14">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold text-gray-800">
              Featured Products
            </h2>
            <Link
              to="/products"
              className="text-indigo-600 hover:underline text-sm font-medium"
            >
              View all →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="bg-gray-50 rounded-xl p-4 shadow-sm hover:shadow-md transition"
              >
                <img
                  src={`https://picsum.photos/400/300?random=${i}`}
                  alt="Product"
                  className="h-40 w-full object-cover rounded-lg"
                />
                <h3 className="mt-3 text-sm font-semibold text-gray-800 truncate">
                  Featured Product {i}
                </h3>
                <p className="text-gray-500 text-xs">Best Seller</p>
                <p className="mt-1 font-bold text-indigo-600">₹ 999</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TRUST BADGES */}
      <section className="max-w-7xl mx-auto px-6 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
          {[
            { title: "Secure Payments", desc: "100% protected checkout" },
            { title: "Fast Delivery", desc: "Quick shipping nationwide" },
            { title: "Quality Products", desc: "Verified & trusted brands" },
          ].map((item) => (
            <div key={item.title} className="bg-white rounded-xl p-6 shadow-sm">
              <h3 className="font-semibold text-gray-800">{item.title}</h3>
              <p className="text-sm text-gray-500 mt-2">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-gray-900 text-gray-300 py-10">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h3 className="text-lg font-semibold text-white">MiniShop</h3>
          <p className="text-sm mt-2">
            © {new Date().getFullYear()} MiniShop. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

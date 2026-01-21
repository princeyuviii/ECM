import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchProduct() {
      try {
        const res = await axios.get(
          `https://api.escuelajs.co/api/v1/products/${id}`,
        );
        setProduct(res.data);
      } catch (err) {
        setError("Failed to load product");
      } finally {
        setLoading(false);
      }
    }

    fetchProduct();
  }, [id]);

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center text-3xl text-orange-700 animate-pulse">
        Loading product...
      </div>
    );

  if (error)
    return (
      <div className="min-h-screen flex items-center justify-center text-xl text-red-600">
        {error}
      </div>
    );

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <div className="max-w-7xl mx-auto bg-white rounded-2xl shadow-lg p-6 md:p-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* LEFT: IMAGE SECTION */}
          <div>
            <div className="bg-gray-100 rounded-xl overflow-hidden">
              <img
                src={product.images?.[0]}
                alt={product.title}
                className="w-full h-105 object-cover transition-transform duration-300 hover:scale-105"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = "https://picsum.photos/600/500";
                }}
              />
            </div>

            {/* Thumbnail placeholders */}
            <div className="flex gap-3 mt-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="w-20 h-20 bg-gray-200 rounded-lg" />
              ))}
            </div>
          </div>

          {/* RIGHT: PRODUCT INFO */}
          <div className="flex flex-col">
            {/* Category */}
            <span className="text-xs uppercase tracking-wider text-indigo-600 font-semibold">
              {product.category?.name}
            </span>

            {/* Title */}
            <h1 className="mt-2 text-3xl font-bold text-gray-900 leading-snug">
              {product.title}
            </h1>

            {/* Ratings */}
            <div className="flex items-center gap-2 mt-3">
              <div className="flex text-yellow-400">★ ★ ★ ★ ☆</div>
              <span className="text-sm text-gray-500">(128 ratings)</span>
            </div>

            {/* Price */}
            <div className="mt-6">
              <span className="text-4xl font-bold text-indigo-600">
                ₹ {product.price}
              </span>
              <span className="ml-3 text-lg text-gray-400 line-through">
                ₹ {product.price + 500}
              </span>
              <span className="ml-3 text-green-600 font-semibold">20% OFF</span>
            </div>

            {/* Stock */}
            <p className="mt-2 text-green-700 font-medium">
              In stock · Ready to ship
            </p>

            {/* Description */}
            <p className="mt-6 text-gray-700 leading-relaxed">
              {product.description}
            </p>

            {/* Actions */}
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <button
                className="flex-1 bg-indigo-600 text-white py-4 rounded-xl
                           font-semibold hover:bg-indigo-700 transition"
              >
                Add to Cart
              </button>

              <button
                className="flex-1 border-2 border-indigo-600 text-indigo-600
                           py-4 rounded-xl font-semibold hover:bg-indigo-50 transition"
              >
                Buy Now
              </button>
            </div>

            {/* Trust badges */}
            <div className="mt-8 grid grid-cols-2 gap-4 text-sm text-gray-600">
              <p>✔ Free delivery</p>
              <p>✔ 7-day return policy</p>
              <p>✔ Secure payment</p>
              <p>✔ Original product</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

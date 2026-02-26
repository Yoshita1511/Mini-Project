"use client";

import { useState, useEffect } from "react";
import {
  ArrowLeft,
  Star,
  MapPin,
  Plus,
  ShoppingBag,
  Package,
} from "lucide-react";
import { useCartStore } from "../../../stores/cartStore";

export default function VendorPage({ params }) {
  const [vendor, setVendor] = useState(null);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const addItem = useCartStore((state) => state.addItem);
  const itemCount = useCartStore((state) => state.getItemCount());

  useEffect(() => {
    fetchVendorAndProducts();
  }, [params.id]);

  const fetchVendorAndProducts = async () => {
    try {
      const [vendorRes, productsRes] = await Promise.all([
        fetch(`/api/vendors/${params.id}`),
        fetch(`/api/products?vendor_id=${params.id}`),
      ]);

      if (!vendorRes.ok) throw new Error("Vendor not found");
      if (!productsRes.ok) throw new Error("Failed to fetch products");

      const vendorData = await vendorRes.json();
      const productsData = await productsRes.json();

      setVendor(vendorData);
      setProducts(productsData);
    } catch (err) {
      console.error(err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = (product) => {
    addItem(product, vendor);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-[#121212] flex items-center justify-center">
        <Package size={48} className="text-blue-600 animate-pulse" />
      </div>
    );
  }

  if (error || !vendor) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-[#121212] flex items-center justify-center p-6">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Vendor Not Found
          </h2>
          <a href="/browse" className="text-blue-600 hover:underline">
            ← Back to Browse
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-900 dark:to-gray-800">
      {/* Header */}
      <div className="bg-white dark:bg-[#1E1E1E] shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between mb-6">
            <a
              href="/browse"
              className="flex items-center space-x-2 text-gray-600 dark:text-gray-400 hover:text-blue-600 transition-all"
            >
              <ArrowLeft size={20} />
              <span className="font-medium">Back to Browse</span>
            </a>
            <a
              href="/checkout"
              className="relative px-6 py-3 bg-blue-600 text-white rounded-2xl font-bold hover:bg-blue-700 transition-all shadow-lg flex items-center space-x-2"
            >
              <ShoppingBag size={24} />
              {itemCount > 0 && (
                <span className="absolute -top-2 -right-2 w-7 h-7 bg-red-500 text-white text-sm font-bold rounded-full flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </a>
          </div>

          {/* Vendor Header */}
          <div className="flex items-start space-x-6">
            {vendor.image_url ? (
              <img
                src={vendor.image_url}
                alt={vendor.name}
                className="w-32 h-32 rounded-3xl object-cover shadow-xl"
              />
            ) : (
              <div className="w-32 h-32 rounded-3xl bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center">
                <Package size={48} className="text-white" />
              </div>
            )}

            <div className="flex-1">
              <div className="flex items-center space-x-3 mb-2">
                <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
                  {vendor.name}
                </h1>
                <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 rounded-full text-sm font-bold">
                  {vendor.category}
                </span>
              </div>

              <p className="text-gray-600 dark:text-gray-400 mb-4">
                {vendor.description || "No description available"}
              </p>

              <div className="flex items-center space-x-6">
                <div className="flex items-center space-x-1">
                  <Star size={20} className="text-yellow-500 fill-yellow-500" />
                  <span className="font-bold text-gray-900 dark:text-white text-lg">
                    {parseFloat(vendor.rating || 0).toFixed(1)}
                  </span>
                </div>

                <div className="flex items-center space-x-2 text-gray-600 dark:text-gray-400">
                  <MapPin size={20} />
                  <span>{vendor.address}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
          Menu
        </h2>

        {products.length === 0 ? (
          <div className="bg-white dark:bg-[#1E1E1E] rounded-3xl shadow-xl p-12 text-center">
            <Package size={64} className="text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600 dark:text-gray-400 text-xl">
              No products available yet
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <div
                key={product.id}
                className="bg-white dark:bg-[#1E1E1E] rounded-3xl shadow-xl overflow-hidden hover:shadow-2xl transition-all"
              >
                {/* Product Image */}
                <div className="relative h-48 bg-gradient-to-br from-orange-400 to-pink-500">
                  {product.image_url ? (
                    <img
                      src={product.image_url}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <Package size={48} className="text-white opacity-50" />
                    </div>
                  )}
                </div>

                {/* Product Info */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                    {product.name}
                  </h3>

                  {product.description && (
                    <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">
                      {product.description}
                    </p>
                  )}

                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-green-600 dark:text-green-400">
                      ${parseFloat(product.price).toFixed(2)}
                    </span>

                    <button
                      onClick={() => handleAddToCart(product)}
                      className="px-4 py-2 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg flex items-center space-x-2"
                    >
                      <Plus size={20} />
                      <span>Add</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

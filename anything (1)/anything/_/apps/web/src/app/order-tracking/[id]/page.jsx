"use client";

import { useState, useEffect, useCallback } from "react";
import {
  Package,
  CheckCircle,
  Clock,
  Truck,
  MapPin,
  ChefHat,
  ThumbsUp,
  X,
} from "lucide-react";
import { APIProvider, Map, Marker } from "@vis.gl/react-google-maps";

const ORDER_STATUSES = [
  { key: "pending", label: "Order Placed", icon: Clock, color: "blue" },
  { key: "accepted", label: "Accepted", icon: ThumbsUp, color: "green" },
  { key: "preparing", label: "Preparing", icon: ChefHat, color: "orange" },
  {
    key: "out_for_delivery",
    label: "Out for Delivery",
    icon: Truck,
    color: "purple",
  },
  { key: "delivered", label: "Delivered", icon: CheckCircle, color: "green" },
];

export default function OrderTrackingPage({ params }) {
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchOrder = useCallback(async () => {
    try {
      const response = await fetch(`/api/orders/${params.id}`);
      if (!response.ok) {
        throw new Error("Order not found");
      }
      const data = await response.json();
      setOrder(data);
    } catch (err) {
      console.error(err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [params.id]);

  useEffect(() => {
    fetchOrder();
    // Poll for updates every 10 seconds
    const interval = setInterval(fetchOrder, 10000);
    return () => clearInterval(interval);
  }, [fetchOrder]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-[#121212] flex items-center justify-center">
        <div className="text-center">
          <Package
            size={48}
            className="text-blue-600 animate-pulse mx-auto mb-4"
          />
          <p className="text-gray-600 dark:text-gray-400">
            Loading order details...
          </p>
        </div>
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-[#121212] flex items-center justify-center p-6">
        <div className="bg-white dark:bg-[#1E1E1E] rounded-3xl shadow-xl p-8 max-w-md text-center">
          <div className="w-16 h-16 bg-red-100 dark:bg-red-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <X size={32} className="text-red-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            Order Not Found
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            We couldn't find the order you're looking for.
          </p>
          <a
            href="/"
            className="inline-block px-6 py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-all"
          >
            Back to Home
          </a>
        </div>
      </div>
    );
  }

  const currentStatusIndex = ORDER_STATUSES.findIndex(
    (s) => s.key === order.status,
  );
  const isCancelled = order.status === "cancelled";

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-900 dark:to-gray-800 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 rounded-2xl mb-4">
            <Package size={32} className="text-white" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
            Track Your Order
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Order #{order.id} •{" "}
            {new Date(order.created_at).toLocaleDateString()}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column - Order Status */}
          <div className="space-y-6">
            {/* Status Timeline */}
            <div className="bg-white dark:bg-[#1E1E1E] rounded-3xl shadow-xl p-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                Order Status
              </h2>

              {isCancelled ? (
                <div className="bg-red-50 dark:bg-red-900/20 border-2 border-red-200 dark:border-red-800 rounded-2xl p-6 text-center">
                  <X size={48} className="text-red-600 mx-auto mb-3" />
                  <p className="text-xl font-bold text-red-900 dark:text-red-300">
                    Order Cancelled
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {ORDER_STATUSES.map((statusItem, index) => {
                    const Icon = statusItem.icon;
                    const isCompleted = index <= currentStatusIndex;
                    const isCurrent = index === currentStatusIndex;

                    return (
                      <div key={statusItem.key} className="flex items-start">
                        <div className="flex flex-col items-center mr-4">
                          <div
                            className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${
                              isCompleted
                                ? `bg-${statusItem.color}-600 text-white shadow-lg`
                                : "bg-gray-200 dark:bg-gray-700 text-gray-400"
                            } ${isCurrent ? "ring-4 ring-blue-200 dark:ring-blue-900" : ""}`}
                          >
                            <Icon size={20} />
                          </div>
                          {index < ORDER_STATUSES.length - 1 && (
                            <div
                              className={`w-1 h-12 mt-2 rounded ${
                                isCompleted
                                  ? "bg-green-600"
                                  : "bg-gray-200 dark:bg-gray-700"
                              }`}
                            />
                          )}
                        </div>
                        <div className="flex-1 pt-2">
                          <h3
                            className={`font-bold ${
                              isCompleted
                                ? "text-gray-900 dark:text-white"
                                : "text-gray-400 dark:text-gray-600"
                            }`}
                          >
                            {statusItem.label}
                          </h3>
                          {isCurrent && (
                            <p className="text-sm text-blue-600 dark:text-blue-400 mt-1">
                              Current status
                            </p>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Order Details */}
            <div className="bg-white dark:bg-[#1E1E1E] rounded-3xl shadow-xl p-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                Order Details
              </h2>

              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <MapPin
                    size={20}
                    className="text-gray-400 mt-1 flex-shrink-0"
                  />
                  <div>
                    <p className="text-sm font-bold text-gray-500 dark:text-gray-400">
                      Customer
                    </p>
                    <p className="text-gray-900 dark:text-white font-medium">
                      {order.customer_name}
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Package
                    size={20}
                    className="text-gray-400 mt-1 flex-shrink-0"
                  />
                  <div>
                    <p className="text-sm font-bold text-gray-500 dark:text-gray-400">
                      Total Amount
                    </p>
                    <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                      ${parseFloat(order.total_amount).toFixed(2)}
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Clock
                    size={20}
                    className="text-gray-400 mt-1 flex-shrink-0"
                  />
                  <div>
                    <p className="text-sm font-bold text-gray-500 dark:text-gray-400">
                      Order Time
                    </p>
                    <p className="text-gray-900 dark:text-white">
                      {new Date(order.created_at).toLocaleString()}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Vendor Info */}
            {order.vendor_name && (
              <div className="bg-white dark:bg-[#1E1E1E] rounded-3xl shadow-xl p-8">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                  Vendor Information
                </h2>
                <div className="flex items-center space-x-4">
                  {order.vendor_image && (
                    <img
                      src={order.vendor_image}
                      alt={order.vendor_name}
                      className="w-16 h-16 rounded-2xl object-cover"
                    />
                  )}
                  <div>
                    <h3 className="font-bold text-gray-900 dark:text-white text-lg">
                      {order.vendor_name}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 text-sm">
                      {order.vendor_address}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Right Column - Map */}
          {order.vendor_lat && order.vendor_lng && (
            <div className="bg-white dark:bg-[#1E1E1E] rounded-3xl shadow-xl overflow-hidden">
              <div className="p-6">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                  Delivery Tracking
                </h2>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  {order.delivery_lat && order.delivery_lng
                    ? "Track your order from vendor to delivery location"
                    : "Vendor location"}
                </p>
              </div>

              <div className="h-[500px]">
                <APIProvider
                  apiKey={process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY}
                >
                  <Map
                    defaultCenter={{
                      lat: order.vendor_lat,
                      lng: order.vendor_lng,
                    }}
                    defaultZoom={13}
                    mapId="order-tracking-map"
                    gestureHandling="greedy"
                    disableDefaultUI={false}
                  >
                    {/* Vendor Marker */}
                    <Marker
                      position={{
                        lat: order.vendor_lat,
                        lng: order.vendor_lng,
                      }}
                      title={order.vendor_name}
                    />

                    {/* Delivery Marker */}
                    {order.delivery_lat && order.delivery_lng && (
                      <Marker
                        position={{
                          lat: parseFloat(order.delivery_lat),
                          lng: parseFloat(order.delivery_lng),
                        }}
                        title="Delivery Location"
                      />
                    )}
                  </Map>
                </APIProvider>
              </div>
            </div>
          )}
        </div>

        {/* Auto-refresh indicator */}
        <div className="mt-8 text-center">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            🔄 Auto-refreshing every 10 seconds
          </p>
        </div>
      </div>
    </div>
  );
}

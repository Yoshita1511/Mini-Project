"use client";

import { useState, useEffect, useCallback } from "react";
import {
  Package,
  Clock,
  CheckCircle,
  TrendingUp,
  DollarSign,
  ChevronRight,
} from "lucide-react";

const STATUS_BUTTONS = [
  {
    value: "pending",
    label: "Accept Order",
    nextStatus: "accepted",
    color: "green",
  },
  {
    value: "accepted",
    label: "Start Preparing",
    nextStatus: "preparing",
    color: "orange",
  },
  {
    value: "preparing",
    label: "Send for Delivery",
    nextStatus: "out_for_delivery",
    color: "purple",
  },
  {
    value: "out_for_delivery",
    label: "Mark Delivered",
    nextStatus: "delivered",
    color: "green",
  },
];

export default function VendorDashboardPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [updatingOrder, setUpdatingOrder] = useState(null);

  const fetchOrders = useCallback(async () => {
    try {
      const params = new URLSearchParams();
      if (selectedStatus !== "all") {
        params.append("status", selectedStatus);
      }

      const response = await fetch(`/api/orders?${params}`);
      if (!response.ok) {
        throw new Error("Failed to fetch orders");
      }
      const data = await response.json();
      setOrders(data);
    } catch (err) {
      console.error(err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [selectedStatus]);

  useEffect(() => {
    fetchOrders();
    const interval = setInterval(fetchOrders, 15000);
    return () => clearInterval(interval);
  }, [fetchOrders]);

  const updateOrderStatus = useCallback(
    async (orderId, newStatus) => {
      setUpdatingOrder(orderId);
      try {
        const response = await fetch(`/api/orders/${orderId}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ status: newStatus }),
        });

        if (!response.ok) {
          throw new Error("Failed to update order");
        }

        await fetchOrders();
      } catch (err) {
        console.error(err);
        setError(err.message);
      } finally {
        setUpdatingOrder(null);
      }
    },
    [fetchOrders],
  );

  const stats = {
    total: orders.length,
    pending: orders.filter((o) => o.status === "pending").length,
    active: orders.filter((o) =>
      ["accepted", "preparing", "out_for_delivery"].includes(o.status),
    ).length,
    completed: orders.filter((o) => o.status === "delivered").length,
    revenue: orders.reduce(
      (sum, o) => sum + parseFloat(o.total_amount || 0),
      0,
    ),
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-[#121212] flex items-center justify-center">
        <Package size={48} className="text-blue-600 animate-pulse" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#121212] py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
            Vendor Dashboard
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Manage your orders and track performance
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
          <div className="bg-white dark:bg-[#1E1E1E] rounded-2xl p-6 shadow-lg">
            <div className="flex items-center justify-between mb-2">
              <Package size={24} className="text-blue-600" />
              <span className="text-3xl font-bold text-gray-900 dark:text-white">
                {stats.total}
              </span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Total Orders
            </p>
          </div>

          <div className="bg-white dark:bg-[#1E1E1E] rounded-2xl p-6 shadow-lg">
            <div className="flex items-center justify-between mb-2">
              <Clock size={24} className="text-orange-600" />
              <span className="text-3xl font-bold text-gray-900 dark:text-white">
                {stats.pending}
              </span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">Pending</p>
          </div>

          <div className="bg-white dark:bg-[#1E1E1E] rounded-2xl p-6 shadow-lg">
            <div className="flex items-center justify-between mb-2">
              <TrendingUp size={24} className="text-purple-600" />
              <span className="text-3xl font-bold text-gray-900 dark:text-white">
                {stats.active}
              </span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">Active</p>
          </div>

          <div className="bg-white dark:bg-[#1E1E1E] rounded-2xl p-6 shadow-lg">
            <div className="flex items-center justify-between mb-2">
              <CheckCircle size={24} className="text-green-600" />
              <span className="text-3xl font-bold text-gray-900 dark:text-white">
                {stats.completed}
              </span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Completed
            </p>
          </div>

          <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-2xl p-6 shadow-lg">
            <div className="flex items-center justify-between mb-2">
              <DollarSign size={24} className="text-white" />
              <span className="text-3xl font-bold text-white">
                ${stats.revenue.toFixed(0)}
              </span>
            </div>
            <p className="text-sm text-green-100">Total Revenue</p>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="bg-white dark:bg-[#1E1E1E] rounded-2xl p-2 mb-6 shadow-lg inline-flex space-x-2">
          {[
            "all",
            "pending",
            "accepted",
            "preparing",
            "out_for_delivery",
            "delivered",
          ].map((status) => (
            <button
              key={status}
              onClick={() => setSelectedStatus(status)}
              className={`px-4 py-2 rounded-xl font-medium transition-all ${
                selectedStatus === status
                  ? "bg-blue-600 text-white"
                  : "text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800"
              }`}
            >
              {status.charAt(0).toUpperCase() +
                status.slice(1).replace("_", " ")}
            </button>
          ))}
        </div>

        {/* Orders List */}
        {error && (
          <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-2xl p-4 mb-6">
            <p className="text-red-800 dark:text-red-300">{error}</p>
          </div>
        )}

        <div className="space-y-4">
          {orders.length === 0 ? (
            <div className="bg-white dark:bg-[#1E1E1E] rounded-2xl p-12 text-center shadow-lg">
              <Package size={48} className="text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600 dark:text-gray-400">
                No orders found
              </p>
            </div>
          ) : (
            orders.map((order) => {
              const statusButton = STATUS_BUTTONS.find(
                (btn) => btn.value === order.status,
              );

              return (
                <div
                  key={order.id}
                  className="bg-white dark:bg-[#1E1E1E] rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                          Order #{order.id}
                        </h3>
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-bold ${
                            order.status === "pending"
                              ? "bg-orange-100 text-orange-800"
                              : order.status === "accepted"
                                ? "bg-green-100 text-green-800"
                                : order.status === "preparing"
                                  ? "bg-blue-100 text-blue-800"
                                  : order.status === "out_for_delivery"
                                    ? "bg-purple-100 text-purple-800"
                                    : "bg-gray-100 text-gray-800"
                          }`}
                        >
                          {order.status.replace("_", " ").toUpperCase()}
                        </span>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                        <div>
                          <p className="text-gray-500 dark:text-gray-400">
                            Customer
                          </p>
                          <p className="font-medium text-gray-900 dark:text-white">
                            {order.customer_name}
                          </p>
                        </div>
                        <div>
                          <p className="text-gray-500 dark:text-gray-400">
                            Vendor
                          </p>
                          <p className="font-medium text-gray-900 dark:text-white">
                            {order.vendor_name || "N/A"}
                          </p>
                        </div>
                        <div>
                          <p className="text-gray-500 dark:text-gray-400">
                            Amount
                          </p>
                          <p className="font-bold text-green-600 dark:text-green-400">
                            ${parseFloat(order.total_amount).toFixed(2)}
                          </p>
                        </div>
                      </div>

                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                        {new Date(order.created_at).toLocaleString()}
                      </p>
                    </div>

                    <div className="flex items-center space-x-3 ml-6">
                      {statusButton && order.status !== "delivered" && (
                        <button
                          onClick={() =>
                            updateOrderStatus(order.id, statusButton.nextStatus)
                          }
                          disabled={updatingOrder === order.id}
                          className={`px-6 py-3 bg-${statusButton.color}-600 text-white rounded-xl font-bold hover:bg-${statusButton.color}-700 transition-all disabled:opacity-50 flex items-center space-x-2 shadow-lg`}
                        >
                          <span>
                            {updatingOrder === order.id
                              ? "Updating..."
                              : statusButton.label}
                          </span>
                          <ChevronRight size={18} />
                        </button>
                      )}

                      <a
                        href={`/order-tracking/${order.id}`}
                        className="px-4 py-3 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-xl font-medium hover:bg-gray-300 dark:hover:bg-gray-600 transition-all"
                      >
                        View Details
                      </a>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}

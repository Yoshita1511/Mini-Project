import { useState } from "react";
import {
  Store,
  Map as MapIcon,
  BarChart3,
  Settings,
  User,
  LayoutGrid,
  UserPlus,
  Package,
  ShoppingBag,
} from "lucide-react";

export default function SidebarNavigation() {
  const [activeItem, setActiveItem] = useState("map");

  const navigationItems = [
    { id: "dashboard", icon: LayoutGrid, label: "Dashboard" },
    { id: "browse", icon: ShoppingBag, label: "Browse", href: "/browse" },
    { id: "map", icon: MapIcon, label: "Map View" },
    { id: "vendors", icon: Store, label: "Vendors" },
    {
      id: "register",
      icon: UserPlus,
      label: "Register Vendor",
      href: "/vendor-registration",
    },
    {
      id: "orders",
      icon: Package,
      label: "Vendor Dashboard",
      href: "/vendor-dashboard",
    },
    { id: "analytics", icon: BarChart3, label: "Impact" },
    { id: "profile", icon: User, label: "Profile" },
  ];

  return (
    <div className="w-20 bg-white dark:bg-[#1E1E1E] flex flex-col h-full border-r border-gray-200 dark:border-gray-800">
      <div className="flex flex-col items-center pt-6">
        <div className="mb-8 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-2xl">
          <Store size={28} className="text-blue-600 dark:text-blue-400" />
        </div>

        <div className="flex flex-col space-y-4">
          {navigationItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeItem === item.id;

            return (
              <a
                key={item.id}
                href={item.href || "#"}
                onClick={(e) => {
                  if (!item.href) {
                    e.preventDefault();
                    setActiveItem(item.id);
                  }
                }}
                className={`w-12 h-12 flex items-center justify-center rounded-xl transition-all duration-200 ${
                  isActive
                    ? "bg-blue-600 text-white shadow-lg shadow-blue-200 dark:shadow-none"
                    : "text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-gray-600"
                }`}
                title={item.label}
              >
                <Icon size={22} />
              </a>
            );
          })}
        </div>
      </div>

      <div className="mt-auto pb-6 flex flex-col items-center">
        <button className="w-12 h-12 flex items-center justify-center rounded-xl text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 transition-all duration-200">
          <Settings size={22} />
        </button>
      </div>
    </div>
  );
}

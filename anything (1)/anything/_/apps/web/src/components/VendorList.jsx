import { useQuery } from "@tanstack/react-query";
import { Search, MapPin, Star, Filter } from "lucide-react";
import { useState } from "react";

export default function VendorList({
  selectedVendor,
  setSelectedVendor,
  setShowVendorList,
}) {
  const [searchTerm, setSearchTerm] = useState("");

  const { data: vendors, isLoading } = useQuery({
    queryKey: ["vendors", searchTerm],
    queryFn: async () => {
      const res = await fetch(`/api/vendors?search=${searchTerm}`);
      if (!res.ok) throw new Error("Failed to fetch vendors");
      return res.json();
    },
  });

  const handleVendorClick = (vendor) => {
    setSelectedVendor(vendor);
    if (window.innerWidth < 1024) {
      setShowVendorList(false);
    }
  };

  return (
    <div className="h-full bg-white dark:bg-[#121212] flex flex-col">
      <div className="p-4 space-y-4">
        <div className="flex items-center space-x-2">
          <div className="flex-1 relative">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              size={16}
            />
            <input
              type="text"
              placeholder="Filter vendors..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-gray-50 dark:bg-[#1E1E1E] border-none rounded-xl py-2 pl-10 pr-4 text-sm focus:ring-2 focus:ring-blue-500/20"
            />
          </div>
          <button className="p-2 bg-gray-50 dark:bg-[#1E1E1E] rounded-xl text-gray-500">
            <Filter size={18} />
          </button>
        </div>

        <div className="flex space-x-2 overflow-x-auto pb-2 scrollbar-hide">
          {["All", "Street Food", "Florist", "Bakery", "Crafts"].map((cat) => (
            <button
              key={cat}
              className="px-4 py-1.5 bg-gray-50 dark:bg-[#1E1E1E] text-gray-600 dark:text-gray-300 rounded-full text-xs font-medium whitespace-nowrap hover:bg-blue-50 hover:text-blue-600 transition-colors"
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {isLoading
          ? Array(5)
              .fill(0)
              .map((_, i) => (
                <div
                  key={i}
                  className="h-32 bg-gray-50 dark:bg-[#1E1E1E] rounded-2xl animate-pulse"
                />
              ))
          : vendors?.map((vendor) => (
              <button
                key={vendor.id}
                onClick={() => handleVendorClick(vendor)}
                className={`w-full text-left p-4 rounded-2xl border transition-all duration-200 ${
                  selectedVendor?.id === vendor.id
                    ? "border-blue-600 bg-blue-50/50 dark:bg-blue-900/10"
                    : "border-gray-100 dark:border-gray-800 hover:border-blue-200 dark:hover:border-blue-900/30"
                }`}
              >
                <div className="flex space-x-4">
                  <img
                    src={vendor.image_url}
                    alt={vendor.name}
                    className="w-20 h-20 rounded-xl object-cover"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600 bg-blue-50 dark:bg-blue-900/20 px-2 py-0.5 rounded">
                        {vendor.category}
                      </span>
                      <div className="flex items-center text-xs font-bold text-gray-900 dark:text-white">
                        <Star
                          size={12}
                          className="text-yellow-400 fill-yellow-400 mr-1"
                        />
                        {vendor.rating}
                      </div>
                    </div>
                    <h3 className="font-bold text-gray-900 dark:text-white truncate">
                      {vendor.name}
                    </h3>
                    <p className="text-xs text-gray-500 dark:text-gray-400 flex items-center mt-1">
                      <MapPin size={12} className="mr-1" />
                      {vendor.address}
                    </p>
                  </div>
                </div>
              </button>
            ))}
      </div>
    </div>
  );
}

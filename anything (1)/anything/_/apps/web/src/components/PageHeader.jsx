import { ChevronLeft, Menu, Search, Bell } from "lucide-react";

export default function PageHeader({
  selectedVendor,
  showVendorList,
  setShowVendorList,
}) {
  const handleBack = () => {
    if (!showVendorList && selectedVendor) {
      setShowVendorList(true);
    }
  };

  return (
    <div className="h-20 bg-white dark:bg-[#121212] flex items-center justify-between px-6 border-b border-gray-100 dark:border-gray-800">
      <div className="flex items-center space-x-4">
        <button
          onClick={handleBack}
          className={`lg:hidden p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors ${!showVendorList && selectedVendor ? "block" : "hidden"}`}
        >
          <ChevronLeft size={20} className="text-gray-600 dark:text-gray-300" />
        </button>

        <div className="hidden lg:flex items-center space-x-2">
          <h1 className="text-xl font-bold text-gray-900 dark:text-white">
            Local Vendor Platform
          </h1>
        </div>
      </div>

      <div className="flex-1 max-w-xl mx-8 hidden md:block">
        <div className="relative">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            size={18}
          />
          <input
            type="text"
            placeholder="Search vendors, products or categories..."
            className="w-full bg-gray-50 dark:bg-[#1E1E1E] border-none rounded-xl py-2.5 pl-10 pr-4 text-sm focus:ring-2 focus:ring-blue-500/20"
          />
        </div>
      </div>

      <div className="flex items-center space-x-4">
        <button className="p-2.5 bg-gray-50 dark:bg-[#1E1E1E] text-gray-500 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
          <Bell size={20} />
        </button>
        <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white font-bold text-sm">
          JD
        </div>
      </div>
    </div>
  );
}

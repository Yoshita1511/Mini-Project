import { APIProvider, Map, Marker } from "@vis.gl/react-google-maps";
import {
  Star,
  MapPin,
  Phone,
  Info,
  ShoppingBag,
  Plus,
  Minus,
  Crosshair,
} from "lucide-react";
import { useRef } from "react";

export default function VendorDetails({ selectedVendor, setShowVendorList }) {
  const mapRef = useRef(null);

  if (!selectedVendor) {
    return (
      <div className="h-full flex items-center justify-center bg-gray-50 dark:bg-[#121212] p-8">
        <div className="max-w-md text-center">
          <div className="w-20 h-20 bg-blue-50 dark:bg-blue-900/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <ShoppingBag
              size={40}
              className="text-blue-600 dark:text-blue-400"
            />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            Select a Vendor
          </h2>
          <p className="text-gray-500 dark:text-gray-400">
            Browse the map or list to discover local vendors and their products.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full bg-white dark:bg-[#121212] overflow-y-auto">
      <div className="relative h-64 sm:h-80">
        <img
          src={selectedVendor.image_url}
          alt={selectedVendor.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute bottom-6 left-6 right-6 text-white">
          <div className="flex items-center space-x-2 mb-2">
            <span className="px-2.5 py-1 bg-blue-600 rounded-lg text-xs font-bold uppercase tracking-wider">
              {selectedVendor.category}
            </span>
            <div className="flex items-center bg-white/20 backdrop-blur-md px-2.5 py-1 rounded-lg text-xs font-bold">
              <Star
                size={12}
                className="text-yellow-400 fill-yellow-400 mr-1"
              />
              {selectedVendor.rating}
            </div>
          </div>
          <h1 className="text-3xl font-bold mb-1">{selectedVendor.name}</h1>
          <p className="text-white/80 flex items-center text-sm">
            <MapPin size={14} className="mr-1" />
            {selectedVendor.address}
          </p>
        </div>
      </div>

      <div className="p-6">
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
          <div className="space-y-8">
            <section>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center">
                <Info size={20} className="mr-2 text-blue-600" />
                About
              </h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                {selectedVendor.description ||
                  "No description provided for this vendor."}
              </p>
            </section>

            <section>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
                Location
              </h3>
              <APIProvider apiKey={process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY}>
                <div className="relative h-64 rounded-2xl overflow-hidden border border-gray-100 dark:border-gray-800">
                  <Map
                    defaultCenter={{
                      lat: selectedVendor.latitude,
                      lng: selectedVendor.longitude,
                    }}
                    defaultZoom={15}
                    disableDefaultUI={true}
                    gestureHandling="greedy"
                    mapId="vendor-location-map"
                  >
                    <Marker
                      position={{
                        lat: selectedVendor.latitude,
                        lng: selectedVendor.longitude,
                      }}
                    />
                  </Map>
                </div>
              </APIProvider>
            </section>
          </div>

          <div className="space-y-8">
            <section>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center">
                <ShoppingBag size={20} className="mr-2 text-blue-600" />
                Popular Products
              </h3>
              <div className="space-y-4">
                {/* Mock products for now */}
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="flex items-center p-4 bg-gray-50 dark:bg-[#1E1E1E] rounded-2xl border border-gray-100 dark:border-gray-800 group hover:border-blue-200 dark:hover:border-blue-900/30 transition-all"
                  >
                    <div className="w-16 h-16 bg-gray-200 dark:bg-gray-700 rounded-xl mr-4" />
                    <div className="flex-1">
                      <h4 className="font-bold text-gray-900 dark:text-white">
                        Sample Product {i}
                      </h4>
                      <p className="text-sm text-gray-500">$9.99</p>
                    </div>
                    <button className="p-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-blue-600 shadow-sm hover:bg-blue-600 hover:text-white transition-all">
                      <Plus size={18} />
                    </button>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}

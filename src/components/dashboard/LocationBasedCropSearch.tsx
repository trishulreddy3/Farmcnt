import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Navigation, Search, Filter, SlidersHorizontal } from 'lucide-react';
import { collection, query, where, onSnapshot, orderBy } from 'firebase/firestore';
import { db } from '../../config/firebase';
import { useAuth } from '../../contexts/AuthContext';
import { Crop } from '../../types';
import CropCard from './CropCard';
import { getCurrentLocation, calculateDistance, formatDistance } from '../../utils/geolocation';

const LocationBasedCropSearch: React.FC = () => {
  const { currentUser } = useAuth();
  const [crops, setCrops] = useState<Crop[]>([]);
  const [loading, setLoading] = useState(true);
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [searchRadius, setSearchRadius] = useState(50); // km
  const [filteredCrops, setFilteredCrops] = useState<Crop[]>([]);
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    maxPrice: '',
    cropType: '',
    organicOnly: false,
    sortBy: 'distance' // distance, price, date
  });

  useEffect(() => {
    // Get user's current location
    const getUserLocation = async () => {
      try {
        const location = await getCurrentLocation();
        setUserLocation(location);
      } catch (error) {
        console.error('Failed to get user location:', error);
      }
    };

    getUserLocation();
  }, []);

  useEffect(() => {
    if (!currentUser) return;

    const q = query(
      collection(db, 'crops'),
      where('status', '==', 'available'),
      orderBy('createdAt', 'desc')
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const cropsData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        harvestDate: doc.data().harvestDate?.toDate() || new Date(),
        expiryDate: doc.data().expiryDate?.toDate() || new Date(),
        createdAt: doc.data().createdAt?.toDate() || new Date(),
        updatedAt: doc.data().updatedAt?.toDate() || new Date()
      })) as Crop[];
      
      setCrops(cropsData);
      setLoading(false);
    });

    return unsubscribe;
  }, [currentUser]);

  useEffect(() => {
    // Filter crops based on location and other filters
    let filtered = crops;

    // Filter by location radius
    if (userLocation) {
      filtered = filtered.filter(crop => {
        if (!crop.location.coordinates.lat || !crop.location.coordinates.lng) {
          return false;
        }
        const distance = calculateDistance(
          userLocation.lat,
          userLocation.lng,
          crop.location.coordinates.lat,
          crop.location.coordinates.lng
        );
        return distance <= searchRadius;
      });
    }

    // Filter by price
    if (filters.maxPrice) {
      filtered = filtered.filter(crop => crop.pricePerUnit <= parseFloat(filters.maxPrice));
    }

    // Filter by crop type
    if (filters.cropType) {
      filtered = filtered.filter(crop => 
        crop.cropName.toLowerCase().includes(filters.cropType.toLowerCase())
      );
    }

    // Filter by organic
    if (filters.organicOnly) {
      filtered = filtered.filter(crop => crop.isOrganic);
    }

    // Sort crops
    filtered.sort((a, b) => {
      switch (filters.sortBy) {
        case 'distance':
          if (!userLocation) return 0;
          const distanceA = calculateDistance(
            userLocation.lat,
            userLocation.lng,
            a.location.coordinates.lat,
            a.location.coordinates.lng
          );
          const distanceB = calculateDistance(
            userLocation.lat,
            userLocation.lng,
            b.location.coordinates.lat,
            b.location.coordinates.lng
          );
          return distanceA - distanceB;
        case 'price':
          return a.pricePerUnit - b.pricePerUnit;
        case 'date':
          return b.createdAt.getTime() - a.createdAt.getTime();
        default:
          return 0;
      }
    });

    setFilteredCrops(filtered);
  }, [crops, userLocation, searchRadius, filters]);

  const handleLocationUpdate = async () => {
    try {
      const location = await getCurrentLocation();
      setUserLocation(location);
    } catch (error) {
      console.error('Failed to update location:', error);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-500"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Search Header */}
      <div className="bg-white rounded-lg p-6 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">Location-Based Crop Search</h2>
            <p className="text-gray-600 text-sm">
              {userLocation 
                ? `Showing crops within ${searchRadius}km of your location`
                : 'Enable location to see nearby crops'
              }
            </p>
          </div>
          <button
            onClick={handleLocationUpdate}
            className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Navigation className="w-4 h-4" />
            <span>Update Location</span>
          </button>
        </div>

        {/* Search Radius Slider */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Search Radius: {searchRadius}km
          </label>
          <input
            type="range"
            min="5"
            max="200"
            value={searchRadius}
            onChange={(e) => setSearchRadius(parseInt(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
          />
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>5km</span>
            <span>200km</span>
          </div>
        </div>

        {/* Filters */}
        <div className="flex items-center justify-between">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center space-x-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span>Filters</span>
          </button>
          
          <div className="text-sm text-gray-600">
            {filteredCrops.length} crops found
          </div>
        </div>

        {/* Filter Panel */}
        {showFilters && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-4 pt-4 border-t border-gray-200"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Max Price per Unit
                </label>
                <input
                  type="number"
                  value={filters.maxPrice}
                  onChange={(e) => setFilters({...filters, maxPrice: e.target.value})}
                  placeholder="No limit"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Crop Type
                </label>
                <input
                  type="text"
                  value={filters.cropType}
                  onChange={(e) => setFilters({...filters, cropType: e.target.value})}
                  placeholder="e.g., Tomatoes"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Sort By
                </label>
                <select
                  value={filters.sortBy}
                  onChange={(e) => setFilters({...filters, sortBy: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                >
                  <option value="distance">Distance</option>
                  <option value="price">Price</option>
                  <option value="date">Date Added</option>
                </select>
              </div>
            </div>
            
            <div className="mt-4">
              <label className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={filters.organicOnly}
                  onChange={(e) => setFilters({...filters, organicOnly: e.target.checked})}
                  className="w-4 h-4 text-green-600 border-2 border-gray-300 rounded focus:ring-green-500"
                />
                <span className="text-sm font-medium text-gray-700">Organic Only</span>
              </label>
            </div>
          </motion.div>
        )}
      </div>

      {/* Results */}
      {!userLocation ? (
        <div className="text-center py-12">
          <MapPin className="w-16 h-16 mx-auto text-gray-400 mb-4" />
          <h3 className="text-xl font-semibold text-gray-600 mb-2">
            Location Required
          </h3>
          <p className="text-gray-500 mb-4">
            Please enable location access to see crops near you
          </p>
          <button
            onClick={handleLocationUpdate}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Enable Location
          </button>
        </div>
      ) : filteredCrops.length === 0 ? (
        <div className="text-center py-12">
          <Search className="w-16 h-16 mx-auto text-gray-400 mb-4" />
          <h3 className="text-xl font-semibold text-gray-600 mb-2">
            No crops found
          </h3>
          <p className="text-gray-500">
            Try expanding your search radius or adjusting your filters
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCrops.map((crop, index) => (
            <motion.div
              key={crop.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <CropCard 
                crop={crop} 
                userLocation={userLocation}
                showAnalytics={true}
              />
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};

export default LocationBasedCropSearch;

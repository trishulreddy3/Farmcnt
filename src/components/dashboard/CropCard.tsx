import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Calendar, Leaf, User, MessageCircle, Star, Package, Eye, Share2, Heart, Clock, TrendingUp, BarChart3, Users, Award, Shield } from 'lucide-react';
import { format } from 'date-fns';
import { Crop } from '../../types';
import FarmerDetailsModal from './FarmerDetailsModal';
import ContactFarmerModal from './ContactFarmerModal';
import CropDetailsModal from './CropDetailsModal';
import { calculateDistance, formatDistance } from '../../utils/geolocation';

interface CropCardProps {
  crop: Crop;
  userLocation?: { lat: number; lng: number };
  showAnalytics?: boolean;
}

const CropCard: React.FC<CropCardProps> = ({ crop, userLocation, showAnalytics = false }) => {
  const [showFarmerDetails, setShowFarmerDetails] = useState(false);
  const [showContactModal, setShowContactModal] = useState(false);
  const [showCropDetails, setShowCropDetails] = useState(false);
  const [isFavorited, setIsFavorited] = useState(false);
  const [showAnalyticsPanel, setShowAnalyticsPanel] = useState(false);

  const isExpiringSoon = () => {
    const daysUntilExpiry = Math.ceil((crop.expiryDate.getTime() - new Date().getTime()) / (1000 * 3600 * 24));
    return daysUntilExpiry <= 7;
  };

const getDistance = () => {
  if (!userLocation) {
    console.warn('getDistance: userLocation is missing');
    return null;
  }

  if (!crop?.location?.coordinates?.lat || !crop?.location?.coordinates?.lng) {
    console.warn('getDistance: crop coordinates are missing', crop?.location?.coordinates);
    return null;
  }

  return calculateDistance(
    userLocation.lat,
    userLocation.lng,
    crop.location.coordinates.lat,
    crop.location.coordinates.lng
  );
};


  const getMarketTrend = () => {
    // Simulate market trend data
    const trends = ['up', 'down', 'stable'];
    return trends[Math.floor(Math.random() * trends.length)];
  };

  const getCompetitionLevel = () => {
    // Simulate competition data
    const levels = ['low', 'medium', 'high'];
    return levels[Math.floor(Math.random() * levels.length)];
  };

  const getPriceVsMarket = () => {
    // Simulate price comparison
    const variations = ['-5%', '-2%', '+1%', '+3%', '+8%'];
    return variations[Math.floor(Math.random() * variations.length)];
  };

  return (
    <>
      <motion.div
        whileHover={{ y: -5 }}
        className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden border"
      >
        <div className="relative group">
          <div className="h-48 bg-gradient-to-br from-green-400 to-blue-500 flex items-center justify-center">
            <Package className="w-16 h-16 text-white opacity-80" />
          </div>
          
          {/* Action buttons overlay */}
          <div className="absolute top-3 right-3 flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <button
              onClick={() => setShowCropDetails(true)}
              className="p-2 bg-white bg-opacity-90 hover:bg-opacity-100 rounded-full shadow-sm transition-all"
              title="View Details"
            >
              <Eye className="w-4 h-4 text-gray-700" />
            </button>
            <button
              onClick={() => setIsFavorited(!isFavorited)}
              className={`p-2 rounded-full shadow-sm transition-all ${
                isFavorited 
                  ? 'bg-red-500 text-white' 
                  : 'bg-white bg-opacity-90 hover:bg-opacity-100 text-gray-700'
              }`}
              title="Add to Favorites"
            >
              <Heart className={`w-4 h-4 ${isFavorited ? 'fill-current' : ''}`} />
            </button>
            {showAnalytics && (
              <button
                onClick={() => setShowAnalyticsPanel(!showAnalyticsPanel)}
                className="p-2 bg-white bg-opacity-90 hover:bg-opacity-100 rounded-full shadow-sm transition-all"
                title="View Analytics"
              >
                <BarChart3 className="w-4 h-4 text-gray-700" />
              </button>
            )}
            <button
              className="p-2 bg-white bg-opacity-90 hover:bg-opacity-100 rounded-full shadow-sm transition-all"
              title="Share"
            >
              <Share2 className="w-4 h-4 text-gray-700" />
            </button>
          </div>
          
          {crop.isOrganic && (
            <div className="absolute top-3 left-3 bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-medium flex items-center">
              <Leaf className="w-3 h-3 mr-1" />
              Organic
            </div>
          )}
          
          {isExpiringSoon() && (
            <div className="absolute bottom-3 left-3 bg-orange-100 text-orange-800 px-2 py-1 rounded-full text-xs font-medium">
              Expiring Soon
            </div>
          )}

          {/* Crop ID Badge */}
          <div className="absolute bottom-3 right-3 bg-black bg-opacity-70 text-white px-2 py-1 rounded text-xs font-mono">
            ID: {crop.id.slice(-8)}
          </div>

          {/* Distance Badge */}
          {getDistance() && (
            <div className="absolute bottom-3 left-3 bg-blue-600 bg-opacity-90 text-white px-2 py-1 rounded text-xs font-medium flex items-center">
              <MapPin className="w-3 h-3 mr-1" />
              {formatDistance(getDistance()!)}
            </div>
          )}
        </div>

        <div className="p-6">
          <div className="mb-4">
            <h3 className="text-xl font-bold text-gray-900 mb-1">{crop.cropName}</h3>
            {crop.variety && (
              <p className="text-gray-600 text-sm">{crop.variety}</p>
            )}
          </div>

          <div className="space-y-3 mb-4">
            <div className="flex items-center text-gray-600">
              <Package className="w-4 h-4 mr-2" />
              <span className="text-sm">{crop.quantity} {crop.unit} available</span>
            </div>

            <div className="flex items-center text-gray-600">
              <MapPin className="w-4 h-4 mr-2" />
              <span className="text-sm truncate">{crop.location.address}</span>
            </div>

            <div className="flex items-center text-gray-600">
              <Calendar className="w-4 h-4 mr-2" />
              <span className="text-sm">Harvested {format(crop.harvestDate, 'MMM dd, yyyy')}</span>
            </div>

            <div className="flex items-center text-gray-600">
              <User className="w-4 h-4 mr-2" />
              <span className="text-sm">By {crop.farmerName}</span>
            </div>

            {/* Enhanced info for analytics */}
            {showAnalytics && (
              <>
                <div className="flex items-center text-gray-600">
                  <Clock className="w-4 h-4 mr-2" />
                  <span className="text-sm">Days since harvest: {Math.ceil((new Date().getTime() - crop.harvestDate.getTime()) / (1000 * 3600 * 24))}</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <TrendingUp className="w-4 h-4 mr-2" />
                  <span className="text-sm">Market trend: {getMarketTrend()}</span>
                </div>
              </>
            )}
          </div>

          <div className="flex items-center justify-between mb-4">
            <div className="text-2xl font-bold text-green-600">
              ${crop.pricePerUnit}
              <span className="text-sm text-gray-500 font-normal">/{crop.unit}</span>
            </div>
            <div className="flex items-center space-x-1 text-gray-400">
              <Star className="w-4 h-4" />
              <span className="text-sm">4.8</span>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <button
              onClick={() => setShowCropDetails(true)}
              className="flex items-center justify-center space-x-1 px-3 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm"
            >
              <Eye className="w-4 h-4" />
              <span>View</span>
            </button>

            <button
              onClick={() => setShowFarmerDetails(true)}
              className="flex items-center justify-center space-x-1 px-3 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm"
            >
              <User className="w-4 h-4" />
              <span>Farmer</span>
            </button>

            <button
              onClick={() => setShowContactModal(true)}
              className="flex items-center justify-center space-x-1 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Contact</span>
            </button>
          </div>

          {crop.description && (
            <div className="mt-4 pt-4 border-t border-gray-100">
              <p className="text-gray-600 text-sm line-clamp-2">{crop.description}</p>
            </div>
          )}

          {/* Analytics Panel */}
          {showAnalyticsPanel && showAnalytics && (
            <div className="mt-4 pt-4 border-t border-gray-100">
              <h4 className="text-sm font-semibold text-gray-900 mb-3 flex items-center">
                <BarChart3 className="w-4 h-4 mr-2" />
                Market Analytics
              </h4>
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="bg-gray-50 rounded p-2">
                  <div className="text-gray-600">Price vs Market</div>
                  <div className="font-semibold text-green-600">{getPriceVsMarket()}</div>
                </div>
                <div className="bg-gray-50 rounded p-2">
                  <div className="text-gray-600">Competition</div>
                  <div className="font-semibold text-orange-600 capitalize">{getCompetitionLevel()}</div>
                </div>
                <div className="bg-gray-50 rounded p-2">
                  <div className="text-gray-600">Market Trend</div>
                  <div className="font-semibold text-blue-600 capitalize">{getMarketTrend()}</div>
                </div>
                <div className="bg-gray-50 rounded p-2">
                  <div className="text-gray-600">Interest Level</div>
                  <div className="font-semibold text-purple-600">High</div>
                </div>
              </div>
            </div>
          )}
        </div>
      </motion.div>

      {showFarmerDetails && (
        <FarmerDetailsModal
          farmerId={crop.farmerId}
          farmerName={crop.farmerName}
          onClose={() => setShowFarmerDetails(false)}
        />
      )}

      {showContactModal && (
        <ContactFarmerModal
          crop={crop}
          onClose={() => setShowContactModal(false)}
        />
      )}

      {showCropDetails && (
        <CropDetailsModal
          crop={crop}
          onClose={() => setShowCropDetails(false)}
        />
      )}
    </>
  );
};

export default CropCard;
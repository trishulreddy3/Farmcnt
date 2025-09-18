import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MapPin, Calendar, Leaf, User, Package, Star, Clock, Shield, Award, Phone, Mail, MessageCircle } from 'lucide-react';
import { format } from 'date-fns';
import { Crop } from '../../types';

interface CropDetailsModalProps {
  crop: Crop;
  onClose: () => void;
}

const CropDetailsModal: React.FC<CropDetailsModalProps> = ({ crop, onClose }) => {
  const isExpiringSoon = () => {
    const daysUntilExpiry = Math.ceil((crop.expiryDate.getTime() - new Date().getTime()) / (1000 * 3600 * 24));
    return daysUntilExpiry <= 7;
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available': return 'bg-green-100 text-green-800';
      case 'reserved': return 'bg-yellow-100 text-yellow-800';
      case 'sold': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-green-100 rounded-lg">
                <Package className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900">Crop Details</h2>
                <p className="text-sm text-gray-500">ID: {crop.id}</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <X className="w-5 h-5 text-gray-500" />
            </button>
          </div>

          <div className="p-6">
            {/* Crop Images */}
            <div className="mb-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {crop.images && crop.images.length > 0 ? (
                  crop.images.map((image, index) => (
                    <div key={index} className="relative">
                      <img
                        src={image}
                        alt={`${crop.cropName} ${index + 1}`}
                        className="w-full h-48 object-cover rounded-lg"
                      />
                    </div>
                  ))
                ) : (
                  <div className="col-span-2 h-48 bg-gradient-to-br from-green-400 to-blue-500 rounded-lg flex items-center justify-center">
                    <Package className="w-16 h-16 text-white opacity-80" />
                  </div>
                )}
              </div>
            </div>

            {/* Main Info */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Left Column - Main Details */}
              <div className="lg:col-span-2 space-y-6">
                {/* Title and Status */}
                <div className="flex items-start justify-between">
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">{crop.cropName}</h1>
                    {crop.variety && (
                      <p className="text-lg text-gray-600 mb-3">{crop.variety}</p>
                    )}
                    <div className="flex items-center space-x-3">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(crop.status)}`}>
                        {crop.status.charAt(0).toUpperCase() + crop.status.slice(1)}
                      </span>
                      {crop.isOrganic && (
                        <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium flex items-center">
                          <Leaf className="w-4 h-4 mr-1" />
                          Organic
                        </span>
                      )}
                      {isExpiringSoon() && (
                        <span className="bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm font-medium">
                          Expiring Soon
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Description */}
                {crop.description && (
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Description</h3>
                    <p className="text-gray-600 leading-relaxed">{crop.description}</p>
                  </div>
                )}

                {/* Key Details */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="flex items-center space-x-2 mb-2">
                      <Package className="w-5 h-5 text-gray-600" />
                      <h4 className="font-semibold text-gray-900">Quantity Available</h4>
                    </div>
                    <p className="text-2xl font-bold text-green-600">{crop.quantity} {crop.unit}</p>
                  </div>

                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="flex items-center space-x-2 mb-2">
                      <Calendar className="w-5 h-5 text-gray-600" />
                      <h4 className="font-semibold text-gray-900">Harvest Date</h4>
                    </div>
                    <p className="text-lg font-semibold text-gray-700">{format(crop.harvestDate, 'MMM dd, yyyy')}</p>
                  </div>

                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="flex items-center space-x-2 mb-2">
                      <Clock className="w-5 h-5 text-gray-600" />
                      <h4 className="font-semibold text-gray-900">Expiry Date</h4>
                    </div>
                    <p className="text-lg font-semibold text-gray-700">{format(crop.expiryDate, 'MMM dd, yyyy')}</p>
                  </div>

                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="flex items-center space-x-2 mb-2">
                      <MapPin className="w-5 h-5 text-gray-600" />
                      <h4 className="font-semibold text-gray-900">Location</h4>
                    </div>
                    <p className="text-sm text-gray-700">{crop.location.address}</p>
                  </div>
                </div>

                {/* Certifications */}
                {crop.certifications && crop.certifications.length > 0 && (
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">Certifications</h3>
                    <div className="flex flex-wrap gap-2">
                      {crop.certifications.map((cert, index) => (
                        <span
                          key={index}
                          className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium flex items-center"
                        >
                          <Award className="w-4 h-4 mr-1" />
                          {cert}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Right Column - Pricing and Farmer Info */}
              <div className="space-y-6">
                {/* Pricing */}
                <div className="bg-green-50 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Pricing</h3>
                  <div className="text-center">
                    <div className="text-4xl font-bold text-green-600 mb-2">
                      ${crop.pricePerUnit}
                    </div>
                    <div className="text-gray-600 mb-4">per {crop.unit}</div>
                    <div className="text-sm text-gray-500">
                      Total Value: ${(crop.quantity * crop.pricePerUnit).toLocaleString()}
                    </div>
                  </div>
                </div>

                {/* Farmer Information */}
                <div className="bg-white border border-gray-200 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Farmer Information</h3>
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-blue-500 rounded-full flex items-center justify-center">
                      <User className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">{crop.farmerName}</h4>
                      <div className="flex items-center space-x-1 text-gray-500">
                        <Star className="w-4 h-4 fill-current text-yellow-400" />
                        <span className="text-sm">4.8 (127 reviews)</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center space-x-2 text-gray-600">
                      <MapPin className="w-4 h-4" />
                      <span className="text-sm">{crop.location.address}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-gray-600">
                      <Shield className="w-4 h-4" />
                      <span className="text-sm">Verified Farmer</span>
                    </div>
                  </div>

                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <button className="w-full flex items-center justify-center space-x-2 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors">
                      <MessageCircle className="w-4 h-4" />
                      <span>Contact Farmer</span>
                    </button>
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="space-y-3">
                  <button className="w-full bg-green-600 text-white py-3 px-4 rounded-lg hover:bg-green-700 transition-colors font-semibold">
                    Make an Offer
                  </button>
                  <button className="w-full border border-gray-300 text-gray-700 py-3 px-4 rounded-lg hover:bg-gray-50 transition-colors font-semibold">
                    Add to Watchlist
                  </button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default CropDetailsModal;

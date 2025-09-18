import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MapPin, Calendar, DollarSign, Package, FileText, Clock, CheckCircle, User, MessageCircle, Eye, Users, TrendingUp } from 'lucide-react';
import { format } from 'date-fns';
import { Contract, ContractResponse } from '../../types';

interface ContractDetailsModalProps {
  contract: Contract;
  userType: 'farmer' | 'buyer';
  onClose: () => void;
}

const ContractDetailsModal: React.FC<ContractDetailsModalProps> = ({ contract, userType, onClose }) => {
  const [activeTab, setActiveTab] = useState('details');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'open': return 'bg-blue-100 text-blue-800';
      case 'negotiating': return 'bg-orange-100 text-orange-800';
      case 'closed': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getResponseStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'accepted': return 'bg-green-100 text-green-800';
      case 'rejected': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const tabs = [
    { id: 'details', name: 'Details', icon: FileText },
    { id: 'responses', name: 'Responses', icon: Users },
    { id: 'analytics', name: 'Analytics', icon: TrendingUp }
  ];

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
          className="bg-white rounded-2xl max-w-5xl w-full max-h-[90vh] overflow-y-auto"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <FileText className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900">Contract Details</h2>
                <p className="text-sm text-gray-500">ID: {contract.id}</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <X className="w-5 h-5 text-gray-500" />
            </button>
          </div>

          {/* Tabs */}
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 py-4 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === tab.id
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                >
                  <tab.icon className="w-4 h-4" />
                  <span>{tab.name}</span>
                </button>
              ))}
            </nav>
          </div>

          <div className="p-6">
            {activeTab === 'details' && (
              <div className="space-y-6">
                {/* Contract Header */}
                <div className="flex items-start justify-between">
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">
                      {contract.cropType}
                      {contract.variety && <span className="text-gray-600"> ({contract.variety})</span>}
                    </h1>
                    <div className="flex items-center space-x-3">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(contract.status)}`}>
                        {contract.status.charAt(0).toUpperCase() + contract.status.slice(1)}
                      </span>
                      {contract.isOrganicRequired && (
                        <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                          Organic Required
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Description */}
                {contract.description && (
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Description</h3>
                    <p className="text-gray-600 leading-relaxed">{contract.description}</p>
                  </div>
                )}

                {/* Key Details Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="flex items-center space-x-2 mb-2">
                      <Package className="w-5 h-5 text-gray-600" />
                      <h4 className="font-semibold text-gray-900">Quantity Required</h4>
                    </div>
                    <p className="text-2xl font-bold text-blue-600">{contract.quantity} {contract.unit}</p>
                  </div>

                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="flex items-center space-x-2 mb-2">
                      <DollarSign className="w-5 h-5 text-gray-600" />
                      <h4 className="font-semibold text-gray-900">Max Price</h4>
                    </div>
                    <p className="text-2xl font-bold text-green-600">${contract.maxPricePerUnit}/{contract.unit}</p>
                  </div>

                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="flex items-center space-x-2 mb-2">
                      <Calendar className="w-5 h-5 text-gray-600" />
                      <h4 className="font-semibold text-gray-900">Required By</h4>
                    </div>
                    <p className="text-lg font-semibold text-gray-700">{format(contract.requiredBy, 'MMM dd, yyyy')}</p>
                  </div>

                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="flex items-center space-x-2 mb-2">
                      <MapPin className="w-5 h-5 text-gray-600" />
                      <h4 className="font-semibold text-gray-900">Delivery Location</h4>
                    </div>
                    <p className="text-sm text-gray-700">{contract.location.address}</p>
                  </div>

                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="flex items-center space-x-2 mb-2">
                      <Clock className="w-5 h-5 text-gray-600" />
                      <h4 className="font-semibold text-gray-900">Posted</h4>
                    </div>
                    <p className="text-sm text-gray-700">{format(contract.createdAt, 'MMM dd, yyyy')}</p>
                  </div>

                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="flex items-center space-x-2 mb-2">
                      <Users className="w-5 h-5 text-gray-600" />
                      <h4 className="font-semibold text-gray-900">Responses</h4>
                    </div>
                    <p className="text-2xl font-bold text-purple-600">{contract.responses.length}</p>
                  </div>
                </div>

                {/* Buyer Information */}
                <div className="bg-white border border-gray-200 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Buyer Information</h3>
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center">
                      <User className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">{contract.buyerName}</h4>
                      <p className="text-sm text-gray-500">Verified Buyer</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'responses' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-gray-900">Contract Responses</h3>
                  <span className="text-sm text-gray-500">{contract.responses.length} responses</span>
                </div>

                {contract.responses.length === 0 ? (
                  <div className="text-center py-12">
                    <Users className="w-16 h-16 mx-auto text-gray-400 mb-4" />
                    <h4 className="text-lg font-semibold text-gray-600 mb-2">No responses yet</h4>
                    <p className="text-gray-500">Responses from farmers will appear here</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {contract.responses.map((response: ContractResponse) => (
                      <div key={response.id} className="bg-gray-50 rounded-lg p-4">
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-blue-500 rounded-full flex items-center justify-center">
                              <User className="w-5 h-5 text-white" />
                            </div>
                            <div>
                              <h4 className="font-semibold text-gray-900">{response.farmerName}</h4>
                              <p className="text-sm text-gray-500">{format(response.createdAt, 'MMM dd, yyyy')}</p>
                            </div>
                          </div>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getResponseStatusColor(response.status)}`}>
                            {response.status.charAt(0).toUpperCase() + response.status.slice(1)}
                          </span>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-3">
                          <div>
                            <p className="text-sm text-gray-600">Price per {contract.unit}</p>
                            <p className="font-semibold text-green-600">${response.pricePerUnit}</p>
                          </div>
                          <div>
                            <p className="text-sm text-gray-600">Available Quantity</p>
                            <p className="font-semibold text-blue-600">{response.availableQuantity} {contract.unit}</p>
                          </div>
                          <div>
                            <p className="text-sm text-gray-600">Total Value</p>
                            <p className="font-semibold text-gray-900">${(response.availableQuantity * response.pricePerUnit).toLocaleString()}</p>
                          </div>
                        </div>

                        {response.message && (
                          <div className="mb-3">
                            <p className="text-sm text-gray-600 mb-1">Message:</p>
                            <p className="text-gray-800 bg-white p-3 rounded border">{response.message}</p>
                          </div>
                        )}

                        <div className="flex space-x-2">
                          <button className="flex items-center space-x-1 px-3 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm">
                            <CheckCircle className="w-4 h-4" />
                            <span>Accept</span>
                          </button>
                          <button className="flex items-center space-x-1 px-3 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm">
                            <MessageCircle className="w-4 h-4" />
                            <span>Message</span>
                          </button>
                          <button className="flex items-center space-x-1 px-3 py-2 border border-red-300 text-red-700 rounded-lg hover:bg-red-50 transition-colors text-sm">
                            <X className="w-4 h-4" />
                            <span>Reject</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTab === 'analytics' && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-gray-900">Contract Analytics</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-gray-50 rounded-lg p-6">
                    <h4 className="font-semibold text-gray-900 mb-4">Response Statistics</h4>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Total Responses</span>
                        <span className="font-semibold">{contract.responses.length}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Average Price</span>
                        <span className="font-semibold">
                          ${contract.responses.length > 0 
                            ? (contract.responses.reduce((sum, r) => sum + r.pricePerUnit, 0) / contract.responses.length).toFixed(2)
                            : '0.00'
                          }
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Days Active</span>
                        <span className="font-semibold">
                          {Math.ceil((new Date().getTime() - contract.createdAt.getTime()) / (1000 * 3600 * 24))}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gray-50 rounded-lg p-6">
                    <h4 className="font-semibold text-gray-900 mb-4">Market Insights</h4>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Price vs Market</span>
                        <span className="font-semibold text-green-600">-5% below</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Interest Level</span>
                        <span className="font-semibold text-blue-600">High</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Competition</span>
                        <span className="font-semibold text-orange-600">Medium</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default ContractDetailsModal;

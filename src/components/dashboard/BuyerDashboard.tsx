import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Plus, MessageCircle, FileText, ShoppingCart, TrendingDown, Package, Clock, Bot, MapPin } from 'lucide-react';
import CropSearch from './CropSearch';
import LocationBasedCropSearch from './LocationBasedCropSearch';
import ContractForm from './ContractForm';
import ContractsList from './ContractsList';
import ChatsList from './ChatsList';
import ChatBot from './ChatBot';

const BuyerDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState('search');
  const [showContractForm, setShowContractForm] = useState(false);
  const [showChatBot, setShowChatBot] = useState(false);

  const tabs = [
    { id: 'search', name: 'Browse Crops', icon: Search },
    { id: 'location', name: 'Nearby Crops', icon: MapPin },
    { id: 'contracts', name: 'My Contracts', icon: FileText },
    { id: 'messages', name: 'Messages', icon: MessageCircle },
    { id: 'orders', name: 'Orders', icon: Package }
  ];

  const stats = [
    { label: 'Active Orders', value: '5', icon: ShoppingCart, color: 'bg-blue-500' },
    { label: 'Cost Savings', value: '$8,450', icon: TrendingDown, color: 'bg-green-500' },
    { label: 'Pending Contracts', value: '12', icon: Clock, color: 'bg-orange-500' },
    { label: 'Total Purchases', value: '47', icon: Package, color: 'bg-purple-500' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Buyer Dashboard</h1>
          <p className="text-gray-600">Find fresh crops directly from farmers</p>
        </motion.div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-xl p-6 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                  <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                </div>
                <div className={`p-3 rounded-lg ${stat.color}`}>
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Navigation Tabs */}
        <div className="bg-white rounded-xl shadow-sm mb-6">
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
            {activeTab === 'search' && (
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-semibold text-gray-800">Browse Available Crops</h2>
                  <button
                    onClick={() => setShowContractForm(true)}
                    className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Post Contract</span>
                  </button>
                </div>
                <CropSearch />
              </div>
            )}

            {activeTab === 'location' && (
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-semibold text-gray-800">Crops Near You</h2>
                  <button
                    onClick={() => setShowContractForm(true)}
                    className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Post Contract</span>
                  </button>
                </div>
                <LocationBasedCropSearch />
              </div>
            )}

            {activeTab === 'contracts' && (
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-semibold text-gray-800">My Contracts</h2>
                  <button
                    onClick={() => setShowContractForm(true)}
                    className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Create Contract</span>
                  </button>
                </div>
                <ContractsList userType="buyer" />
              </div>
            )}

            {activeTab === 'messages' && (
              <div>
                <h2 className="text-xl font-semibold text-gray-800 mb-6">Messages</h2>
                <ChatsList />
              </div>
            )}

            {activeTab === 'orders' && (
              <div>
                <h2 className="text-xl font-semibold text-gray-800 mb-6">My Orders</h2>
                <div className="text-center py-12 text-gray-500">
                  No orders yet. Start browsing crops to make your first order!
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {showContractForm && (
        <ContractForm onClose={() => setShowContractForm(false)} />
      )}

      {/* ChatBot */}
      <ChatBot isOpen={showChatBot} onClose={() => setShowChatBot(false)} />

      {/* Floating ChatBot Button */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setShowChatBot(true)}
        className="fixed bottom-6 right-6 bg-blue-600 text-white p-4 rounded-full shadow-lg hover:bg-blue-700 transition-colors z-40"
      >
        <Bot className="w-6 h-6" />
      </motion.button>
    </div>
  );
};

export default BuyerDashboard;
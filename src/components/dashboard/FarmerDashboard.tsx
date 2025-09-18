import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Package, MessageCircle, FileText, Sprout, TrendingUp, Clock, DollarSign, Bot } from 'lucide-react';
import CropForm from './CropForm';
import CropList from './CropList';
import ContractsList from './ContractsList';
import ChatsList from './ChatsList';
import ChatBot from './ChatBot';

const FarmerDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState('crops');
  const [showCropForm, setShowCropForm] = useState(false);
  const [showChatBot, setShowChatBot] = useState(false);

  const tabs = [
    { id: 'crops', name: 'My Crops', icon: Package },
    { id: 'contracts', name: 'Contracts', icon: FileText },
    { id: 'messages', name: 'Messages', icon: MessageCircle },
    { id: 'analytics', name: 'Analytics', icon: TrendingUp }
  ];

  const stats = [
    { label: 'Active Crops', value: '12', icon: Sprout, color: 'bg-green-500' },
    { label: 'Total Revenue', value: '$15,420', icon: DollarSign, color: 'bg-blue-500' },
    { label: 'Pending Orders', value: '8', icon: Clock, color: 'bg-orange-500' },
    { label: 'Active Contracts', value: '3', icon: FileText, color: 'bg-purple-500' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Farmer Dashboard</h1>
          <p className="text-gray-600">Manage your crops and connect with buyers</p>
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
                      ? 'border-green-500 text-green-600'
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
            {activeTab === 'crops' && (
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-semibold text-gray-800">My Crops</h2>
                  <button
                    onClick={() => setShowCropForm(true)}
                    className="flex items-center space-x-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add New Crop</span>
                  </button>
                </div>
                <CropList />
              </div>
            )}

            {activeTab === 'contracts' && (
              <div>
                <h2 className="text-xl font-semibold text-gray-800 mb-6">Available Contracts</h2>
                <ContractsList userType="farmer" />
              </div>
            )}

            {activeTab === 'messages' && (
              <div>
                <h2 className="text-xl font-semibold text-gray-800 mb-6">Messages</h2>
                <ChatsList />
              </div>
            )}

            {activeTab === 'analytics' && (
              <div>
                <h2 className="text-xl font-semibold text-gray-800 mb-6">Analytics</h2>
                <div className="text-center py-12 text-gray-500">
                  Analytics dashboard coming soon...
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {showCropForm && (
        <CropForm onClose={() => setShowCropForm(false)} />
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

export default FarmerDashboard;
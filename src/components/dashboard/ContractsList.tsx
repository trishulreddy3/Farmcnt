import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin, DollarSign, Package, FileText, Clock, CheckCircle, Eye, Share2, Heart } from 'lucide-react';
import { collection, query, where, onSnapshot, orderBy } from 'firebase/firestore';
import { db } from '../../config/firebase';
import { useAuth } from '../../contexts/AuthContext';
import { Contract } from '../../types';
import { format } from 'date-fns';
import ContractResponseModal from './ContractResponseModal';
import ContractDetailsModal from './ContractDetailsModal';

interface ContractsListProps {
  userType: 'farmer' | 'buyer';
}

const ContractsList: React.FC<ContractsListProps> = ({ userType }) => {
  const { currentUser } = useAuth();
  const [contracts, setContracts] = useState<Contract[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedContract, setSelectedContract] = useState<Contract | null>(null);
  const [showResponseModal, setShowResponseModal] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [favoritedContracts, setFavoritedContracts] = useState<Set<string>>(new Set());

  useEffect(() => {
    if (!currentUser) return;

    let q;
    if (userType === 'buyer') {
      q = query(
        collection(db, 'contracts'),
        where('buyerId', '==', currentUser.uid),
        orderBy('createdAt', 'desc')
      );
    } else {
      // For farmers, show all open contracts
      q = query(
        collection(db, 'contracts'),
        where('status', '==', 'open'),
        orderBy('createdAt', 'desc')
      );
    }

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const contractsData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        requiredBy: doc.data().requiredBy?.toDate() || new Date(),
        createdAt: doc.data().createdAt?.toDate() || new Date(),
        updatedAt: doc.data().updatedAt?.toDate() || new Date()
      })) as Contract[];
      
      setContracts(contractsData);
      setLoading(false);
    });

    return unsubscribe;
  }, [currentUser, userType]);

  const handleContractClick = (contract: Contract) => {
    setSelectedContract(contract);
    if (userType === 'farmer') {
      setShowResponseModal(true);
    }
  };

  const handleViewDetails = (contract: Contract, e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedContract(contract);
    setShowDetailsModal(true);
  };

  const handleToggleFavorite = (contractId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setFavoritedContracts(prev => {
      const newSet = new Set(prev);
      if (newSet.has(contractId)) {
        newSet.delete(contractId);
      } else {
        newSet.add(contractId);
      }
      return newSet;
    });
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (contracts.length === 0) {
    return (
      <div className="text-center py-12">
        <FileText className="w-16 h-16 mx-auto text-gray-400 mb-4" />
        <h3 className="text-xl font-semibold text-gray-600 mb-2">
          {userType === 'buyer' ? 'No contracts posted yet' : 'No contracts available'}
        </h3>
        <p className="text-gray-500">
          {userType === 'buyer' 
            ? 'Create your first contract to start connecting with farmers!'
            : 'Check back later for new opportunities!'
          }
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="space-y-4">
        {contracts.map((contract, index) => (
          <motion.div
            key={contract.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow cursor-pointer group relative"
            onClick={() => handleContractClick(contract)}
          >
            {/* Action buttons overlay */}
            <div className="absolute top-4 right-4 flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <button
                onClick={(e) => handleViewDetails(contract, e)}
                className="p-2 bg-white bg-opacity-90 hover:bg-opacity-100 rounded-full shadow-sm transition-all"
                title="View Details"
              >
                <Eye className="w-4 h-4 text-gray-700" />
              </button>
              <button
                onClick={(e) => handleToggleFavorite(contract.id, e)}
                className={`p-2 rounded-full shadow-sm transition-all ${
                  favoritedContracts.has(contract.id)
                    ? 'bg-red-500 text-white'
                    : 'bg-white bg-opacity-90 hover:bg-opacity-100 text-gray-700'
                }`}
                title="Add to Favorites"
              >
                <Heart className={`w-4 h-4 ${favoritedContracts.has(contract.id) ? 'fill-current' : ''}`} />
              </button>
              <button
                className="p-2 bg-white bg-opacity-90 hover:bg-opacity-100 rounded-full shadow-sm transition-all"
                title="Share"
              >
                <Share2 className="w-4 h-4 text-gray-700" />
              </button>
            </div>

            {/* Contract ID Badge */}
            <div className="absolute top-4 left-4 bg-black bg-opacity-70 text-white px-2 py-1 rounded text-xs font-mono">
              ID: {contract.id.slice(-8)}
            </div>
            <div className="flex items-start justify-between mb-4 pt-8">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <h3 className="text-lg font-semibold text-gray-900">
                    {contract.cropType}
                    {contract.variety && <span className="text-gray-600"> ({contract.variety})</span>}
                  </h3>
                  {contract.isOrganicRequired && (
                    <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">
                      Organic Required
                    </span>
                  )}
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    contract.status === 'open' 
                      ? 'bg-blue-100 text-blue-800'
                      : contract.status === 'negotiating'
                      ? 'bg-orange-100 text-orange-800'
                      : 'bg-gray-100 text-gray-800'
                  }`}>
                    {contract.status.charAt(0).toUpperCase() + contract.status.slice(1)}
                  </span>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-gray-600 mb-3">
                  <div className="flex items-center space-x-1">
                    <Package className="w-4 h-4" />
                    <span>{contract.quantity} {contract.unit}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <DollarSign className="w-4 h-4" />
                    <span>Up to ${contract.maxPricePerUnit}/{contract.unit}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Calendar className="w-4 h-4" />
                    <span>By {format(contract.requiredBy, 'MMM dd, yyyy')}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <MapPin className="w-4 h-4" />
                    <span className="truncate">{contract.location.address}</span>
                  </div>
                </div>

                {contract.description && (
                  <p className="text-gray-600 text-sm line-clamp-2">{contract.description}</p>
                )}
              </div>

              <div className="flex items-center space-x-4 ml-4">
                {userType === 'buyer' && (
                  <div className="text-right">
                    <p className="text-sm font-medium text-gray-900">
                      {contract.responses.length} Response{contract.responses.length !== 1 ? 's' : ''}
                    </p>
                    <p className="text-xs text-gray-500">
                      Posted {format(contract.createdAt, 'MMM dd')}
                    </p>
                  </div>
                )}
                
                {userType === 'farmer' && (
                  <div className="flex flex-col items-center space-y-1">
                    <Clock className="w-5 h-5 text-blue-500" />
                    <span className="text-xs text-gray-600">Respond</span>
                  </div>
                )}
              </div>
            </div>

            {userType === 'buyer' && contract.responses.length > 0 && (
              <div className="pt-4 border-t border-gray-100">
                <p className="text-sm text-gray-600 mb-2">Recent responses:</p>
                <div className="flex -space-x-2">
                  {contract.responses.slice(0, 3).map((response, idx) => (
                    <div
                      key={response.id}
                      className="w-8 h-8 bg-gradient-to-br from-green-400 to-blue-500 rounded-full flex items-center justify-center text-white text-sm font-semibold border-2 border-white"
                      title={response.farmerName}
                    >
                      {response.farmerName.charAt(0)}
                    </div>
                  ))}
                  {contract.responses.length > 3 && (
                    <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center text-gray-600 text-xs font-semibold border-2 border-white">
                      +{contract.responses.length - 3}
                    </div>
                  )}
                </div>
              </div>
            )}
          </motion.div>
        ))}
      </div>

      {showResponseModal && selectedContract && (
        <ContractResponseModal
          contract={selectedContract}
          onClose={() => {
            setShowResponseModal(false);
            setSelectedContract(null);
          }}
        />
      )}

      {showDetailsModal && selectedContract && (
        <ContractDetailsModal
          contract={selectedContract}
          userType={userType}
          onClose={() => {
            setShowDetailsModal(false);
            setSelectedContract(null);
          }}
        />
      )}
    </>
  );
};

export default ContractsList;
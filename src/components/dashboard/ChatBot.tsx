import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  MessageCircle, 
  X, 
  Send, 
  Bot, 
  User, 
  Search, 
  Package, 
  FileText, 
  TrendingUp, 
  MapPin,
  Calendar,
  DollarSign,
  Leaf,
  Star,
  HelpCircle,
  Lightbulb,
  BarChart3
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
  type?: 'text' | 'suggestion' | 'quick_action';
  suggestions?: string[];
  quickActions?: QuickAction[];
}

interface QuickAction {
  label: string;
  action: string;
  icon: React.ReactNode;
}

interface ChatBotProps {
  isOpen: boolean;
  onClose: () => void;
}

const ChatBot: React.FC<ChatBotProps> = ({ isOpen, onClose }) => {
  const { currentUser } = useAuth();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: `Hello ${currentUser?.displayName || 'there'}! 👋 I'm your farming assistant. I can help you with crop information, market insights, contract analysis, and much more. What would you like to know?`,
      sender: 'bot',
      timestamp: new Date(),
      type: 'text',
      suggestions: [
        'Show me crop prices',
        'Help with contracts',
        'Market trends',
        'Farming tips'
      ]
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const quickActions: QuickAction[] = [
    { label: 'Browse Crops', action: 'browse_crops', icon: <Package className="w-4 h-4" /> },
    { label: 'View Contracts', action: 'view_contracts', icon: <FileText className="w-4 h-4" /> },
    { label: 'Market Analysis', action: 'market_analysis', icon: <TrendingUp className="w-4 h-4" /> },
    { label: 'Price Check', action: 'price_check', icon: <DollarSign className="w-4 h-4" /> },
    { label: 'Farming Tips', action: 'farming_tips', icon: <Lightbulb className="w-4 h-4" /> },
    { label: 'Help Center', action: 'help_center', icon: <HelpCircle className="w-4 h-4" /> }
  ];

  const generateBotResponse = (userMessage: string): Message => {
    const lowerMessage = userMessage.toLowerCase();
    const messageId = Date.now().toString();

    // Crop-related queries
    if (lowerMessage.includes('crop') || lowerMessage.includes('price') || lowerMessage.includes('market')) {
      return {
        id: messageId,
        text: "Here's the latest crop market information:",
        sender: 'bot',
        timestamp: new Date(),
        type: 'suggestion',
        suggestions: [
          'Rice prices are up 5% this week',
          'Tomato market is stable',
          'Organic crops trending higher',
          'Wheat futures looking good'
        ]
      };
    }

    // Contract-related queries
    if (lowerMessage.includes('contract') || lowerMessage.includes('agreement')) {
      return {
        id: messageId,
        text: "I can help you with contract management. Here are some options:",
        sender: 'bot',
        timestamp: new Date(),
        type: 'quick_action',
        quickActions: [
          { label: 'Create Contract', action: 'create_contract', icon: <FileText className="w-4 h-4" /> },
          { label: 'View Responses', action: 'view_responses', icon: <MessageCircle className="w-4 h-4" /> },
          { label: 'Contract Analytics', action: 'contract_analytics', icon: <BarChart3 className="w-4 h-4" /> }
        ]
      };
    }

    // Farming tips
    if (lowerMessage.includes('tip') || lowerMessage.includes('advice') || lowerMessage.includes('help')) {
      return {
        id: messageId,
        text: "Here are some farming tips and advice:",
        sender: 'bot',
        timestamp: new Date(),
        type: 'suggestion',
        suggestions: [
          'Best time to plant tomatoes',
          'Organic pest control methods',
          'Soil health improvement',
          'Water conservation techniques'
        ]
      };
    }

    // Weather and location
    if (lowerMessage.includes('weather') || lowerMessage.includes('location')) {
      return {
        id: messageId,
        text: "I can help with weather and location-based farming advice. What specific information do you need?",
        sender: 'bot',
        timestamp: new Date(),
        type: 'suggestion',
        suggestions: [
          'Weather forecast for farming',
          'Best crops for your region',
          'Seasonal planting guide',
          'Local market information'
        ]
      };
    }

    // Default response
    return {
      id: messageId,
      text: "I understand you're asking about farming and agriculture. Let me help you with that! Here are some things I can assist you with:",
      sender: 'bot',
      timestamp: new Date(),
      type: 'quick_action',
      quickActions: quickActions.slice(0, 4)
    };
  };

  const handleSendMessage = async () => {
    if (!inputText.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputText,
      sender: 'user',
      timestamp: new Date(),
      type: 'text'
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsTyping(true);

    // Simulate bot typing delay
    setTimeout(() => {
      const botResponse = generateBotResponse(inputText);
      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
    }, 1000 + Math.random() * 1000);
  };

  const handleSuggestionClick = (suggestion: string) => {
    setInputText(suggestion);
  };

  const handleQuickAction = (action: string) => {
    const actionMessages: { [key: string]: string } = {
      'browse_crops': 'Let me show you the available crops in your area...',
      'view_contracts': 'Here are your active contracts and opportunities...',
      'market_analysis': 'Analyzing current market trends for you...',
      'price_check': 'Checking the latest crop prices...',
      'farming_tips': 'Here are some expert farming tips...',
      'help_center': 'Welcome to the help center! How can I assist you?',
      'create_contract': 'I\'ll help you create a new contract...',
      'view_responses': 'Showing your contract responses...',
      'contract_analytics': 'Generating contract analytics...'
    };

    const responseMessage: Message = {
      id: Date.now().toString(),
      text: actionMessages[action] || 'Processing your request...',
      sender: 'bot',
      timestamp: new Date(),
      type: 'text'
    };

    setMessages(prev => [...prev, responseMessage]);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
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
            className="bg-white rounded-2xl max-w-2xl w-full h-[600px] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-gray-200">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <Bot className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Farming Assistant</h3>
                  <p className="text-sm text-gray-500">Always here to help</p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] rounded-lg p-3 ${
                      message.sender === 'user'
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-900'
                    }`}
                  >
                    <div className="flex items-start space-x-2">
                      {message.sender === 'bot' && (
                        <Bot className="w-4 h-4 mt-1 text-blue-600" />
                      )}
                      {message.sender === 'user' && (
                        <User className="w-4 h-4 mt-1 text-white" />
                      )}
                      <div className="flex-1">
                        <p className="text-sm">{message.text}</p>
                        
                        {/* Suggestions */}
                        {message.suggestions && (
                          <div className="mt-2 space-y-1">
                            {message.suggestions.map((suggestion, index) => (
                              <button
                                key={index}
                                onClick={() => handleSuggestionClick(suggestion)}
                                className="block w-full text-left text-xs bg-white bg-opacity-20 hover:bg-opacity-30 rounded px-2 py-1 transition-colors"
                              >
                                {suggestion}
                              </button>
                            ))}
                          </div>
                        )}

                        {/* Quick Actions */}
                        {message.quickActions && (
                          <div className="mt-2 grid grid-cols-2 gap-2">
                            {message.quickActions.map((action, index) => (
                              <button
                                key={index}
                                onClick={() => handleQuickAction(action.action)}
                                className="flex items-center space-x-2 text-xs bg-white bg-opacity-20 hover:bg-opacity-30 rounded px-2 py-1 transition-colors"
                              >
                                {action.icon}
                                <span>{action.label}</span>
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                    <p className="text-xs opacity-70 mt-1">
                      {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                </div>
              ))}

              {/* Typing indicator */}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-gray-100 rounded-lg p-3">
                    <div className="flex items-center space-x-2">
                      <Bot className="w-4 h-4 text-blue-600" />
                      <div className="flex space-x-1">
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-4 border-t border-gray-200">
              <div className="flex space-x-2">
                <input
                  type="text"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Ask me anything about farming..."
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <button
                  onClick={handleSendMessage}
                  disabled={!inputText.trim()}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ChatBot;

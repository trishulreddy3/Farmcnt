# FarmConnect - Direct Farm-to-Buyer Marketplace

A modern web application that connects farmers directly with buyers, eliminating middlemen and reducing commissions. Built with React, TypeScript, Firebase, and Tailwind CSS.

## Features

### 🔐 Authentication
- **Multiple Sign-in Options**: Google, Facebook, and Email/Password
- **Role-based Access**: Separate dashboards for farmers and buyers
- **Secure Authentication**: Firebase Authentication with real-time user management

### 🌾 For Farmers
- **Crop Management**: Add, edit, and manage crop listings
- **Real-time Updates**: Live status updates for crop availability
- **Contract Responses**: Respond to buyer contracts with custom pricing
- **Chat System**: Direct communication with buyers
- **Analytics Dashboard**: Track sales and performance metrics

### 🛒 For Buyers
- **Advanced Search**: Find crops by type, location, price, and organic status
- **Smart Filtering**: Sort by price, location proximity, harvest date
- **Contract Posting**: Create contracts for specific crop requirements
- **Farmer Profiles**: View detailed farmer information and ratings
- **Direct Messaging**: Chat with farmers without sharing personal information

### 💬 Real-time Chat System
- **Secure Messaging**: No personal information shared
- **Real-time Updates**: Instant message delivery
- **Message History**: Persistent chat history
- **Role-based UI**: Different interfaces for farmers and buyers

### 📱 Modern UI/UX
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Smooth Animations**: Framer Motion animations throughout
- **Modern Design**: Clean, intuitive interface with Tailwind CSS
- **Dark/Light Theme**: Adaptive color schemes

## Technology Stack

- **Frontend**: React 18, TypeScript, Vite
- **Styling**: Tailwind CSS, Framer Motion
- **Backend**: Firebase (Firestore, Authentication, Storage)
- **State Management**: React Context API
- **Icons**: Lucide React
- **Date Handling**: date-fns
- **Notifications**: React Hot Toast

## Getting Started

### Prerequisites
- Node.js 16+ 
- npm or yarn
- Firebase project with Firestore enabled

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd farmers/project
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Firebase Configuration**
   The Firebase configuration is already set up with the provided credentials:
   ```typescript
   const firebaseConfig = {
     apiKey: "AIzaSyAKOdPWiNBgUaxe8ss3NSefFp17-_p3VdA",
     authDomain: "farmconnect-9484b.firebaseapp.com",
     projectId: "farmconnect-9484b",
     storageBucket: "farmconnect-9484b.firebasestorage.app",
     messagingSenderId: "1067433976000",
     appId: "1:1067433976000:web:6ca3bd9b40272294df4d25",
     measurementId: "G-886D6EY590"
   };
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to `http://localhost:5173`

## Project Structure

```
src/
├── components/
│   ├── auth/
│   │   └── AuthPage.tsx          # Authentication page
│   ├── dashboard/
│   │   ├── BuyerDashboard.tsx    # Buyer main dashboard
│   │   ├── FarmerDashboard.tsx   # Farmer main dashboard
│   │   ├── CropSearch.tsx        # Crop search and filtering
│   │   ├── CropCard.tsx          # Individual crop display
│   │   ├── CropForm.tsx          # Add/edit crop form
│   │   ├── CropList.tsx          # Farmer's crop management
│   │   ├── ContractForm.tsx      # Create contract form
│   │   ├── ContractsList.tsx     # Contract listings
│   │   ├── ContractResponseModal.tsx # Respond to contracts
│   │   ├── FarmerDetailsModal.tsx # Farmer profile modal
│   │   ├── ContactFarmerModal.tsx # Contact farmer modal
│   │   ├── ChatsList.tsx         # Chat room list
│   │   └── ChatWindow.tsx        # Individual chat interface
│   └── layout/
│       └── Header.tsx            # Navigation header
├── config/
│   └── firebase.ts               # Firebase configuration
├── contexts/
│   └── AuthContext.tsx           # Authentication context
├── types/
│   └── index.ts                  # TypeScript type definitions
└── App.tsx                       # Main application component
```

## Key Features Implementation

### 🔍 Advanced Search & Filtering
- **Text Search**: Search by crop name, variety, or farmer name
- **Price Range**: Filter by minimum and maximum price
- **Location Filter**: Filter by location/address
- **Organic Filter**: Show only organic or non-organic crops
- **Sorting Options**: Sort by price (low to high, high to low), harvest date, newest first

### 📋 Contract System
- **Buyer Contracts**: Post specific crop requirements with max price
- **Farmer Responses**: Farmers can respond with their pricing and availability
- **Status Tracking**: Track contract status (open, negotiating, closed)
- **Response Management**: View and manage multiple farmer responses

### 💬 Chat System
- **Auto Chat Room Creation**: Chat rooms created automatically when contacting farmers
- **Real-time Messaging**: Instant message delivery using Firebase Firestore
- **Message History**: Persistent chat history with date grouping
- **Privacy Protection**: No personal information shared in chat

### 🎨 Modern UI Features
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Smooth Animations**: Framer Motion for page transitions and interactions
- **Loading States**: Proper loading indicators throughout the app
- **Error Handling**: User-friendly error messages and validation
- **Toast Notifications**: Success and error notifications

## Firebase Collections

### Users Collection
```typescript
{
  uid: string;
  email: string;
  displayName: string;
  photoURL?: string;
  role: 'farmer' | 'buyer';
  profile: FarmerProfile | BuyerProfile;
  createdAt: Date;
  updatedAt: Date;
}
```

### Crops Collection
```typescript
{
  id: string;
  farmerId: string;
  farmerName: string;
  cropName: string;
  variety: string;
  quantity: number;
  unit: string;
  pricePerUnit: number;
  isOrganic: boolean;
  harvestDate: Date;
  expiryDate: Date;
  location: { address: string; coordinates: { lat: number; lng: number } };
  images: string[];
  description: string;
  certifications: string[];
  status: 'available' | 'reserved' | 'sold';
  createdAt: Date;
  updatedAt: Date;
}
```

### Contracts Collection
```typescript
{
  id: string;
  buyerId: string;
  buyerName: string;
  cropType: string;
  variety?: string;
  quantity: number;
  unit: string;
  maxPricePerUnit: number;
  requiredBy: Date;
  isOrganicRequired: boolean;
  location: { address: string; coordinates: { lat: number; lng: number } };
  description: string;
  status: 'open' | 'negotiating' | 'closed';
  responses: ContractResponse[];
  createdAt: Date;
  updatedAt: Date;
}
```

### Chat Rooms Collection
```typescript
{
  id: string;
  participants: {
    farmerId: string;
    farmerName: string;
    buyerId: string;
    buyerName: string;
  };
  lastMessage?: {
    text: string;
    senderId: string;
    timestamp: Date;
  };
  createdAt: Date;
  updatedAt: Date;
}
```

### Messages Collection
```typescript
{
  id: string;
  chatRoomId: string;
  senderId: string;
  senderRole: 'farmer' | 'buyer';
  text: string;
  timestamp: Date;
  read: boolean;
}
```

## Development

### Available Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Environment Variables
All Firebase configuration is already set up. No additional environment variables needed.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support or questions, please contact the development team.

---

**FarmConnect** - Connecting farmers and buyers directly, eliminating middlemen, and creating a fair marketplace for agricultural products.


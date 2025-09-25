import React, { useState } from 'react';
import { AuthProvider, useAuth } from '@/contexts/AuthContext';
import { AppProvider } from '@/contexts/AppContext';
import Layout from '@/components/Layout';
import AuthForm from '@/components/AuthForm';
import NearbyShops from '@/components/NearbyShops';
import Marketplace from '@/components/Marketplace';
import AddShop from '@/components/AddShop';
import Profile from '@/components/Profile';

const AppContent: React.FC = () => {
  const { isAuthenticated } = useAuth();
  const [currentPage, setCurrentPage] = useState('nearby');

  if (!isAuthenticated) {
    return <AuthForm />;
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'nearby':
        return <NearbyShops />;
      case 'marketplace':
        return <Marketplace />;
      case 'add-shop':
        return <AddShop />;
      case 'profile':
        return <Profile />;
      default:
        return <NearbyShops />;
    }
  };

  return (
    <Layout currentPage={currentPage} onPageChange={setCurrentPage}>
      {renderPage()}
    </Layout>
  );
};

const Index = () => {
  return (
    <AuthProvider>
      <AppProvider>
        <AppContent />
      </AppProvider>
    </AuthProvider>
  );
};

export default Index;

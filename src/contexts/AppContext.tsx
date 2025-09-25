import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Shop, Review, Message, Notification } from '@/types';
import { sampleShops, sampleReviews, sampleMessages } from '@/data/sampleData';
import { getCurrentLocation, calculateDistance } from '@/utils/distance';
import { toast } from '@/hooks/use-toast';

interface AppContextType {
  shops: Shop[];
  reviews: Review[];
  messages: Message[];
  notifications: Notification[];
  language: 'en' | 'hi';
  userLocation: { lat: number; lng: number } | null;
  setLanguage: (lang: 'en' | 'hi') => void;
  addShop: (shop: Omit<Shop, 'id'>) => void;
  addReview: (review: Omit<Review, 'id'>) => void;
  addMessage: (message: Omit<Message, 'id' | 'timestamp'>) => void;
  updateShop: (shopId: string, updates: Partial<Shop>) => void;
  getShopsWithDistance: () => (Shop & { distance?: number })[];
  markNotificationAsRead: (notificationId: string) => void;
  getUserLocation: () => Promise<void>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [shops, setShops] = useState<Shop[]>(sampleShops);
  const [reviews, setReviews] = useState<Review[]>(sampleReviews);
  const [messages, setMessages] = useState<Message[]>(sampleMessages);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [language, setLanguageState] = useState<'en' | 'hi'>('en');
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);

  useEffect(() => {
    // Load data from localStorage
    const storedShops = localStorage.getItem('shops');
    const storedReviews = localStorage.getItem('reviews');
    const storedMessages = localStorage.getItem('messages');
    const storedNotifications = localStorage.getItem('notifications');
    const storedLanguage = localStorage.getItem('language');

    if (storedShops) {
      try {
        setShops(JSON.parse(storedShops));
      } catch (error) {
        localStorage.setItem('shops', JSON.stringify(sampleShops));
      }
    } else {
      localStorage.setItem('shops', JSON.stringify(sampleShops));
    }

    if (storedReviews) {
      try {
        setReviews(JSON.parse(storedReviews));
      } catch (error) {
        localStorage.setItem('reviews', JSON.stringify(sampleReviews));
      }
    } else {
      localStorage.setItem('reviews', JSON.stringify(sampleReviews));
    }

    if (storedMessages) {
      try {
        setMessages(JSON.parse(storedMessages));
      } catch (error) {
        localStorage.setItem('messages', JSON.stringify(sampleMessages));
      }
    } else {
      localStorage.setItem('messages', JSON.stringify(sampleMessages));
    }

    if (storedNotifications) {
      try {
        setNotifications(JSON.parse(storedNotifications));
      } catch (error) {
        localStorage.setItem('notifications', JSON.stringify([]));
      }
    }

    if (storedLanguage) {
      setLanguageState(storedLanguage as 'en' | 'hi');
    }

    // Get user location on app start
    getUserLocation();
  }, []);

  const setLanguage = (lang: 'en' | 'hi') => {
    setLanguageState(lang);
    localStorage.setItem('language', lang);
  };

  const getUserLocation = async () => {
    try {
      const location = await getCurrentLocation();
      setUserLocation(location);
    } catch (error) {
      console.error('Failed to get user location:', error);
      // Use default Delhi coordinates if geolocation fails
      setUserLocation({ lat: 28.6139, lng: 77.2090 });
    }
  };

  const addShop = (shopData: Omit<Shop, 'id'>) => {
    const newShop: Shop = {
      ...shopData,
      id: `shop_${Date.now()}`
    };

    const updatedShops = [...shops, newShop];
    setShops(updatedShops);
    localStorage.setItem('shops', JSON.stringify(updatedShops));

    // Add notification for new shop
    const notification: Notification = {
      id: `notif_${Date.now()}`,
      userId: 'all', // Broadcast to all users
      title: 'New Shop Added',
      message: `A new fair price shop "${newShop.name}" has been added near ${newShop.address}`,
      type: 'shop_added',
      read: false,
      timestamp: new Date().toISOString()
    };

    const updatedNotifications = [...notifications, notification];
    setNotifications(updatedNotifications);
    localStorage.setItem('notifications', JSON.stringify(updatedNotifications));

    toast({
      title: "Shop Added Successfully",
      description: `${newShop.name} has been added to the directory`
    });
  };

  const updateShop = (shopId: string, updates: Partial<Shop>) => {
    const updatedShops = shops.map(shop => 
      shop.id === shopId ? { ...shop, ...updates } : shop
    );
    setShops(updatedShops);
    localStorage.setItem('shops', JSON.stringify(updatedShops));

    toast({
      title: "Shop Updated",
      description: "Shop information has been updated successfully"
    });
  };

  const addReview = (reviewData: Omit<Review, 'id'>) => {
    const newReview: Review = {
      ...reviewData,
      id: `review_${Date.now()}`
    };

    const updatedReviews = [...reviews, newReview];
    setReviews(updatedReviews);
    localStorage.setItem('reviews', JSON.stringify(updatedReviews));

    // Update shop's average rating
    const shopReviews = updatedReviews.filter(r => r.shopId === reviewData.shopId);
    const averageRating = shopReviews.reduce((sum, r) => sum + r.rating, 0) / shopReviews.length;
    
    updateShop(reviewData.shopId, {
      averageRating: Math.round(averageRating * 10) / 10,
      totalReviews: shopReviews.length
    });

    toast({
      title: "Review Added",
      description: "Your review has been submitted successfully"
    });
  };

  const addMessage = (messageData: Omit<Message, 'id' | 'timestamp'>) => {
    const newMessage: Message = {
      ...messageData,
      id: `msg_${Date.now()}`,
      timestamp: new Date().toISOString()
    };

    const updatedMessages = [...messages, newMessage];
    setMessages(updatedMessages);
    localStorage.setItem('messages', JSON.stringify(updatedMessages));
  };

  const getShopsWithDistance = (): (Shop & { distance?: number })[] => {
    if (!userLocation) {
      return shops;
    }

    return shops.map(shop => ({
      ...shop,
      distance: calculateDistance(
        userLocation.lat,
        userLocation.lng,
        shop.coordinates.lat,
        shop.coordinates.lng
      )
    })).sort((a, b) => {
      // Sort by distance, but prioritize shops with stock
      const aHasStock = a.goods.some(good => good.stockAmount > 0);
      const bHasStock = b.goods.some(good => good.stockAmount > 0);
      
      if (aHasStock && !bHasStock) return -1;
      if (!aHasStock && bHasStock) return 1;
      
      return (a.distance || 0) - (b.distance || 0);
    });
  };

  const markNotificationAsRead = (notificationId: string) => {
    const updatedNotifications = notifications.map(notif =>
      notif.id === notificationId ? { ...notif, read: true } : notif
    );
    setNotifications(updatedNotifications);
    localStorage.setItem('notifications', JSON.stringify(updatedNotifications));
  };

  const value: AppContextType = {
    shops,
    reviews,
    messages,
    notifications,
    language,
    userLocation,
    setLanguage,
    addShop,
    addReview,
    addMessage,
    updateShop,
    getShopsWithDistance,
    markNotificationAsRead,
    getUserLocation
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
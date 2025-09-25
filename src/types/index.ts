export interface User {
  id: string;
  name: string;
  aadhaar: string;
  role: 'Shop Manager' | 'Consumer';
  address: string;
  phone: string;
  password: string; // SHA256 hashed
  smsNotifications?: boolean;
  coordinates?: {
    lat: number;
    lng: number;
  };
}

export interface Shop {
  id: string;
  name: string;
  address: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  contact: {
    phone: string;
    email?: string;
    manager: string;
  };
  goods: Good[];
  averageRating: number;
  totalReviews: number;
  lastUpdated: string;
  managerId: string;
}

export interface Good {
  id: string;
  type: string;
  category: 'Rice' | 'Wheat' | 'Sugar' | 'Oil' | 'Pulses' | 'Other';
  pricePerUnit: number;
  unit: string;
  stockAmount: number;
  quality: 'Premium' | 'Standard' | 'Economy';
}

export interface Review {
  id: string;
  shopId: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Message {
  id: string;
  senderId: string;
  senderName: string;
  senderRole: string;
  recipientId?: string;
  recipientName?: string;
  content: string;
  timestamp: string;
  type: 'general' | 'direct';
  shopId?: string;
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'shop_added' | 'stock_update' | 'new_message';
  read: boolean;
  timestamp: string;
}
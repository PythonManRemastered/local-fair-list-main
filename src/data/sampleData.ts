import { Shop, User, Review, Message } from '@/types';

// Sample coordinates for different areas in Delhi
const delhiAreas = [
  { name: "Connaught Place", lat: 28.6315, lng: 77.2167 },
  { name: "Karol Bagh", lat: 28.6519, lng: 77.1909 },
  { name: "Lajpat Nagar", lat: 28.5653, lng: 77.2432 },
  { name: "Rohini", lat: 28.7041, lng: 77.1025 },
  { name: "Dwarka", lat: 28.5921, lng: 77.0460 },
  { name: "Janakpuri", lat: 28.6219, lng: 77.0854 },
  { name: "Mayur Vihar", lat: 28.6127, lng: 77.2773 },
  { name: "Vasant Kunj", lat: 28.5244, lng: 77.1641 },
  { name: "Paschim Vihar", lat: 28.6692, lng: 77.1053 },
  { name: "Preet Vihar", lat: 28.6127, lng: 77.2943 },
  { name: "Saket", lat: 28.5245, lng: 77.2066 },
  { name: "Pitampura", lat: 28.6943, lng: 77.1348 },
  { name: "Tilak Nagar", lat: 28.6414, lng: 77.0937 },
  { name: "Rajouri Garden", lat: 28.6470, lng: 77.1218 },
  { name: "Shahdara", lat: 28.6733, lng: 77.2903 }
];

const shopTypes = [
  "Ration Shop", "Fair Price Store", "PDS Shop", "Government Store", 
  "Cooperative Store", "Community Store", "Subsidy Shop"
];

const managerNames = [
  "Rajesh Kumar", "Suresh Sharma", "Amit Singh", "Praveen Gupta", "Mohan Lal",
  "Rakesh Agarwal", "Santosh Yadav", "Deepak Verma", "Vinod Kumar", "Ashok Jain",
  "Ravi Prakash", "Manoj Tiwari", "Sanjay Mishra", "Ajay Srivastava", "Pankaj Dubey",
  "Naresh Chand", "Subhash Goel", "Ramesh Chandra", "Dinesh Arora", "Mukesh Bansal"
];

// Generate random goods for each shop
const generateGoods = () => {
  const goodTypes = [
    { type: "Basmati Rice", category: "Rice", unit: "kg", basePrice: 45 },
    { type: "Regular Rice", category: "Rice", unit: "kg", basePrice: 35 },
    { type: "Wheat Flour", category: "Wheat", unit: "kg", basePrice: 25 },
    { type: "White Sugar", category: "Sugar", unit: "kg", basePrice: 40 },
    { type: "Sunflower Oil", category: "Oil", unit: "liter", basePrice: 120 },
    { type: "Mustard Oil", category: "Oil", unit: "liter", basePrice: 140 },
    { type: "Toor Dal", category: "Pulses", unit: "kg", basePrice: 90 },
    { type: "Moong Dal", category: "Pulses", unit: "kg", basePrice: 95 },
    { type: "Chana Dal", category: "Pulses", unit: "kg", basePrice: 85 },
    { type: "Masoor Dal", category: "Pulses", unit: "kg", basePrice: 80 },
    { type: "Salt", category: "Other", unit: "packet", basePrice: 20 },
    { type: "Tea Powder", category: "Other", unit: "packet", basePrice: 250 }
  ];

  const selectedGoods = goodTypes
    .sort(() => 0.5 - Math.random())
    .slice(0, Math.floor(Math.random() * 6) + 4);

  return selectedGoods.map((good, index) => ({
    id: `good_${index}`,
    type: good.type,
    category: good.category as any,
    pricePerUnit: good.basePrice + Math.floor(Math.random() * 10) - 5,
    unit: good.unit,
    stockAmount: Math.floor(Math.random() * 200) + 10,
    quality: ['Premium', 'Standard', 'Economy'][Math.floor(Math.random() * 3)] as any
  }));
};

// Generate 50+ sample shops
export const sampleShops: Shop[] = Array.from({ length: 55 }, (_, index) => {
  const area = delhiAreas[index % delhiAreas.length];
  const shopType = shopTypes[index % shopTypes.length];
  const manager = managerNames[index % managerNames.length];
  
  // Add some randomness to coordinates within the area
  const latOffset = (Math.random() - 0.5) * 0.02; // ~1km radius
  const lngOffset = (Math.random() - 0.5) * 0.02;

  return {
    id: `shop_${index + 1}`,
    name: `${shopType} ${area.name} ${index + 1}`,
    address: `${Math.floor(Math.random() * 500) + 1}, ${area.name}, New Delhi, 110001`,
    coordinates: {
      lat: area.lat + latOffset,
      lng: area.lng + lngOffset
    },
    contact: {
      phone: `+91-${Math.floor(Math.random() * 9000000000) + 1000000000}`,
      email: `${manager.toLowerCase().replace(' ', '.')}@fairpriceshop.in`,
      manager: manager
    },
    goods: generateGoods(),
    averageRating: Math.round((Math.random() * 2 + 3) * 10) / 10, // Rating between 3.0-5.0
    totalReviews: Math.floor(Math.random() * 100) + 5,
    lastUpdated: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
    managerId: `manager_${index + 1}`
  };
});

export const sampleUsers: User[] = [
  {
    id: "user_1",
    name: "Aamir Khan",
    aadhaar: "123456789012",
    role: "Consumer",
    address: "Connaught Place, New Delhi",
    phone: "9876543210",
    password: "5e884898da28047151d0e56f8dc6292773603d0d6aabbdd62a11ef721d1542d8", // SHA256 of "password123"
    smsNotifications: true,
    coordinates: { lat: 28.6315, lng: 77.2167 }
  },
  {
    id: "user_2", 
    name: "Priya Sharma",
    aadhaar: "987654321098",
    role: "Shop Manager",
    address: "Karol Bagh, New Delhi",
    phone: "8765432109",
    password: "5e884898da28047151d0e56f8dc6292773603d0d6aabbdd62a11ef721d1542d8",
    smsNotifications: true,
    coordinates: { lat: 28.6519, lng: 77.1909 }
  }
];

export const sampleReviews: Review[] = [
  {
    id: "review_1",
    shopId: "shop_1",
    userId: "user_1",
    userName: "Aamir Khan",
    rating: 5,
    comment: "Excellent service and fresh products. Staff is very helpful.",
    date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: "review_2",
    shopId: "shop_1",
    userId: "user_3",
    userName: "Deepika Singh",
    rating: 4,
    comment: "Good quality rice and reasonable prices. Quick service.",
    date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString()
  }
];

export const sampleMessages: Message[] = [
  {
    id: "msg_1",
    senderId: "user_1",
    senderName: "Aamir Khan",
    senderRole: "Consumer",
    content: "Hello everyone! Looking for good quality basmati rice. Any recommendations?",
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    type: "general"
  },
  {
    id: "msg_2",
    senderId: "user_2",
    senderName: "Priya Sharma", 
    senderRole: "Shop Manager",
    content: "We have premium basmati rice available at ₹45/kg. Fresh stock arrived today!",
    timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
    type: "general"
  }
];
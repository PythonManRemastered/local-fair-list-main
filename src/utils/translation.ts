// Translation utilities for Hindi/English support
// In production, you would use Google Translate API or a proper translation service

const translations: Record<string, Record<string, string>> = {
  en: {
    // Navigation
    'nearby_shops': 'Nearby Shops',
    'add_shop': 'Add Shop',
    'profile': 'Profile',
    'marketplace': 'eMarketplace', 
    'login': 'Login',
    'register': 'Register',
    'logout': 'Logout',
    'language': 'Language',
    
    // Authentication
    'aadhaar': 'Aadhaar Number',
    'password': 'Password',
    'name': 'Name',
    'phone': 'Phone Number',
    'address': 'Address',
    'role': 'Role',
    'shop_manager': 'Shop Manager',
    'consumer': 'Consumer',
    'login_success': 'Login Successful',
    'registration_success': 'Registration Successful',
    'invalid_aadhaar': 'Invalid Aadhaar Number',
    'invalid_credentials': 'Invalid Credentials',
    
    // Shop Information
    'shop_name': 'Shop Name',
    'contact_info': 'Contact Information',
    'manager': 'Manager',
    'rating': 'Rating',
    'reviews': 'Reviews',
    'distance': 'Distance',
    'get_directions': 'Get Directions',
    'view_shop': 'View Shop',
    'available_goods': 'Available Goods',
    'price_per_unit': 'Price per Unit',
    'stock': 'Stock',
    'unit': 'Unit',
    'quality': 'Quality',
    'last_updated': 'Last Updated',
    
    // Filters
    'filter_by_crop': 'Filter by Crop Type',
    'filter_by_stock': 'Minimum Stock',
    'filter_by_distance': 'Maximum Distance (km)',
    'search_area': 'Search by Area',
    'all_crops': 'All Crops',
    'rice': 'Rice',
    'wheat': 'Wheat',
    'sugar': 'Sugar',
    'oil': 'Oil',
    'pulses': 'Pulses',
    'other': 'Other',
    
    // Reviews
    'write_review': 'Write Review',
    'your_rating': 'Your Rating',
    'review_comment': 'Review Comment',
    'submit_review': 'Submit Review',
    'no_reviews': 'No reviews yet',
    
    // Messages
    'general_discussion': 'General Discussion',
    'type_message': 'Type your message...',
    'send': 'Send',
    'no_messages': 'No messages yet',
    
    // Export
    'export_csv': 'Export to CSV',
    'export_success': 'Data exported successfully',
    
    // Common
    'submit': 'Submit',
    'cancel': 'Cancel',
    'save': 'Save',
    'edit': 'Edit',
    'delete': 'Delete',
    'search': 'Search',
    'filter': 'Filter',
    'clear': 'Clear',
    'loading': 'Loading...',
    'error': 'Error',
    'success': 'Success',
    'km': 'km',
    'kg': 'kg',
    'liter': 'liter',
    'packet': 'packet'
  },
  hi: {
    // Navigation
    'nearby_shops': 'नजदीकी दुकानें',
    'add_shop': 'दुकान जोड़ें',
    'profile': 'प्रोफ़ाइल',
    'marketplace': 'ई-मार्केटप्लेस',
    'login': 'लॉगिन',
    'register': 'रजिस्टर',
    'logout': 'लॉगआउट',
    'language': 'भाषा',
    
    // Authentication
    'aadhaar': 'आधार नंबर',
    'password': 'पासवर्ड',
    'name': 'नाम',
    'phone': 'फोन नंबर',
    'address': 'पता',
    'role': 'भूमिका',
    'shop_manager': 'दुकान प्रबंधक',
    'consumer': 'ग्राहक',
    'login_success': 'लॉगिन सफल',
    'registration_success': 'रजिस्ट्रेशन सफल',
    'invalid_aadhaar': 'गलत आधार नंबर',
    'invalid_credentials': 'गलत जानकारी',
    
    // Shop Information
    'shop_name': 'दुकान का नाम',
    'contact_info': 'संपर्क जानकारी',
    'manager': 'प्रबंधक',
    'rating': 'रेटिंग',
    'reviews': 'समीक्षाएं',
    'distance': 'दूरी',
    'get_directions': 'दिशा प्राप्त करें',
    'view_shop': 'दुकान देखें',
    'available_goods': 'उपलब्ध सामान',
    'price_per_unit': 'प्रति यूनिट कीमत',
    'stock': 'स्टॉक',
    'unit': 'इकाई',
    'quality': 'गुणवत्ता',
    'last_updated': 'अंतिम अपडेट',
    
    // Filters
    'filter_by_crop': 'फसल के प्रकार से छाँटें',
    'filter_by_stock': 'न्यूनतम स्टॉक',
    'filter_by_distance': 'अधिकतम दूरी (किमी)',
    'search_area': 'क्षेत्र से खोजें',
    'all_crops': 'सभी फसलें',
    'rice': 'चावल',
    'wheat': 'गेहूं',
    'sugar': 'चीनी',
    'oil': 'तेल',
    'pulses': 'दालें',
    'other': 'अन्य',
    
    // Reviews
    'write_review': 'समीक्षा लिखें',
    'your_rating': 'आपकी रेटिंग',
    'review_comment': 'समीक्षा टिप्पणी',
    'submit_review': 'समीक्षा जमा करें',
    'no_reviews': 'अभी तक कोई समीक्षा नहीं',
    
    // Messages
    'general_discussion': 'सामान्य चर्चा',
    'type_message': 'अपना संदेश लिखें...',
    'send': 'भेजें',
    'no_messages': 'अभी तक कोई संदेश नहीं',
    
    // Export
    'export_csv': 'CSV में निर्यात करें',
    'export_success': 'डेटा सफलतापूर्वक निर्यात किया गया',
    
    // Common
    'submit': 'जमा करें',
    'cancel': 'रद्द करें',
    'save': 'सेव करें',
    'edit': 'संपादित करें',
    'delete': 'हटाएं',
    'search': 'खोजें',
    'filter': 'छाँटें',
    'clear': 'साफ करें',
    'loading': 'लोड हो रहा है...',
    'error': 'त्रुटि',
    'success': 'सफलता',
    'km': 'किमी',
    'kg': 'किग्रा',
    'liter': 'लीटर',
    'packet': 'पैकेट'
  }
};

export const t = (key: string, language: 'en' | 'hi' = 'en'): string => {
  return translations[language][key] || key;
};

export const getCurrentLanguage = (): 'en' | 'hi' => {
  return localStorage.getItem('language') as 'en' | 'hi' || 'en';
};

export const setLanguage = (lang: 'en' | 'hi') => {
  localStorage.setItem('language', lang);
};


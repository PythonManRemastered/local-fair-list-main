import React from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useApp } from '@/contexts/AppContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { t } from '@/utils/translation';
import { 
  User, 
  Store, 
  MessageSquare, 
  Settings, 
  LogOut,
  Globe,
  Bell,
  MapPin
} from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  currentPage: string;
  onPageChange: (page: string) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, currentPage, onPageChange }) => {
  const { user, logout } = useAuth();
  const { language, setLanguage, notifications, userLocation } = useApp();

  const unreadNotifications = notifications.filter(n => !n.read && (n.userId === 'all' || n.userId === user?.id));

  const navigationItems = [
    {
      id: 'nearby',
      label: t('nearby_shops', language),
      icon: MapPin,
      description: language === 'hi' ? 'नजदीकी दुकानें खोजें' : 'Find nearby shops'
    },
    {
      id: 'marketplace',
      label: t('marketplace', language),
      icon: MessageSquare,
      description: language === 'hi' ? 'व्यापारियों से बात करें' : 'Chat with traders'
    },
    ...(user?.role === 'Shop Manager' ? [{
      id: 'add-shop',
      label: t('add_shop', language),
      icon: Store,
      description: language === 'hi' ? 'नई दुकान जोड़ें' : 'Add new shop'
    }] : []),
    {
      id: 'profile',
      label: t('profile', language),
      icon: User,
      description: language === 'hi' ? 'प्रोफाइल प्रबंधन' : 'Manage profile'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/20">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between px-4">
          {/* Logo and Title */}
          <div className="flex items-center space-x-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-primary/80 text-primary-foreground">
              <Store className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-lg font-bold">
                {language === 'hi' ? 'उचित मूल्य दुकान खोजक' : 'Fair Price Shop Finder'}
              </h1>
              <p className="text-xs text-muted-foreground">
                {language === 'hi' ? 'सरकारी राशन दुकान' : 'Government Ration Stores'}
              </p>
            </div>
          </div>

          {/* User Actions */}
          <div className="flex items-center space-x-2">
            {/* Language Toggle */}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setLanguage(language === 'en' ? 'hi' : 'en')}
              className="h-9 px-3"
            >
              <Globe className="mr-2 h-4 w-4" />
              {language === 'en' ? 'हिन्दी' : 'English'}
            </Button>

            {/* Notifications */}
            <Button variant="ghost" size="sm" className="relative">
              <Bell className="h-4 w-4" />
              {unreadNotifications.length > 0 && (
                <Badge className="absolute -right-1 -top-1 h-5 w-5 rounded-full p-0 text-xs">
                  {unreadNotifications.length}
                </Badge>
              )}
            </Button>

            {/* User Info */}
            <div className="flex items-center space-x-2">
              <div className="text-right">
                <p className="text-sm font-medium">{user?.name}</p>
                <p className="text-xs text-muted-foreground">
                  {t(user?.role === 'Shop Manager' ? 'shop_manager' : 'consumer', language)}
                </p>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={logout}
                className="h-9 px-3 text-muted-foreground hover:text-destructive"
              >
                <LogOut className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar Navigation */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardContent className="p-4">
                <div className="space-y-2">
                  {navigationItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = currentPage === item.id;
                    
                    return (
                      <Button
                        key={item.id}
                        variant={isActive ? "default" : "ghost"}
                        className={`w-full justify-start h-auto p-3 ${
                          isActive ? "shadow-sm" : ""
                        }`}
                        onClick={() => onPageChange(item.id)}
                      >
                        <div className="flex items-start space-x-3">
                          <Icon className="h-5 w-5 mt-0.5 flex-shrink-0" />
                          <div className="text-left">
                            <div className="font-medium">{item.label}</div>
                            <div className="text-xs text-muted-foreground mt-1">
                              {item.description}
                            </div>
                          </div>
                        </div>
                      </Button>
                    );
                  })}
                </div>

                <Separator className="my-4" />

                {/* Location Info */}
                {userLocation && (
                  <div className="text-center p-3 bg-secondary/20 rounded-lg">
                    <MapPin className="h-4 w-4 mx-auto mb-1 text-muted-foreground" />
                    <p className="text-xs text-muted-foreground">
                      {language === 'hi' ? 'स्थान सक्रिय' : 'Location Active'}
                    </p>
                    <p className="text-xs font-mono">
                      {userLocation.lat.toFixed(4)}, {userLocation.lng.toFixed(4)}
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Layout;
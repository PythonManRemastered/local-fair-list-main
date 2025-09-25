import React, { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useApp } from '@/contexts/AppContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { t } from '@/utils/translation';
import { geocodeAddress } from '@/utils/distance';
import { 
  User, 
  Phone, 
  MapPin, 
  CreditCard, 
  Settings,
  Bell,
  Shield,
  Save,
  Eye,
  EyeOff
} from 'lucide-react';
import { toast } from '@/hooks/use-toast';

const Profile: React.FC = () => {
  const { user, updateProfile } = useAuth();
  const { language, notifications } = useApp();
  const [isEditing, setIsEditing] = useState(false);
  const [showAadhaar, setShowAadhaar] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const [profileData, setProfileData] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    address: user?.address || '',
    smsNotifications: user?.smsNotifications || true
  });

  const userNotifications = notifications.filter(n => 
    n.userId === 'all' || n.userId === user?.id
  );
  const unreadCount = userNotifications.filter(n => !n.read).length;

  const handleSave = async () => {
    if (!user) return;

    setIsLoading(true);
    
    try {
      // Update coordinates if address changed
      let coordinates = user.coordinates;
      if (profileData.address !== user.address) {
        const newCoordinates = await geocodeAddress(profileData.address);
        if (newCoordinates) {
          coordinates = newCoordinates;
        }
      }

      updateProfile({
        ...profileData,
        coordinates
      });

      setIsEditing(false);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update profile. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancel = () => {
    setProfileData({
      name: user?.name || '',
      phone: user?.phone || '',
      address: user?.address || '',
      smsNotifications: user?.smsNotifications || true
    });
    setIsEditing(false);
  };

  const maskAadhaar = (aadhaar: string) => {
    if (!aadhaar) return '';
    return `XXXX XXXX ${aadhaar.slice(-4)}`;
  };

  if (!user) {
    return (
      <Card>
        <CardContent className="text-center py-12">
          <User className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-medium mb-2">
            {language === 'hi' ? 'प्रोफ़ाइल लोड नहीं हो सकी' : 'Profile Not Found'}
          </h3>
          <p className="text-muted-foreground">
            {language === 'hi' 
              ? 'कृपया फिर से लॉगिन करें'
              : 'Please login again'
            }
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
            {t('profile', language)}
          </h1>
          <p className="text-muted-foreground mt-1">
            {language === 'hi' 
              ? 'अपनी व्यक्तिगत जानकारी प्रबंधित करें'
              : 'Manage your personal information'
            }
          </p>
        </div>
        <div className="flex items-center space-x-2">
          {!isEditing ? (
            <Button onClick={() => setIsEditing(true)}>
              <Settings className="h-4 w-4 mr-2" />
              {language === 'hi' ? 'संपादित करें' : 'Edit Profile'}
            </Button>
          ) : (
            <>
              <Button variant="outline" onClick={handleCancel}>
                {t('cancel', language)}
              </Button>
              <Button onClick={handleSave} disabled={isLoading}>
                <Save className="h-4 w-4 mr-2" />
                {isLoading ? t('loading', language) : t('save', language)}
              </Button>
            </>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Information */}
        <div className="lg:col-span-2 space-y-6">
          {/* Basic Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <User className="h-5 w-5" />
                <span>
                  {language === 'hi' ? 'व्यक्तिगत जानकारी' : 'Personal Information'}
                </span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="name">{t('name', language)}</Label>
                  <Input
                    id="name"
                    type="text"
                    value={profileData.name}
                    onChange={(e) => setProfileData({...profileData, name: e.target.value})}
                    disabled={!isEditing}
                    className="mt-1"
                  />
                </div>
                
                <div>
                  <Label htmlFor="role">{t('role', language)}</Label>
                  <div className="mt-1">
                    <Badge variant="secondary" className="text-sm">
                      <User className="h-3 w-3 mr-1" />
                      {t(user.role === 'Shop Manager' ? 'shop_manager' : 'consumer', language)}
                    </Badge>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="phone">
                    <Phone className="h-4 w-4 inline mr-1" />
                    {t('phone', language)}
                  </Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={profileData.phone}
                    onChange={(e) => setProfileData({...profileData, phone: e.target.value})}
                    disabled={!isEditing}
                    className="mt-1"
                  />
                </div>
                
                <div>
                  <Label htmlFor="aadhaar">
                    <CreditCard className="h-4 w-4 inline mr-1" />
                    {t('aadhaar', language)}
                  </Label>
                  <div className="flex items-center space-x-2 mt-1">
                    <Input
                      id="aadhaar"
                      type="text"
                      value={showAadhaar ? user.aadhaar : maskAadhaar(user.aadhaar)}
                      disabled
                      className="font-mono"
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => setShowAadhaar(!showAadhaar)}
                    >
                      {showAadhaar ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </Button>
                  </div>
                </div>
              </div>

              <div>
                <Label htmlFor="address">
                  <MapPin className="h-4 w-4 inline mr-1" />
                  {t('address', language)}
                </Label>
                <Textarea
                  id="address"
                  value={profileData.address}
                  onChange={(e) => setProfileData({...profileData, address: e.target.value})}
                  disabled={!isEditing}
                  className="mt-1 resize-none"
                  rows={3}
                />
              </div>

              {user.coordinates && (
                <div>
                  <Label>
                    <MapPin className="h-4 w-4 inline mr-1" />
                    {language === 'hi' ? 'स्थान निर्देशांक' : 'Location Coordinates'}
                  </Label>
                  <div className="mt-1 flex items-center space-x-4 text-sm text-muted-foreground">
                    <span>
                      {language === 'hi' ? 'अक्षांश' : 'Latitude'}: {user.coordinates.lat.toFixed(6)}
                    </span>
                    <span>
                      {language === 'hi' ? 'देशांतर' : 'Longitude'}: {user.coordinates.lng.toFixed(6)}
                    </span>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Notification Settings */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Bell className="h-5 w-5" />
                <span>
                  {language === 'hi' ? 'सूचना सेटिंग्स' : 'Notification Settings'}
                </span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">
                    {language === 'hi' ? 'SMS सूचनाएं' : 'SMS Notifications'}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {language === 'hi' 
                      ? 'नई दुकान और स्टॉक अपडेट की सूचना प्राप्त करें'
                      : 'Receive notifications about new shops and stock updates'
                    }
                  </p>
                </div>
                <Switch
                  checked={profileData.smsNotifications}
                  onCheckedChange={(checked) => 
                    setProfileData({...profileData, smsNotifications: Boolean(checked)})
                  }
                  disabled={!isEditing}
                />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Account Status */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Shield className="h-5 w-5" />
                <span>
                  {language === 'hi' ? 'खाता स्थिति' : 'Account Status'}
                </span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm">
                    {language === 'hi' ? 'खाता सत्यापित' : 'Account Verified'}
                  </span>
                  <Badge variant="default" className="bg-green-100 text-green-800">
                    {language === 'hi' ? 'हां' : 'Yes'}
                  </Badge>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm">
                    {language === 'hi' ? 'SMS सक्रिय' : 'SMS Active'}
                  </span>
                  <Badge 
                    variant={user.smsNotifications ? "default" : "secondary"}
                    className={user.smsNotifications ? "bg-green-100 text-green-800" : ""}
                  >
                    {user.smsNotifications 
                      ? (language === 'hi' ? 'हां' : 'Yes')
                      : (language === 'hi' ? 'नहीं' : 'No')
                    }
                  </Badge>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm">
                    {language === 'hi' ? 'स्थान सेवा' : 'Location Service'}
                  </span>
                  <Badge 
                    variant={user.coordinates ? "default" : "secondary"}
                    className={user.coordinates ? "bg-green-100 text-green-800" : ""}
                  >
                    {user.coordinates 
                      ? (language === 'hi' ? 'सक्रिय' : 'Active')
                      : (language === 'hi' ? 'निष्क्रिय' : 'Inactive')
                    }
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Recent Notifications */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Bell className="h-5 w-5" />
                  <span>
                    {language === 'hi' ? 'हाल की सूचनाएं' : 'Recent Notifications'}
                  </span>
                </div>
                {unreadCount > 0 && (
                  <Badge variant="destructive" className="text-xs">
                    {unreadCount}
                  </Badge>
                )}
              </CardTitle>
            </CardHeader>
            <CardContent>
              {userNotifications.length === 0 ? (
                <p className="text-sm text-muted-foreground text-center py-4">
                  {language === 'hi' ? 'कोई सूचना नहीं' : 'No notifications'}
                </p>
              ) : (
                <div className="space-y-3">
                  {userNotifications.slice(0, 5).map((notification) => (
                    <div 
                      key={notification.id}
                      className={`p-3 rounded-lg border ${
                        notification.read 
                          ? 'bg-secondary/20' 
                          : 'bg-primary/5 border-primary/20'
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <p className="text-sm font-medium">
                            {notification.title}
                          </p>
                          <p className="text-xs text-muted-foreground mt-1">
                            {notification.message}
                          </p>
                          <p className="text-xs text-muted-foreground mt-2">
                            {new Date(notification.timestamp).toLocaleDateString()}
                          </p>
                        </div>
                        {!notification.read && (
                          <div className="h-2 w-2 bg-primary rounded-full mt-1"></div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Quick Stats */}
          {user.role === 'Shop Manager' && (
            <Card>
              <CardHeader>
                <CardTitle>
                  {language === 'hi' ? 'त्वरित आंकड़े' : 'Quick Stats'}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center">
                  <p className="text-2xl font-bold">0</p>
                  <p className="text-sm text-muted-foreground">
                    {language === 'hi' ? 'प्रबंधित दुकानें' : 'Shops Managed'}
                  </p>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;
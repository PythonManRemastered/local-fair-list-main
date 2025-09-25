import React, { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useApp } from '@/contexts/AppContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { t } from '@/utils/translation';
import { Store, UserPlus, LogIn, Globe } from 'lucide-react';

const AuthForm: React.FC = () => {
  const { login, register } = useAuth();
  const { language, setLanguage } = useApp();
  const [isLoading, setIsLoading] = useState(false);

  // Login form state
  const [loginData, setLoginData] = useState({
    aadhaar: '',
    password: ''
  });

  // Registration form state
  const [registerData, setRegisterData] = useState({
    name: '',
    aadhaar: '',
    role: 'Consumer' as 'Consumer' | 'Shop Manager',
    address: '',
    phone: '',
    password: '',
    confirmPassword: '',
    smsNotifications: true
  });

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      await login(loginData.aadhaar, loginData.password);
    } finally {
      setIsLoading(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (registerData.password !== registerData.confirmPassword) {
      return;
    }

    setIsLoading(true);
    
    try {
      const { confirmPassword, ...userData } = registerData;
      await register(userData);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-background to-primary/5 p-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-primary/80 text-primary-foreground shadow-lg">
              <Store className="h-8 w-8" />
            </div>
          </div>
          <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
            {language === 'hi' ? 'उचित मूल्य दुकान खोजक' : 'Fair Price Shop Finder'}
          </h1>
          <p className="text-muted-foreground mt-2">
            {language === 'hi' ? 'सरकारी राशन दुकान प्रणाली' : 'Government Ration Shop System'}
          </p>
        </div>

        {/* Language Toggle */}
        <div className="flex justify-center mb-6">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setLanguage(language === 'en' ? 'hi' : 'en')}
            className="h-9 px-4"
          >
            <Globe className="mr-2 h-4 w-4" />
            {language === 'en' ? 'हिन्दी' : 'English'}
          </Button>
        </div>

        {/* Auth Tabs */}
        <Card className="shadow-xl border-0 bg-card/95 backdrop-blur">
          <Tabs defaultValue="login" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-6">
              <TabsTrigger value="login" className="flex items-center space-x-2">
                <LogIn className="h-4 w-4" />
                <span>{t('login', language)}</span>
              </TabsTrigger>
              <TabsTrigger value="register" className="flex items-center space-x-2">
                <UserPlus className="h-4 w-4" />
                <span>{t('register', language)}</span>
              </TabsTrigger>
            </TabsList>

            {/* Login Tab */}
            <TabsContent value="login">
              <CardHeader className="pb-4">
                <CardTitle className="text-center">
                  {language === 'hi' ? 'अपने खाते में लॉगिन करें' : 'Login to Your Account'}
                </CardTitle>
                <CardDescription className="text-center">
                  {language === 'hi' 
                    ? 'अपना आधार नंबर और पासवर्ड डालें'
                    : 'Enter your Aadhaar number and password'
                  }
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleLogin} className="space-y-4">
                  <div>
                    <Label htmlFor="login-aadhaar">{t('aadhaar', language)} *</Label>
                    <Input
                      id="login-aadhaar"
                      type="text"
                      placeholder="123456789012"
                      maxLength={12}
                      value={loginData.aadhaar}
                      onChange={(e) => setLoginData(prev => ({ ...prev, aadhaar: e.target.value }))}
                      required
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="login-password">{t('password', language)} *</Label>
                    <Input
                      id="login-password"
                      type="password"
                      value={loginData.password}
                      onChange={(e) => setLoginData(prev => ({ ...prev, password: e.target.value }))}
                      required
                      className="mt-1"
                    />
                  </div>
                  <Button type="submit" className="w-full" disabled={isLoading}>
                    {isLoading ? t('loading', language) : t('login', language)}
                  </Button>
                </form>
              </CardContent>
            </TabsContent>

            {/* Register Tab */}
            <TabsContent value="register">
              <CardHeader className="pb-4">
                <CardTitle className="text-center">
                  {language === 'hi' ? 'नया खाता बनाएं' : 'Create New Account'}
                </CardTitle>
                <CardDescription className="text-center">
                  {language === 'hi' 
                    ? 'अपनी जानकारी भरें और खाता बनाएं'
                    : 'Fill in your details to create an account'
                  }
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleRegister} className="space-y-4">
                  <div>
                    <Label htmlFor="register-name">{t('name', language)} *</Label>
                    <Input
                      id="register-name"
                      type="text"
                      value={registerData.name}
                      onChange={(e) => setRegisterData(prev => ({ ...prev, name: e.target.value }))}
                      required
                      className="mt-1"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="register-aadhaar">{t('aadhaar', language)} *</Label>
                    <Input
                      id="register-aadhaar"
                      type="text"
                      placeholder="123456789012"
                      maxLength={12}
                      value={registerData.aadhaar}
                      onChange={(e) => setRegisterData(prev => ({ ...prev, aadhaar: e.target.value }))}
                      required
                      className="mt-1"
                    />
                  </div>

                  <div>
                    <Label htmlFor="register-role">{t('role', language)} *</Label>
                    <Select
                      value={registerData.role}
                      onValueChange={(value: 'Consumer' | 'Shop Manager') => 
                        setRegisterData(prev => ({ ...prev, role: value }))
                      }
                    >
                      <SelectTrigger className="mt-1">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Consumer">
                          {t('consumer', language)}
                        </SelectItem>
                        <SelectItem value="Shop Manager">
                          {t('shop_manager', language)}
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="register-phone">{t('phone', language)} *</Label>
                    <Input
                      id="register-phone"
                      type="tel"
                      placeholder="9876543210"
                      maxLength={10}
                      value={registerData.phone}
                      onChange={(e) => setRegisterData(prev => ({ ...prev, phone: e.target.value }))}
                      required
                      className="mt-1"
                    />
                  </div>

                  <div>
                    <Label htmlFor="register-address">{t('address', language)} *</Label>
                    <Textarea
                      id="register-address"
                      value={registerData.address}
                      onChange={(e) => setRegisterData(prev => ({ ...prev, address: e.target.value }))}
                      required
                      className="mt-1 resize-none"
                      rows={2}
                    />
                  </div>

                  <div>
                    <Label htmlFor="register-password">{t('password', language)} *</Label>
                    <Input
                      id="register-password"
                      type="password"
                      value={registerData.password}
                      onChange={(e) => setRegisterData(prev => ({ ...prev, password: e.target.value }))}
                      required
                      className="mt-1"
                    />
                  </div>

                  <div>
                    <Label htmlFor="register-confirm-password">
                      {language === 'hi' ? 'पासवर्ड कन्फर्म करें' : 'Confirm Password'} *
                    </Label>
                    <Input
                      id="register-confirm-password"
                      type="password"
                      value={registerData.confirmPassword}
                      onChange={(e) => setRegisterData(prev => ({ ...prev, confirmPassword: e.target.value }))}
                      required
                      className="mt-1"
                    />
                  </div>

                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="sms-notifications"
                      checked={registerData.smsNotifications}
                      onCheckedChange={(checked) => 
                        setRegisterData(prev => ({ ...prev, smsNotifications: checked as boolean }))
                      }
                    />
                    <Label htmlFor="sms-notifications" className="text-sm">
                      {language === 'hi' 
                        ? 'SMS नोटिफिकेशन प्राप्त करें'
                        : 'Receive SMS notifications'
                      }
                    </Label>
                  </div>

                  <Button type="submit" className="w-full" disabled={isLoading}>
                    {isLoading ? t('loading', language) : t('register', language)}
                  </Button>
                </form>
              </CardContent>
            </TabsContent>
          </Tabs>
        </Card>
      </div>
    </div>
  );
};

export default AuthForm;
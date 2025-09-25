import React, { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useApp } from '@/contexts/AppContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { t } from '@/utils/translation';
import { geocodeAddress } from '@/utils/distance';
import { Good } from '@/types';
import { 
  Store, 
  MapPin, 
  Plus, 
  Minus, 
  Package,
  Phone,
  Mail,
  User,
  IndianRupee
} from 'lucide-react';
import { toast } from '@/hooks/use-toast';

const AddShop: React.FC = () => {
  const { user } = useAuth();
  const { language, addShop } = useApp();
  const [isLoading, setIsLoading] = useState(false);

  const [shopData, setShopData] = useState({
    name: '',
    address: '',
    managerName: user?.name || '',
    phone: user?.phone || '',
    email: ''
  });

  const [goods, setGoods] = useState<Omit<Good, 'id'>[]>([
    {
      type: '',
      category: 'Rice' as const,
      pricePerUnit: 0,
      unit: 'kg',
      stockAmount: 0,
      quality: 'Standard' as const
    }
  ]);

  const handleAddGood = () => {
    setGoods([...goods, {
      type: '',
      category: 'Rice' as const,
      pricePerUnit: 0,
      unit: 'kg',
      stockAmount: 0,
      quality: 'Standard' as const
    }]);
  };

  const handleRemoveGood = (index: number) => {
    if (goods.length > 1) {
      setGoods(goods.filter((_, i) => i !== index));
    }
  };

  const handleGoodChange = (index: number, field: keyof Omit<Good, 'id'>, value: any) => {
    const updatedGoods = goods.map((good, i) => 
      i === index ? { ...good, [field]: value } : good
    );
    setGoods(updatedGoods);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!user || user.role !== 'Shop Manager') {
      toast({
        title: "Access Denied",
        description: "Only shop managers can add shops",
        variant: "destructive"
      });
      return;
    }

    // Validation
    if (!shopData.name.trim() || !shopData.address.trim()) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields",
        variant: "destructive"
      });
      return;
    }

    const validGoods = goods.filter(good => 
      good.type.trim() && good.pricePerUnit > 0 && good.stockAmount >= 0
    );

    if (validGoods.length === 0) {
      toast({
        title: "No Valid Goods",
        description: "Please add at least one item with valid information",
        variant: "destructive"
      });
      return;
    }

    setIsLoading(true);

    try {
      // Get coordinates for the address
      const coordinates = await geocodeAddress(shopData.address);
      
      if (!coordinates) {
        toast({
          title: "Location Error",
          description: "Could not find coordinates for the address. Using default location.",
          variant: "destructive"
        });
      }

      // Create shop data
      const newShop = {
        name: shopData.name.trim(),
        address: shopData.address.trim(),
        coordinates: coordinates || { lat: 28.6139, lng: 77.2090 },
        contact: {
          phone: shopData.phone.trim(),
          email: shopData.email.trim() || undefined,
          manager: shopData.managerName.trim()
        },
        goods: validGoods.map((good, index) => ({
          ...good,
          id: `good_${Date.now()}_${index}`,
          type: good.type.trim()
        })),
        averageRating: 0,
        totalReviews: 0,
        lastUpdated: new Date().toISOString(),
        managerId: user.id
      };

      addShop(newShop);

      // Reset form
      setShopData({
        name: '',
        address: '',
        managerName: user.name,
        phone: user.phone,
        email: ''
      });
      
      setGoods([{
        type: '',
        category: 'Rice' as const,
        pricePerUnit: 0,
        unit: 'kg',
        stockAmount: 0,
        quality: 'Standard' as const
      }]);

    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to add shop. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  const categories = [
    { value: 'Rice', label: t('rice', language) },
    { value: 'Wheat', label: t('wheat', language) },
    { value: 'Sugar', label: t('sugar', language) },
    { value: 'Oil', label: t('oil', language) },
    { value: 'Pulses', label: t('pulses', language) },
    { value: 'Other', label: t('other', language) }
  ];

  const qualities = [
    { value: 'Premium', label: 'Premium' },
    { value: 'Standard', label: 'Standard' },
    { value: 'Economy', label: 'Economy' }
  ];

  const units = [
    { value: 'kg', label: t('kg', language) },
    { value: 'liter', label: t('liter', language) },
    { value: 'packet', label: t('packet', language) }
  ];

  if (!user || user.role !== 'Shop Manager') {
    return (
      <Card>
        <CardContent className="text-center py-12">
          <Store className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-medium mb-2">
            {language === 'hi' ? 'पहुंच अस्वीकृत' : 'Access Denied'}
          </h3>
          <p className="text-muted-foreground">
            {language === 'hi' 
              ? 'केवल दुकानदार ही दुकान जोड़ सकते हैं'
              : 'Only shop managers can add shops'
            }
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
          {t('add_shop', language)}
        </h1>
        <p className="text-muted-foreground mt-1">
          {language === 'hi' 
            ? 'नई उचित मूल्य दुकान की जानकारी जोड़ें'
            : 'Add new fair price shop information'
          }
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Shop Basic Information */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Store className="h-5 w-5" />
              <span>
                {language === 'hi' ? 'दुकान की बुनियादी जानकारी' : 'Shop Basic Information'}
              </span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="shop-name">{t('shop_name', language)} *</Label>
                <Input
                  id="shop-name"
                  type="text"
                  value={shopData.name}
                  onChange={(e) => setShopData({...shopData, name: e.target.value})}
                  required
                  className="mt-1"
                />
              </div>
              
              <div>
                <Label htmlFor="manager-name">{t('manager', language)} *</Label>
                <Input
                  id="manager-name"
                  type="text"
                  value={shopData.managerName}
                  onChange={(e) => setShopData({...shopData, managerName: e.target.value})}
                  required
                  className="mt-1"
                />
              </div>
            </div>

            <div>
              <Label htmlFor="address">{t('address', language)} *</Label>
              <Textarea
                id="address"
                value={shopData.address}
                onChange={(e) => setShopData({...shopData, address: e.target.value})}
                required
                className="mt-1 resize-none"
                rows={3}
                placeholder={language === 'hi' 
                  ? 'पूरा पता जिसमें पिन कोड भी हो'
                  : 'Complete address including pin code'
                }
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="phone">
                  <Phone className="h-4 w-4 inline mr-1" />
                  {t('phone', language)} *
                </Label>
                <Input
                  id="phone"
                  type="tel"
                  value={shopData.phone}
                  onChange={(e) => setShopData({...shopData, phone: e.target.value})}
                  required
                  className="mt-1"
                />
              </div>
              
              <div>
                <Label htmlFor="email">
                  <Mail className="h-4 w-4 inline mr-1" />
                  {language === 'hi' ? 'ईमेल (वैकल्पिक)' : 'Email (Optional)'}
                </Label>
                <Input
                  id="email"
                  type="email"
                  value={shopData.email}
                  onChange={(e) => setShopData({...shopData, email: e.target.value})}
                  className="mt-1"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Goods Information */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center space-x-2">
                <Package className="h-5 w-5" />
                <span>{t('available_goods', language)}</span>
              </CardTitle>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleAddGood}
                className="flex items-center space-x-2"
              >
                <Plus className="h-4 w-4" />
                <span>{language === 'hi' ? 'वस्तु जोड़ें' : 'Add Item'}</span>
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            {goods.map((good, index) => (
              <div key={index} className="border rounded-lg p-4 space-y-4">
                <div className="flex items-center justify-between">
                  <Badge variant="outline">
                    {language === 'hi' ? 'वस्तु' : 'Item'} #{index + 1}
                  </Badge>
                  {goods.length > 1 && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => handleRemoveGood(index)}
                      className="text-destructive hover:text-destructive"
                    >
                      <Minus className="h-4 w-4" />
                    </Button>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div>
                    <Label>
                      {language === 'hi' ? 'वस्तु का नाम' : 'Item Name'} *
                    </Label>
                    <Input
                      type="text"
                      value={good.type}
                      onChange={(e) => handleGoodChange(index, 'type', e.target.value)}
                      required
                      className="mt-1"
                      placeholder={language === 'hi' ? 'जैसे: बासमती चावल' : 'e.g: Basmati Rice'}
                    />
                  </div>

                  <div>
                    <Label>{language === 'hi' ? 'श्रेणी' : 'Category'} *</Label>
                    <Select
                      value={good.category}
                      onValueChange={(value: any) => handleGoodChange(index, 'category', value)}
                    >
                      <SelectTrigger className="mt-1">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {categories.map((category) => (
                          <SelectItem key={category.value} value={category.value}>
                            {category.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label>{t('quality', language)} *</Label>
                    <Select
                      value={good.quality}
                      onValueChange={(value: any) => handleGoodChange(index, 'quality', value)}
                    >
                      <SelectTrigger className="mt-1">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {qualities.map((quality) => (
                          <SelectItem key={quality.value} value={quality.value}>
                            {quality.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label>
                      <IndianRupee className="h-4 w-4 inline mr-1" />
                      {t('price_per_unit', language)} *
                    </Label>
                    <Input
                      type="number"
                      min="0"
                      step="0.01"
                      value={good.pricePerUnit || ''}
                      onChange={(e) => handleGoodChange(index, 'pricePerUnit', parseFloat(e.target.value) || 0)}
                      required
                      className="mt-1"
                    />
                  </div>

                  <div>
                    <Label>{t('unit', language)} *</Label>
                    <Select
                      value={good.unit}
                      onValueChange={(value) => handleGoodChange(index, 'unit', value)}
                    >
                      <SelectTrigger className="mt-1">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {units.map((unit) => (
                          <SelectItem key={unit.value} value={unit.value}>
                            {unit.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label>{t('stock', language)} *</Label>
                    <Input
                      type="number"
                      min="0"
                      value={good.stockAmount || ''}
                      onChange={(e) => handleGoodChange(index, 'stockAmount', parseInt(e.target.value) || 0)}
                      required
                      className="mt-1"
                    />
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Submit Button */}
        <div className="flex justify-end space-x-4">
          <Button
            type="button"
            variant="outline"
            onClick={() => {
              setShopData({
                name: '',
                address: '',
                managerName: user?.name || '',
                phone: user?.phone || '',
                email: ''
              });
              setGoods([{
                type: '',
                category: 'Rice' as const,
                pricePerUnit: 0,
                unit: 'kg',
                stockAmount: 0,
                quality: 'Standard' as const
              }]);
            }}
          >
            {t('clear', language)}
          </Button>
          
          <Button type="submit" disabled={isLoading}>
            {isLoading ? t('loading', language) : t('add_shop', language)}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default AddShop;
import React, { useState, useMemo } from 'react';
import { useApp } from '@/contexts/AppContext';
import { Shop } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import ShopCard from './ShopCard';
import { t } from '@/utils/translation';
import { exportAllShopsToCSV } from '@/utils/csv';
import { 
  Search, 
  Filter, 
  MapPin, 
  Package, 
  Download,
  RefreshCw,
  Store
} from 'lucide-react';
import { toast } from '@/hooks/use-toast';

const NearbyShops: React.FC = () => {
  const { language, getShopsWithDistance, getUserLocation } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [minStock, setMinStock] = useState([0]);
  const [maxDistance, setMaxDistance] = useState([50]);
  const [showFilters, setShowFilters] = useState(false);

  const shopsWithDistance = getShopsWithDistance();

  const filteredShops = useMemo(() => {
    return shopsWithDistance.filter((shop: Shop & { distance?: number }) => {
      // Search term filter
      if (searchTerm) {
        const searchLower = searchTerm.toLowerCase();
        const matchesSearch = 
          shop.name.toLowerCase().includes(searchLower) ||
          shop.address.toLowerCase().includes(searchLower) ||
          shop.contact.manager.toLowerCase().includes(searchLower) ||
          shop.goods.some(good => 
            good.type.toLowerCase().includes(searchLower) ||
            good.category.toLowerCase().includes(searchLower)
          );
        if (!matchesSearch) return false;
      }

      // Category filter
      if (selectedCategory !== 'all') {
        const hasCategory = shop.goods.some(good => 
          good.category.toLowerCase() === selectedCategory.toLowerCase()
        );
        if (!hasCategory) return false;
      }

      // Stock filter
      const hasMinStock = shop.goods.some(good => good.stockAmount >= minStock[0]);
      if (!hasMinStock) return false;

      // Distance filter
      if (shop.distance !== undefined && shop.distance > maxDistance[0]) {
        return false;
      }

      return true;
    });
  }, [shopsWithDistance, searchTerm, selectedCategory, minStock, maxDistance]);

  // Get nearby shops with stock (first 5)
  const nearbyShopsWithStock = filteredShops
    .filter(shop => shop.goods.some(good => good.stockAmount > 0))
    .slice(0, 5);

  const totalShops = filteredShops.length;
  const shopsWithStock = filteredShops.filter(shop => 
    shop.goods.some(good => good.stockAmount > 0)
  ).length;

  const handleExportAll = () => {
    exportAllShopsToCSV(filteredShops);
    toast({
      title: t('export_success', language),
      description: `${filteredShops.length} shops data exported successfully`
    });
  };

  const handleRefreshLocation = () => {
    getUserLocation();
    toast({
      title: language === 'hi' ? 'स्थान अपडेट हो रहा है' : 'Updating Location',
      description: language === 'hi' ? 'कृपया प्रतीक्षा करें...' : 'Please wait...'
    });
  };

  const categories = [
    { value: 'all', label: t('all_crops', language) },
    { value: 'rice', label: t('rice', language) },
    { value: 'wheat', label: t('wheat', language) },
    { value: 'sugar', label: t('sugar', language) },
    { value: 'oil', label: t('oil', language) },
    { value: 'pulses', label: t('pulses', language) },
    { value: 'other', label: t('other', language) }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
            {t('nearby_shops', language)}
          </h1>
          <p className="text-muted-foreground mt-1">
            {language === 'hi' 
              ? 'अपने आस-पास की सरकारी उचित मूल्य दुकानें खोजें'
              : 'Find government fair price shops near you'
            }
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm" onClick={handleRefreshLocation}>
            <RefreshCw className="h-4 w-4 mr-2" />
            {language === 'hi' ? 'स्थान अपडेट करें' : 'Update Location'}
          </Button>
          <Button variant="outline" size="sm" onClick={handleExportAll}>
            <Download className="h-4 w-4 mr-2" />
            {t('export_csv', language)}
          </Button>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="flex items-center p-6">
            <Store className="h-8 w-8 text-primary mr-3" />
            <div>
              <p className="text-2xl font-bold">{totalShops}</p>
              <p className="text-xs text-muted-foreground">
                {language === 'hi' ? 'कुल दुकानें' : 'Total Shops'}
              </p>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="flex items-center p-6">
            <Package className="h-8 w-8 text-green-600 mr-3" />
            <div>
              <p className="text-2xl font-bold">{shopsWithStock}</p>
              <p className="text-xs text-muted-foreground">
                {language === 'hi' ? 'स्टॉक के साथ' : 'With Stock'}
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center p-6">
            <MapPin className="h-8 w-8 text-blue-600 mr-3" />
            <div>
              <p className="text-2xl font-bold">
                {nearbyShopsWithStock.length > 0 
                  ? `${nearbyShopsWithStock[0].distance?.toFixed(1) || '0.0'} km`
                  : 'N/A'
                }
              </p>
              <p className="text-xs text-muted-foreground">
                {language === 'hi' ? 'निकटतम दुकान' : 'Nearest Shop'}
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center p-6">
            <Filter className="h-8 w-8 text-orange-600 mr-3" />
            <div>
              <p className="text-2xl font-bold">{filteredShops.length}</p>
              <p className="text-xs text-muted-foreground">
                {language === 'hi' ? 'फ़िल्टर किए गए' : 'Filtered Results'}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center space-x-2">
              <Search className="h-5 w-5" />
              <span>{t('search', language)} & {t('filter', language)}</span>
            </CardTitle>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowFilters(!showFilters)}
            >
              <Filter className="h-4 w-4 mr-2" />
              {showFilters 
                ? (language === 'hi' ? 'फ़िल्टर छुपाएं' : 'Hide Filters')
                : (language === 'hi' ? 'फ़िल्टर दिखाएं' : 'Show Filters')
              }
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {/* Search */}
            <div>
              <Label htmlFor="search">{t('search_area', language)}</Label>
              <Input
                id="search"
                type="text"
                placeholder={language === 'hi' 
                  ? 'दुकान का नाम, पता या वस्तु खोजें...'
                  : 'Search by shop name, address, or item...'
                }
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="mt-1"
              />
            </div>

            {showFilters && (
              <>
                <Separator />
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {/* Category Filter */}
                  <div>
                    <Label>{t('filter_by_crop', language)}</Label>
                    <Select value={selectedCategory} onValueChange={setSelectedCategory}>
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

                  {/* Stock Filter */}
                  <div>
                    <Label>{t('filter_by_stock', language)}: {minStock[0]} {t('kg', language)}</Label>
                    <Slider
                      value={minStock}
                      onValueChange={setMinStock}
                      max={100}
                      step={5}
                      className="mt-3"
                    />
                  </div>

                  {/* Distance Filter */}
                  <div>
                    <Label>{t('filter_by_distance', language)}: {maxDistance[0]} {t('km', language)}</Label>
                    <Slider
                      value={maxDistance}
                      onValueChange={setMaxDistance}
                      max={100}
                      step={5}
                      className="mt-3"
                    />
                  </div>
                </div>

                <div className="flex space-x-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setSearchTerm('');
                      setSelectedCategory('all');
                      setMinStock([0]);
                      setMaxDistance([50]);
                    }}
                  >
                    {t('clear', language)}
                  </Button>
                </div>
              </>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Priority Section - Nearest Shops with Stock */}
      {nearbyShopsWithStock.length > 0 && (
        <div>
          <div className="flex items-center space-x-2 mb-4">
            <Badge variant="default" className="bg-green-100 text-green-800">
              {language === 'hi' ? 'प्राथमिकता' : 'Priority'}
            </Badge>
            <h2 className="text-xl font-semibold">
              {language === 'hi' 
                ? 'निकटतम दुकानें (स्टॉक के साथ)'
                : 'Nearest Shops (With Stock)'
              }
            </h2>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {nearbyShopsWithStock.map((shop) => (
              <ShopCard key={shop.id} shop={shop} showDistance={true} />
            ))}
          </div>
        </div>
      )}

      {/* All Shops */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold">
            {language === 'hi' ? 'सभी दुकानें' : 'All Shops'}
            <span className="text-sm text-muted-foreground ml-2">
              ({filteredShops.length} {language === 'hi' ? 'परिणाम' : 'results'})
            </span>
          </h2>
        </div>

        {filteredShops.length === 0 ? (
          <Card>
            <CardContent className="text-center py-12">
              <Store className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-medium mb-2">
                {language === 'hi' ? 'कोई दुकान नहीं मिली' : 'No Shops Found'}
              </h3>
              <p className="text-muted-foreground">
                {language === 'hi' 
                  ? 'अपने फ़िल्टर को बदलने की कोशिश करें या अलग क्षेत्र खोजें'
                  : 'Try adjusting your filters or search in a different area'
                }
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredShops.map((shop) => (
              <ShopCard key={shop.id} shop={shop} showDistance={true} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default NearbyShops;
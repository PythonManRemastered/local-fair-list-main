import React, { useState } from 'react';
import { Shop, Review } from '@/types';
import { useAuth } from '@/contexts/AuthContext';
import { useApp } from '@/contexts/AppContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { t } from '@/utils/translation';
import { exportShopToCSV } from '@/utils/csv';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Star, 
  Navigation, 
  Download, 
  MessageSquare,
  User,
  Package,
  Clock,
  IndianRupee
} from 'lucide-react';
import { toast } from '@/hooks/use-toast';

interface ShopCardProps {
  shop: Shop & { distance?: number };
  showDistance?: boolean;
}

const ShopCard: React.FC<ShopCardProps> = ({ shop, showDistance = true }) => {
  const { user } = useAuth();
  const { language, reviews, addReview } = useApp();
  const [reviewDialog, setReviewDialog] = useState(false);
  const [reviewData, setReviewData] = useState({
    rating: 5,
    comment: ''
  });

  const shopReviews = reviews.filter(r => r.shopId === shop.id);
  const userReview = shopReviews.find(r => r.userId === user?.id);
  const hasStock = shop.goods.some(good => good.stockAmount > 0);

  const handleGetDirections = () => {
    const mapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(shop.address)}`;
    window.open(mapsUrl, '_blank');
  };

  const handleExportCSV = () => {
    exportShopToCSV(shop);
    toast({
      title: t('export_success', language),
      description: `${shop.name} data exported successfully`
    });
  };

  const handleSubmitReview = () => {
    if (!user) return;

    addReview({
      shopId: shop.id,
      userId: user.id,
      userName: user.name,
      rating: reviewData.rating,
      comment: reviewData.comment,
      date: new Date().toISOString()
    });

    setReviewDialog(false);
    setReviewData({ rating: 5, comment: '' });
  };

  const getQualityColor = (quality: string) => {
    switch (quality) {
      case 'Premium': return 'bg-green-100 text-green-800 border-green-200';
      case 'Standard': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'Economy': return 'bg-orange-100 text-orange-800 border-orange-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Rice': return 'bg-amber-100 text-amber-800';
      case 'Wheat': return 'bg-yellow-100 text-yellow-800';
      case 'Sugar': return 'bg-pink-100 text-pink-800';
      case 'Oil': return 'bg-orange-100 text-orange-800';
      case 'Pulses': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <Card className="h-full transition-all duration-200 hover:shadow-lg border-0 bg-card/95 backdrop-blur">
      <CardHeader className="pb-4">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <CardTitle className="text-lg font-semibold line-clamp-2 mb-2">
              {shop.name}
            </CardTitle>
            <div className="flex items-center space-x-4 text-sm text-muted-foreground">
              <div className="flex items-center space-x-1">
                <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                <span className="font-medium">{shop.averageRating}</span>
                <span>({shop.totalReviews} {t('reviews', language)})</span>
              </div>
              {showDistance && shop.distance !== undefined && (
                <div className="flex items-center space-x-1">
                  <MapPin className="h-4 w-4" />
                  <span>{shop.distance} {t('km', language)}</span>
                </div>
              )}
            </div>
          </div>
          <div className="flex flex-col items-end space-y-2">
            {!hasStock && (
              <Badge variant="destructive" className="text-xs">
                {language === 'hi' ? 'स्टॉक नहीं' : 'No Stock'}
              </Badge>
            )}
            {hasStock && (
              <Badge variant="default" className="text-xs bg-green-100 text-green-800">
                {language === 'hi' ? 'स्टॉक उपलब्ध' : 'In Stock'}
              </Badge>
            )}
          </div>
        </div>
      </CardHeader>

      <CardContent>
        {/* Address and Contact */}
        <div className="space-y-3 mb-4">
          <div className="flex items-start space-x-2">
            <MapPin className="h-4 w-4 mt-0.5 text-muted-foreground flex-shrink-0" />
            <p className="text-sm text-muted-foreground line-clamp-2">{shop.address}</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
            <div className="flex items-center space-x-2">
              <User className="h-4 w-4 text-muted-foreground" />
              <span className="text-muted-foreground">{t('manager', language)}:</span>
              <span className="font-medium">{shop.contact.manager}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Phone className="h-4 w-4 text-muted-foreground" />
              <span className="font-mono text-sm">{shop.contact.phone}</span>
            </div>
            {shop.contact.email && (
              <div className="flex items-center space-x-2 sm:col-span-2">
                <Mail className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm">{shop.contact.email}</span>
              </div>
            )}
          </div>
        </div>

        <Separator className="my-4" />

        {/* Available Goods */}
        <div className="space-y-3">
          <div className="flex items-center space-x-2">
            <Package className="h-4 w-4 text-muted-foreground" />
            <h4 className="font-medium">{t('available_goods', language)}</h4>
          </div>
          
          <div className="space-y-2 max-h-32 overflow-y-auto">
            {shop.goods.slice(0, 4).map((good, index) => (
              <div key={index} className="flex items-center justify-between p-2 bg-secondary/30 rounded-lg">
                <div className="flex items-center space-x-2">
                  <Badge variant="outline" className={getCategoryColor(good.category)}>
                    {t(good.category.toLowerCase(), language)}
                  </Badge>
                  <span className="text-sm font-medium">{good.type}</span>
                  <Badge variant="outline" className={`text-xs ${getQualityColor(good.quality)}`}>
                    {good.quality}
                  </Badge>
                </div>
                <div className="text-right">
                  <div className="flex items-center space-x-1 text-sm font-medium">
                    <IndianRupee className="h-3 w-3" />
                    <span>{good.pricePerUnit}/{good.unit}</span>
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {t('stock', language)}: {good.stockAmount} {good.unit}
                  </div>
                </div>
              </div>
            ))}
            {shop.goods.length > 4 && (
              <p className="text-xs text-muted-foreground text-center">
                +{shop.goods.length - 4} {language === 'hi' ? 'और वस्तुएं' : 'more items'}
              </p>
            )}
          </div>
        </div>

        <Separator className="my-4" />

        {/* Last Updated */}
        <div className="flex items-center space-x-2 text-xs text-muted-foreground mb-4">
          <Clock className="h-3 w-3" />
          <span>{t('last_updated', language)}: {new Date(shop.lastUpdated).toLocaleDateString()}</span>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-2">
          <Button
            variant="default"
            size="sm"
            onClick={handleGetDirections}
            className="flex items-center space-x-2"
          >
            <Navigation className="h-4 w-4" />
            <span>{t('get_directions', language)}</span>
          </Button>
          
          <Button
            variant="outline"
            size="sm"
            onClick={handleExportCSV}
            className="flex items-center space-x-2"
          >
            <Download className="h-4 w-4" />
            <span>{t('export_csv', language)}</span>
          </Button>
        </div>

        {/* Review Button */}
        <div className="mt-3">
          <Dialog open={reviewDialog} onOpenChange={setReviewDialog}>
            <DialogTrigger asChild>
              <Button
                variant="ghost"
                size="sm"
                className="w-full flex items-center space-x-2"
                disabled={!!userReview}
              >
                <MessageSquare className="h-4 w-4" />
                <span>
                  {userReview 
                    ? (language === 'hi' ? 'समीक्षा जमा की गई' : 'Review Submitted')
                    : t('write_review', language)
                  }
                </span>
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>{t('write_review', language)}</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label>{t('your_rating', language)}</Label>
                  <div className="flex space-x-1 mt-2">
                    {[1, 2, 3, 4, 5].map((rating) => (
                      <Button
                        key={rating}
                        variant="ghost"
                        size="sm"
                        onClick={() => setReviewData(prev => ({ ...prev, rating }))}
                        className="p-1"
                      >
                        <Star
                          className={`h-6 w-6 ${
                            rating <= reviewData.rating
                              ? 'fill-yellow-400 text-yellow-400'
                              : 'text-gray-300'
                          }`}
                        />
                      </Button>
                    ))}
                  </div>
                </div>
                <div>
                  <Label>{t('review_comment', language)}</Label>
                  <Textarea
                    value={reviewData.comment}
                    onChange={(e) => setReviewData(prev => ({ ...prev, comment: e.target.value }))}
                    placeholder={language === 'hi' ? 'अपनी समीक्षा लिखें...' : 'Write your review...'}
                    className="mt-2"
                    rows={3}
                  />
                </div>
                <Button onClick={handleSubmitReview} className="w-full">
                  {t('submit_review', language)}
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </CardContent>
    </Card>
  );
};

export default ShopCard;
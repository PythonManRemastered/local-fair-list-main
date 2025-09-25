import { Shop, Good } from '@/types';

// Function to export shop data to CSV
export const exportShopToCSV = (shop: Shop) => {
  const csvHeaders = [
    'Shop Name',
    'Address', 
    'Manager',
    'Phone',
    'Email',
    'Good Type',
    'Category',
    'Price per Unit',
    'Unit',
    'Stock Amount',
    'Quality',
    'Rating',
    'Total Reviews',
    'Last Updated',
    'Latitude',
    'Longitude'
  ];

  const csvRows = shop.goods.map(good => [
    shop.name,
    shop.address,
    shop.contact.manager,
    shop.contact.phone,
    shop.contact.email || '',
    good.type,
    good.category,
    good.pricePerUnit,
    good.unit,
    good.stockAmount,
    good.quality,
    shop.averageRating,
    shop.totalReviews,
    shop.lastUpdated,
    shop.coordinates.lat,
    shop.coordinates.lng
  ]);

  const csvContent = [
    csvHeaders.join(','),
    ...csvRows.map(row => row.map(field => `"${field}"`).join(','))
  ].join('\n');

  // Create and download the CSV file
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  link.setAttribute('href', url);
  link.setAttribute('download', `${shop.name.replace(/[^a-z0-9]/gi, '_').toLowerCase()}_data.csv`);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

// Function to export all shops to CSV
export const exportAllShopsToCSV = (shops: Shop[]) => {
  const csvHeaders = [
    'Shop ID',
    'Shop Name',
    'Address',
    'Manager',
    'Phone',
    'Email',
    'Good Type',
    'Category', 
    'Price per Unit',
    'Unit',
    'Stock Amount',
    'Quality',
    'Rating',
    'Total Reviews',
    'Last Updated',
    'Latitude',
    'Longitude'
  ];

  const csvRows: string[][] = [];
  
  shops.forEach(shop => {
    shop.goods.forEach(good => {
      csvRows.push([
        shop.id,
        shop.name,
        shop.address,
        shop.contact.manager,
        shop.contact.phone,
        shop.contact.email || '',
        good.type,
        good.category,
        good.pricePerUnit.toString(),
        good.unit,
        good.stockAmount.toString(),
        good.quality,
        shop.averageRating.toString(),
        shop.totalReviews.toString(),
        shop.lastUpdated,
        shop.coordinates.lat.toString(),
        shop.coordinates.lng.toString()
      ]);
    });
  });

  const csvContent = [
    csvHeaders.join(','),
    ...csvRows.map(row => row.map(field => `"${field}"`).join(','))
  ].join('\n');

  // Create and download the CSV file
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  link.setAttribute('href', url);
  link.setAttribute('download', `all_fair_price_shops_${new Date().toISOString().split('T')[0]}.csv`);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
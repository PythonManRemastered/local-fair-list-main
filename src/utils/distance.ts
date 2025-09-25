// Haversine formula to calculate distance between two coordinates
export function calculateDistance(
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number
): number {
  const R = 6371; // Earth's radius in kilometers
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLng = (lng2 - lng1) * Math.PI / 180;
  
  const a = 
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLng / 2) * Math.sin(dLng / 2);
  
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distance = R * c;
  
  return Math.round(distance * 100) / 100; // Round to 2 decimal places
}

// Get user's current location using geolocation API
export function getCurrentLocation(): Promise<{ lat: number; lng: number }> {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('Geolocation is not supported by this browser.'));
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        resolve({
          lat: position.coords.latitude,
          lng: position.coords.longitude
        });
      },
      (error) => {
        // Fallback to default Delhi coordinates
        resolve({ lat: 28.6139, lng: 77.2090 });
      },
      {
        enableHighAccuracy: true,
        timeout: 5000,
        maximumAge: 0
      }
    );
  });
}

// Geocode address to coordinates (simplified mock implementation)
export async function geocodeAddress(address: string): Promise<{ lat: number; lng: number } | null> {
  // This is a mock implementation. In production, you'd use Google Maps Geocoding API
  const delhiAreas: Record<string, { lat: number; lng: number }> = {
    'connaught': { lat: 28.6315, lng: 77.2167 },
    'karol': { lat: 28.6519, lng: 77.1909 },
    'lajpat': { lat: 28.5653, lng: 77.2432 },
    'rohini': { lat: 28.7041, lng: 77.1025 },
    'dwarka': { lat: 28.5921, lng: 77.0460 },
    'janakpuri': { lat: 28.6219, lng: 77.0854 },
    'mayur': { lat: 28.6127, lng: 77.2773 },
    'vasant': { lat: 28.5244, lng: 77.1641 },
    'paschim': { lat: 28.6692, lng: 77.1053 },
    'preet': { lat: 28.6127, lng: 77.2943 },
    'saket': { lat: 28.5245, lng: 77.2066 },
    'pitampura': { lat: 28.6943, lng: 77.1348 },
    'tilak': { lat: 28.6414, lng: 77.0937 },
    'rajouri': { lat: 28.6470, lng: 77.1218 },
    'shahdara': { lat: 28.6733, lng: 77.2903 }
  };

  const lowerAddress = address.toLowerCase();
  for (const [key, coords] of Object.entries(delhiAreas)) {
    if (lowerAddress.includes(key)) {
      return coords;
    }
  }

  // Default to Delhi center if no match found
  return { lat: 28.6139, lng: 77.2090 };
}
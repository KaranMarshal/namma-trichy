import React, { useState, useEffect } from 'react';
import { Search, MapPin, Navigation, Star, Phone, Clock, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';

// Mock data for places in Trichy
const trichyPlaces = [
  {
    id: 1,
    name: "Rock Fort Temple",
    category: "attractions",
    description: "Historic rock fort and temple complex",
    rating: 4.5,
    reviews: 1250,
    image: "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=300&h=200&fit=crop&crop=center",
    lat: 10.8276,
    lng: 78.6949,
    address: "Rock Fort Road, Trichy",
    phone: "+91 431 241 2345",
    hours: "6:00 AM - 8:00 PM",
    website: "www.rockforttemple.com"
  },
  {
    id: 2,
    name: "Srirangam Temple",
    category: "attractions",
    description: "One of the largest functioning Hindu temple complexes",
    rating: 4.8,
    reviews: 2100,
    image: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=300&h=200&fit=crop&crop=center",
    lat: 10.8628,
    lng: 78.6910,
    address: "Srirangam, Trichy",
    phone: "+91 431 243 1234",
    hours: "5:30 AM - 9:00 PM",
    website: "www.srirangam.org"
  },
  {
    id: 3,
    name: "Kallanai Dam",
    category: "attractions",
    description: "Ancient dam built by Karikala Cholan, engineering marvel",
    rating: 4.4,
    reviews: 1680,
    image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=300&h=200&fit=crop&crop=center",
    lat: 10.9435,
    lng: 78.8121,
    address: "Kallanai, Trichy District",
    phone: "+91 431 265 1234",
    hours: "6:00 AM - 6:00 PM",
    website: "www.tamilnadutourism.org"
  },
  {
    id: 4,
    name: "Mukkombu (Upper Anaicut)",
    category: "attractions",
    description: "Beautiful picnic spot with gardens and boating facilities",
    rating: 4.2,
    reviews: 920,
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=300&h=200&fit=crop&crop=center",
    lat: 10.8754,
    lng: 78.7621,
    address: "Mukkombu, Trichy",
    phone: "+91 431 267 8901",
    hours: "8:00 AM - 6:00 PM",
    website: "www.mukkombu.com"
  },
  {
    id: 5,
    name: "Chintamani Birds Park",
    category: "attractions",
    description: "Bird sanctuary with diverse species and nature trails",
    rating: 4.0,
    reviews: 540,
    image: "https://images.unsplash.com/photo-1444927714506-8492d94b5ba0?w=300&h=200&fit=crop&crop=center",
    lat: 10.8945,
    lng: 78.7234,
    address: "Chintamani, Trichy",
    phone: "+91 431 268 9012",
    hours: "9:00 AM - 5:00 PM",
    website: "www.chintamanibirds.org"
  },
  {
    id: 6,
    name: "KMC Hospital",
    category: "hospitals",
    description: "Premier multi-specialty hospital with advanced medical care",
    rating: 4.6,
    reviews: 1340,
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=300&h=200&fit=crop&crop=center",
    lat: 10.8234,
    lng: 78.7123,
    address: "Dr. Ambedkar Road, Trichy",
    phone: "+91 431 400 1000",
    hours: "24/7 Emergency & Services",
    website: "www.kmchospital.com"
  },
  {
    id: 7,
    name: "Apollo Hospital",
    category: "hospitals",
    description: "World-class healthcare with cutting-edge technology",
    rating: 4.7,
    reviews: 1890,
    image: "https://images.unsplash.com/photo-1586773860418-d37222d8eaa2?w=300&h=200&fit=crop&crop=center",
    lat: 10.8167,
    lng: 78.7089,
    address: "Collector Office Road, Trichy",
    phone: "+91 431 437 0200",
    hours: "24/7 Emergency & Services",
    website: "www.apollohospitals.com"
  },
  {
    id: 8,
    name: "Femina Hospital",
    category: "hospitals",
    description: "Multi-specialty hospital with 24/7 emergency services",
    rating: 4.2,
    reviews: 850,
    image: "https://images.unsplash.com/photo-1551190822-a9333d879b1f?w=300&h=200&fit=crop&crop=center",
    lat: 10.8155,
    lng: 78.7047,
    address: "Collector Office Road, Trichy",
    phone: "+91 431 241 5678",
    hours: "24/7 Emergency",
    website: "www.feminahospital.com"
  },
  {
    id: 9,
    name: "St. Joseph's College",
    category: "education",
    description: "Autonomous college affiliated to Bharathidasan University",
    rating: 4.5,
    reviews: 780,
    image: "https://images.unsplash.com/photo-1562774053-701939374585?w=300&h=200&fit=crop&crop=center",
    lat: 10.8093,
    lng: 78.6951,
    address: "Trichy-Thanjavur Main Road, Trichy",
    phone: "+91 431 270 1000",
    hours: "8:00 AM - 5:00 PM",
    website: "www.sjctni.edu"
  },
  {
    id: 10,
    name: "Bishop Heber College",
    category: "education",
    description: "Historic autonomous college established in 1966",
    rating: 4.3,
    reviews: 650,
    image: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=300&h=200&fit=crop&crop=center",
    lat: 10.8123,
    lng: 78.7012,
    address: "Puthur, Trichy",
    phone: "+91 431 270 1811",
    hours: "8:00 AM - 5:00 PM",
    website: "www.bhc.edu.in"
  },
  {
    id: 11,
    name: "Jamal Mohammed College",
    category: "education",
    description: "Arts and Science college with excellent academic reputation",
    rating: 4.4,
    reviews: 720,
    image: "https://images.unsplash.com/photo-1523050854058-8df90110c9d1?w=300&h=200&fit=crop&crop=center",
    lat: 10.8198,
    lng: 78.7234,
    address: "Khaja Nagar, Trichy",
    phone: "+91 431 270 2000",
    hours: "8:00 AM - 4:30 PM",
    website: "www.jmc.ac.in"
  },
  {
    id: 12,
    name: "Sangeetha Restaurant",
    category: "restaurants",
    description: "Famous South Indian vegetarian restaurant",
    rating: 4.3,
    reviews: 1840,
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=300&h=200&fit=crop&crop=center",
    lat: 10.8205,
    lng: 78.7047,
    address: "Williams Road, Cantonment, Trichy",
    phone: "+91 431 241 9876",
    hours: "11:00 AM - 10:30 PM",
    website: "www.sangeethaveg.com"
  },
  {
    id: 13,
    name: "Hotel Sangam",
    category: "hotels",
    description: "Premium business hotel in the heart of the city",
    rating: 4.1,
    reviews: 920,
    image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=300&h=200&fit=crop&crop=center",
    lat: 10.8186,
    lng: 78.7068,
    address: "Collector Office Road, Trichy",
    phone: "+91 431 241 4414",
    hours: "24/7 Check-in",
    website: "www.hotelsangam.com"
  },
  {
    id: 14,
    name: "Central Bus Stand",
    category: "transport",
    description: "Main bus terminal connecting to all major cities",
    rating: 3.8,
    reviews: 650,
    image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=300&h=200&fit=crop&crop=center",
    lat: 10.8127,
    lng: 78.7064,
    address: "Rockins Road, Trichy",
    phone: "+91 431 241 2222",
    hours: "24/7 Operations",
    website: "www.tnstc.gov.in"
  }
];

const categories = [
  { id: 'all', name: 'All Places', icon: '🏢' },
  { id: 'attractions', name: 'Attractions', icon: '🏛️' },
  { id: 'restaurants', name: 'Restaurants', icon: '🍽️' },
  { id: 'hospitals', name: 'Hospitals', icon: '🏥' },
  { id: 'hotels', name: 'Hotels', icon: '🏨' },
  { id: 'education', name: 'Education', icon: '🎓' },
  { id: 'transport', name: 'Transport', icon: '🚌' }
];

export default function NammaTrichyApp() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedPlace, setSelectedPlace] = useState<typeof trichyPlaces[0] | null>(null);
  const [userLocation, setUserLocation] = useState<{lat: number, lng: number} | null>(null);
  const [filteredPlaces, setFilteredPlaces] = useState(trichyPlaces);

  useEffect(() => {
    // Get user's current location
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
        },
        (error) => {
          console.log("Location access denied");
        }
      );
    }
  }, []);

  useEffect(() => {
    let filtered = trichyPlaces;
    
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(place => place.category === selectedCategory);
    }
    
    if (searchTerm) {
      filtered = filtered.filter(place =>
        place.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        place.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        place.address.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    setFilteredPlaces(filtered);
  }, [searchTerm, selectedCategory]);

  const calculateDistance = (lat1: number, lng1: number, lat2: number, lng2: number) => {
    const R = 6371; // Radius of the Earth in kilometers
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLng = (lng2 - lng1) * Math.PI / 180;
    const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
              Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
              Math.sin(dLng/2) * Math.sin(dLng/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c;
  };

  const openInMaps = (place: typeof trichyPlaces[0]) => {
    const url = `https://www.google.com/maps/dir/?api=1&destination=${place.lat},${place.lng}&travelmode=driving`;
    window.open(url, '_blank');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-green-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-orange-600 to-green-600 text-white shadow-lg">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                <span className="text-2xl">🏛️</span>
              </div>
              <div>
                <h1 className="text-2xl font-bold">Namma Trichy</h1>
                <p className="text-orange-100 text-sm">Discover the Temple City</p>
              </div>
            </div>
            <div className="flex items-center space-x-2 text-sm">
              <Navigation className="w-4 h-4" />
              <span>Tiruchirappalli</span>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6">
        {/* Search Section */}
        <Card className="mb-6 shadow-lg border-0 bg-white/80 backdrop-blur-sm">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center space-x-2 text-gray-800">
              <Search className="w-5 h-5 text-orange-600" />
              <span>Explore Trichy</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                placeholder="Search for places, restaurants, hospitals..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 h-12 border-gray-200 focus:border-orange-400"
              />
            </div>
            
            {/* Category Pills */}
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <Button
                  key={category.id}
                  variant={selectedCategory === category.id ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(category.id)}
                  className={`${
                    selectedCategory === category.id
                      ? 'bg-orange-600 hover:bg-orange-700 text-white'
                      : 'border-gray-300 hover:border-orange-400 hover:bg-orange-50'
                  }`}
                >
                  <span className="mr-2">{category.icon}</span>
                  {category.name}
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Results */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPlaces.map((place) => (
            <Card key={place.id} className="group hover:shadow-xl transition-all duration-300 border-0 bg-white/90 backdrop-blur-sm overflow-hidden">
              <div className="relative">
                <img
                  src={place.image}
                  alt={place.name}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-3 right-3">
                  <Badge variant="secondary" className="bg-white/90 text-gray-800">
                    {categories.find(c => c.id === place.category)?.icon} {categories.find(c => c.id === place.category)?.name}
                  </Badge>
                </div>
              </div>
              
              <CardHeader className="pb-2">
                <CardTitle className="text-lg text-gray-800 group-hover:text-orange-600 transition-colors">
                  {place.name}
                </CardTitle>
                <CardDescription className="text-gray-600">
                  {place.description}
                </CardDescription>
              </CardHeader>
              
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-1">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-medium">{place.rating}</span>
                    <span className="text-gray-500 text-sm">({place.reviews} reviews)</span>
                  </div>
                  {userLocation && (
                    <div className="text-sm text-gray-500">
                      {calculateDistance(userLocation.lat, userLocation.lng, place.lat, place.lng).toFixed(1)} km away
                    </div>
                  )}
                </div>
                
                <div className="space-y-2 text-sm">
                  <div className="flex items-center space-x-2 text-gray-600">
                    <MapPin className="w-4 h-4" />
                    <span>{place.address}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-gray-600">
                    <Clock className="w-4 h-4" />
                    <span>{place.hours}</span>
                  </div>
                </div>
                
                <Separator />
                
                <div className="flex space-x-2">
                  <Button 
                    size="sm" 
                    onClick={() => openInMaps(place)}
                    className="flex-1 bg-orange-600 hover:bg-orange-700 text-white"
                  >
                    <Navigation className="w-4 h-4 mr-2" />
                    Directions
                  </Button>
                  <Button 
                    size="sm" 
                    variant="outline"
                    onClick={() => setSelectedPlace(place)}
                    className="flex-1 border-orange-300 hover:bg-orange-50"
                  >
                    View Details
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredPlaces.length === 0 && (
          <Card className="text-center py-12">
            <CardContent>
              <div className="space-y-4">
                <div className="text-6xl">🔍</div>
                <h3 className="text-xl font-semibold text-gray-800">No places found</h3>
                <p className="text-gray-600">Try adjusting your search or category filter</p>
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Place Detail Modal */}
      {selectedPlace && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <Card className="w-full max-w-md max-h-[90vh] overflow-y-auto">
            <CardHeader className="relative pb-2">
              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => setSelectedPlace(null)}
                className="absolute right-2 top-2 h-8 w-8 p-0"
              >
                ×
              </Button>
              <img
                src={selectedPlace.image}
                alt={selectedPlace.name}
                className="w-full h-48 object-cover rounded-lg mb-4"
              />
              <CardTitle className="text-xl">{selectedPlace.name}</CardTitle>
              <CardDescription>{selectedPlace.description}</CardDescription>
            </CardHeader>
            
            <CardContent className="space-y-4">
              <div className="flex items-center space-x-1">
                <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                <span className="font-medium text-lg">{selectedPlace.rating}</span>
                <span className="text-gray-500">({selectedPlace.reviews} reviews)</span>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-start space-x-3">
                  <MapPin className="w-5 h-5 mt-0.5 text-gray-500" />
                  <div>
                    <p className="font-medium">Address</p>
                    <p className="text-gray-600">{selectedPlace.address}</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <Phone className="w-5 h-5 mt-0.5 text-gray-500" />
                  <div>
                    <p className="font-medium">Phone</p>
                    <p className="text-gray-600">{selectedPlace.phone}</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <Clock className="w-5 h-5 mt-0.5 text-gray-500" />
                  <div>
                    <p className="font-medium">Hours</p>
                    <p className="text-gray-600">{selectedPlace.hours}</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <Globe className="w-5 h-5 mt-0.5 text-gray-500" />
                  <div>
                    <p className="font-medium">Website</p>
                    <p className="text-blue-600 hover:underline cursor-pointer">{selectedPlace.website}</p>
                  </div>
                </div>
              </div>
              
              <div className="flex space-x-2 pt-4">
                <Button 
                  onClick={() => openInMaps(selectedPlace)}
                  className="flex-1 bg-orange-600 hover:bg-orange-700"
                >
                  <Navigation className="w-4 h-4 mr-2" />
                  Get Directions
                </Button>
                <Button 
                  variant="outline"
                  onClick={() => window.open(`tel:${selectedPlace.phone}`, '_self')}
                  className="flex-1"
                >
                  <Phone className="w-4 h-4 mr-2" />
                  Call
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-gradient-to-r from-gray-800 to-gray-900 text-white mt-12">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center">
            <h3 className="text-lg font-semibold mb-2">Namma Trichy</h3>
            <p className="text-gray-300 text-sm">Your guide to the Temple City of Tamil Nadu</p>
            <div className="mt-4 flex justify-center space-x-4 text-sm">
              <span>🏛️ Heritage Sites</span>
              <span>🍽️ Local Cuisine</span>
              <span>🏥 Healthcare</span>
              <span>🚌 Transport</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, Search, Filter, Grid, List } from 'lucide-react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useApp } from '@/context/AppContext';
import { Property } from '@/data/properties';
import PropertyCard from '@/components/PropertyCard';
import PropertyDetail from '@/components/PropertyDetail';
import SiteVisitModal from '@/components/SiteVisitModal';
import CityTabs from '@/components/CityTabs';

const Properties: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const filter = searchParams.get('filter');
  const { properties } = useApp();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCity, setSelectedCity] = useState<string | null>(null);
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [isVisitModalOpen, setIsVisitModalOpen] = useState(false);

  let filteredProperties = properties;

  // Apply filter from URL
  if (filter === 'featured') {
    filteredProperties = properties.filter(p => p.isFeatured);
  } else if (filter === 'latest') {
    filteredProperties = [...properties].sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  } else if (filter === 'budget') {
    filteredProperties = properties.filter(p => p.isBudgetFriendly);
  } else if (filter === 'premium') {
    filteredProperties = properties.filter(p => p.isPremium);
  }

  // Apply city filter
  if (selectedCity) {
    filteredProperties = filteredProperties.filter(p => p.city === selectedCity);
  }

  // Apply search
  if (searchQuery) {
    const query = searchQuery.toLowerCase();
    filteredProperties = filteredProperties.filter(p =>
      p.title.toLowerCase().includes(query) ||
      p.city.toLowerCase().includes(query) ||
      p.propertyType.toLowerCase().includes(query)
    );
  }

  const getTitle = () => {
    switch (filter) {
      case 'featured': return 'Featured Properties';
      case 'latest': return 'Latest Listings';
      case 'budget': return 'Budget Friendly';
      case 'premium': return 'Premium Properties';
      default: return 'All Properties';
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="sticky top-0 z-20 bg-background/80 backdrop-blur-xl border-b border-border">
        <div className="flex items-center gap-3 p-4">
          <button
            onClick={() => navigate(-1)}
            className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center hover:bg-secondary/80 transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <h1 className="text-xl font-display font-semibold text-foreground flex-1">
            {getTitle()}
          </h1>
        </div>

        {/* Search */}
        <div className="px-4 pb-4">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search properties..."
              className="w-full h-12 pl-12 pr-4 rounded-xl bg-secondary border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-foreground placeholder:text-muted-foreground"
            />
          </div>
        </div>

        {/* City Filter */}
        <div className="pb-4">
          <CityTabs selectedCity={selectedCity} onSelectCity={setSelectedCity} />
        </div>
      </div>

      {/* Properties Grid */}
      <div className="p-4">
        <p className="text-sm text-muted-foreground mb-4">
          {filteredProperties.length} properties found
        </p>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredProperties.map((property, index) => (
            <motion.div
              key={property.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <PropertyCard
                property={property}
                onView={(p) => {
                  setSelectedProperty(p);
                  setIsDetailOpen(true);
                }}
              />
            </motion.div>
          ))}
        </div>

        {filteredProperties.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No properties found</p>
          </div>
        )}
      </div>

      {/* Property Detail */}
      <PropertyDetail
        property={selectedProperty}
        isOpen={isDetailOpen}
        onClose={() => setIsDetailOpen(false)}
        onBookVisit={() => {
          setIsDetailOpen(false);
          setIsVisitModalOpen(true);
        }}
      />

      {/* Site Visit Modal */}
      <SiteVisitModal
        isOpen={isVisitModalOpen}
        onClose={() => setIsVisitModalOpen(false)}
        property={selectedProperty || undefined}
      />
    </div>
  );
};

export default Properties;

import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { Property } from '@/data/properties';
import PropertyCard from './PropertyCard';
import { useNavigate } from 'react-router-dom';

interface PropertySectionProps {
  title: string;
  properties: Property[];
  onViewProperty: (property: Property) => void;
  viewAllLink?: string;
}

const PropertySection: React.FC<PropertySectionProps> = ({ 
  title, 
  properties, 
  onViewProperty,
  viewAllLink 
}) => {
  const navigate = useNavigate();

  if (properties.length === 0) return null;

  return (
    <section className="mb-8">
      <div className="flex items-center justify-between mb-4">
        <h2 className="section-title text-foreground">{title}</h2>
        {viewAllLink && (
          <button
            onClick={() => navigate(viewAllLink)}
            className="flex items-center gap-1 text-sm text-primary hover:text-primary/80 transition-colors"
          >
            View All
            <ChevronRight className="w-4 h-4" />
          </button>
        )}
      </div>
      
      <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide -mx-4 px-4">
        {properties.slice(0, 6).map((property, index) => (
          <motion.div
            key={property.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="min-w-[280px] sm:min-w-[320px] flex-shrink-0"
          >
            <PropertyCard 
              property={property} 
              onView={onViewProperty}
              index={index}
            />
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default PropertySection;

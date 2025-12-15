import React from 'react';
import { motion } from 'framer-motion';
import { cities } from '@/data/properties';

interface CityTabsProps {
  selectedCity: string | null;
  onSelectCity: (city: string | null) => void;
}

const CityTabs: React.FC<CityTabsProps> = ({ selectedCity, onSelectCity }) => {
  return (
    <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide -mx-4 px-4">
      <button
        onClick={() => onSelectCity(null)}
        className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
          selectedCity === null
            ? 'bg-primary text-primary-foreground'
            : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
        }`}
      >
        All Cities
      </button>
      {cities.map((city, index) => (
        <motion.button
          key={city}
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: index * 0.05 }}
          onClick={() => onSelectCity(city)}
          className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
            selectedCity === city
              ? 'bg-primary text-primary-foreground'
              : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
          }`}
        >
          {city}
        </motion.button>
      ))}
    </div>
  );
};

export default CityTabs;

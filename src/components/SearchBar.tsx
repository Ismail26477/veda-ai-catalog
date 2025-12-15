import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, MapPin, Building2 } from 'lucide-react';
import { Property, formatPrice } from '@/data/properties';
import { useApp } from '@/context/AppContext';

interface SearchBarProps {
  onSelectProperty: (property: Property) => void;
}

const SearchBar: React.FC<SearchBarProps> = ({ onSelectProperty }) => {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [results, setResults] = useState<Property[]>([]);
  const { properties } = useApp();
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (query.trim()) {
      const searchQuery = query.toLowerCase();
      const filtered = properties.filter(p => 
        p.title.toLowerCase().includes(searchQuery) ||
        p.city.toLowerCase().includes(searchQuery) ||
        p.propertyType.toLowerCase().includes(searchQuery)
      );
      setResults(filtered.slice(0, 5));
      setIsOpen(true);
    } else {
      setResults([]);
      setIsOpen(false);
    }
  }, [query, properties]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (property: Property) => {
    onSelectProperty(property);
    setQuery('');
    setIsOpen(false);
  };

  return (
    <div ref={containerRef} className="relative w-full">
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search properties, cities..."
          className="w-full h-12 pl-12 pr-10 rounded-xl bg-secondary border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-foreground placeholder:text-muted-foreground"
        />
        {query && (
          <button
            onClick={() => { setQuery(''); setIsOpen(false); }}
            className="absolute right-4 top-1/2 -translate-y-1/2"
          >
            <X className="w-5 h-5 text-muted-foreground hover:text-foreground transition-colors" />
          </button>
        )}
      </div>

      <AnimatePresence>
        {isOpen && results.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-full left-0 right-0 mt-2 bg-card border border-border rounded-xl shadow-lg overflow-hidden z-50"
          >
            {results.map((property) => (
              <button
                key={property.id}
                onClick={() => handleSelect(property)}
                className="w-full flex items-center gap-3 p-3 hover:bg-secondary transition-colors text-left"
              >
                <img
                  src={property.images[0]}
                  alt={property.title}
                  className="w-14 h-14 rounded-lg object-cover"
                />
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-foreground truncate">{property.title}</p>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="w-3 h-3" />
                    <span>{property.city}</span>
                    <span>•</span>
                    <Building2 className="w-3 h-3" />
                    <span className="capitalize">{property.propertyType}</span>
                  </div>
                </div>
                <p className="text-sm font-semibold text-primary">{formatPrice(property.price)}</p>
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default SearchBar;

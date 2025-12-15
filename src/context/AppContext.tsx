import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Property, properties as initialProperties } from '@/data/properties';

interface Lead {
  id: string;
  name: string;
  phone: string;
  propertyId?: string;
  status: 'raw' | 'verified' | 'site-visit-requested' | 'site-visit-done' | 'negotiation' | 'deal-closed';
  createdAt: Date;
  visitDate?: Date;
}

interface SiteVisit {
  id: string;
  name: string;
  phone: string;
  propertyId: string;
  date: Date;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  createdAt: Date;
}

interface AppContextType {
  properties: Property[];
  favorites: string[];
  recentlyViewed: string[];
  leads: Lead[];
  siteVisits: SiteVisit[];
  isAdmin: boolean;
  toggleFavorite: (propertyId: string) => void;
  addToRecentlyViewed: (propertyId: string) => void;
  addSiteVisit: (visit: Omit<SiteVisit, 'id' | 'createdAt' | 'status'>) => void;
  login: (password: string) => boolean;
  logout: () => void;
  addProperty: (property: Omit<Property, 'id' | 'createdAt'>) => void;
  updateProperty: (id: string, property: Partial<Property>) => void;
  deleteProperty: (id: string) => void;
  updateLeadStatus: (id: string, status: Lead['status']) => void;
  updateSiteVisitStatus: (id: string, status: SiteVisit['status']) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [properties, setProperties] = useState<Property[]>(initialProperties);
  const [favorites, setFavorites] = useState<string[]>(() => {
    const saved = localStorage.getItem('favorites');
    return saved ? JSON.parse(saved) : [];
  });
  const [recentlyViewed, setRecentlyViewed] = useState<string[]>(() => {
    const saved = localStorage.getItem('recentlyViewed');
    return saved ? JSON.parse(saved) : [];
  });
  const [isAdmin, setIsAdmin] = useState<boolean>(() => {
    return localStorage.getItem('isAdmin') === 'true';
  });
  const [leads, setLeads] = useState<Lead[]>([
    { id: '1', name: 'Rahul Sharma', phone: '+91 98765 43210', status: 'verified', createdAt: new Date('2024-12-10') },
    { id: '2', name: 'Priya Patel', phone: '+91 87654 32109', propertyId: '1', status: 'site-visit-requested', createdAt: new Date('2024-12-12'), visitDate: new Date('2024-12-18') },
    { id: '3', name: 'Amit Kumar', phone: '+91 76543 21098', propertyId: '3', status: 'negotiation', createdAt: new Date('2024-12-08') },
    { id: '4', name: 'Sneha Reddy', phone: '+91 65432 10987', status: 'raw', createdAt: new Date('2024-12-14') },
  ]);
  const [siteVisits, setSiteVisits] = useState<SiteVisit[]>([
    { id: '1', name: 'Vikram Singh', phone: '+91 99887 76655', propertyId: '1', date: new Date('2024-12-16'), status: 'confirmed', createdAt: new Date('2024-12-12') },
    { id: '2', name: 'Anjali Mehta', phone: '+91 88776 65544', propertyId: '5', date: new Date('2024-12-17'), status: 'pending', createdAt: new Date('2024-12-14') },
  ]);

  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem('recentlyViewed', JSON.stringify(recentlyViewed));
  }, [recentlyViewed]);

  const toggleFavorite = (propertyId: string) => {
    setFavorites(prev => 
      prev.includes(propertyId) 
        ? prev.filter(id => id !== propertyId)
        : [...prev, propertyId]
    );
  };

  const addToRecentlyViewed = (propertyId: string) => {
    setRecentlyViewed(prev => {
      const filtered = prev.filter(id => id !== propertyId);
      return [propertyId, ...filtered].slice(0, 10);
    });
  };

  const addSiteVisit = (visit: Omit<SiteVisit, 'id' | 'createdAt' | 'status'>) => {
    const newVisit: SiteVisit = {
      ...visit,
      id: Date.now().toString(),
      status: 'pending',
      createdAt: new Date(),
    };
    setSiteVisits(prev => [newVisit, ...prev]);
    
    // Also add as a lead
    const newLead: Lead = {
      id: Date.now().toString(),
      name: visit.name,
      phone: visit.phone,
      propertyId: visit.propertyId,
      status: 'site-visit-requested',
      createdAt: new Date(),
      visitDate: visit.date,
    };
    setLeads(prev => [newLead, ...prev]);
  };

  const login = (password: string): boolean => {
    if (password === 'admin123') {
      setIsAdmin(true);
      localStorage.setItem('isAdmin', 'true');
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsAdmin(false);
    localStorage.removeItem('isAdmin');
  };

  const addProperty = (property: Omit<Property, 'id' | 'createdAt'>) => {
    const newProperty: Property = {
      ...property,
      id: Date.now().toString(),
      createdAt: new Date(),
    };
    setProperties(prev => [newProperty, ...prev]);
  };

  const updateProperty = (id: string, updates: Partial<Property>) => {
    setProperties(prev => 
      prev.map(p => p.id === id ? { ...p, ...updates } : p)
    );
  };

  const deleteProperty = (id: string) => {
    setProperties(prev => prev.filter(p => p.id !== id));
  };

  const updateLeadStatus = (id: string, status: Lead['status']) => {
    setLeads(prev => 
      prev.map(l => l.id === id ? { ...l, status } : l)
    );
  };

  const updateSiteVisitStatus = (id: string, status: SiteVisit['status']) => {
    setSiteVisits(prev => 
      prev.map(v => v.id === id ? { ...v, status } : v)
    );
  };

  return (
    <AppContext.Provider value={{
      properties,
      favorites,
      recentlyViewed,
      leads,
      siteVisits,
      isAdmin,
      toggleFavorite,
      addToRecentlyViewed,
      addSiteVisit,
      login,
      logout,
      addProperty,
      updateProperty,
      deleteProperty,
      updateLeadStatus,
      updateSiteVisitStatus,
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};

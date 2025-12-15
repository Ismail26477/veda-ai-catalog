import React from 'react';
import { motion } from 'framer-motion';
import { Building2, Sparkles, Calendar, Flame } from 'lucide-react';
import { useApp } from '@/context/AppContext';

const DashboardStats: React.FC = () => {
  const { properties, siteVisits } = useApp();
  
  const stats = [
    {
      label: 'Total Properties',
      value: properties.length,
      icon: Building2,
      color: 'from-primary to-gold-dark',
    },
    {
      label: 'New Listings',
      value: properties.filter(p => {
        const oneWeekAgo = new Date();
        oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
        return p.createdAt > oneWeekAgo;
      }).length,
      icon: Sparkles,
      color: 'from-emerald-500 to-emerald-600',
    },
    {
      label: 'Site Visits',
      value: siteVisits.filter(v => v.status === 'pending' || v.status === 'confirmed').length,
      icon: Calendar,
      color: 'from-blue-500 to-blue-600',
    },
    {
      label: 'Hot Deals',
      value: properties.filter(p => p.status === 'hot-deal').length,
      icon: Flame,
      color: 'from-orange-500 to-red-500',
    },
  ];

  return (
    <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide -mx-4 px-4">
      {stats.map((stat, index) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          className="stat-card min-w-[140px] flex-shrink-0"
        >
          <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${stat.color} flex items-center justify-center mb-3`}>
            <stat.icon className="w-5 h-5 text-foreground" />
          </div>
          <p className="text-2xl font-bold text-foreground">{stat.value}</p>
          <p className="text-xs text-muted-foreground mt-1">{stat.label}</p>
        </motion.div>
      ))}
    </div>
  );
};

export default DashboardStats;

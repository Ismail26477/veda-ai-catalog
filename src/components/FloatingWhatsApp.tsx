import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';

const FloatingWhatsApp: React.FC = () => {
  const whatsappNumber = '919876543210';

  const handleClick = () => {
    window.open(`https://wa.me/${whatsappNumber}`, '_blank');
  };

  return (
    <motion.button
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      onClick={handleClick}
      className="floating-button bottom-24 right-4 w-14 h-14 bg-emerald-500 hover:bg-emerald-600 text-foreground"
    >
      <MessageCircle className="w-6 h-6" />
    </motion.button>
  );
};

export default FloatingWhatsApp;

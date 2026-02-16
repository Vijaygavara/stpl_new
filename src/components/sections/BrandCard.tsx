import { motion } from 'motion/react';
import React from 'react';

interface BrandCardProps {
  name: string;
  category: string;
  index: number;
}

const BrandCard: React.FC<BrandCardProps> = ({ name, category, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
      whileHover={{ y: -5 }}
      className="group relative flex h-36 flex-col justify-between overflow-hidden rounded-xl border border-slate-800 bg-slate-900/40 p-6 backdrop-blur-sm transition-all hover:border-blue-500/50 hover:bg-slate-800 hover:shadow-xl"
    >
      <div className="absolute -right-4 -top-4 h-16 w-16 rounded-full bg-blue-500/10 blur-xl transition-all group-hover:bg-blue-500/20" />
      
      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-slate-500 group-hover:text-blue-400">
        <span className="h-1.5 w-1.5 rounded-full bg-blue-500"></span>
        {category}
      </div>
      
      <div className="flex items-end justify-between">
        <h3 className="text-xl font-bold text-white transition-colors group-hover:text-blue-50">
          {name}
        </h3>
        <span className="text-blue-500 opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100">→</span>
      </div>
    </motion.div>
  );
};

export default BrandCard;

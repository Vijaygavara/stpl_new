import { motion } from 'motion/react';
import React from 'react';

interface ServiceCardProps {
  title: string;
  description: string;
  icon: string;
  url: string;
  index: number; // Added for staggered delay
}

const ServiceCard: React.FC<ServiceCardProps> = ({ title, description, icon, url, index }) => {
  return (
    <motion.a
      href={url}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -5 }}
      className="group relative block h-full overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/40 p-8 backdrop-blur-sm transition-colors hover:border-blue-500/50 hover:bg-slate-900/60"
    >
      {/* Background Gradient Blob on Hover */}
      <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-blue-600/20 blur-3xl transition-opacity duration-500 opacity-0 group-hover:opacity-100" />

      {/* Icon */}
      <div className="relative mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-slate-700 bg-slate-800/50 text-2xl shadow-inner transition-colors group-hover:border-blue-500/30 group-hover:bg-blue-500/20 group-hover:text-white">
        {icon}
      </div>

      {/* Content */}
      <h3 className="relative mb-3 text-xl font-bold text-slate-100 transition-colors group-hover:text-blue-100">
        {title}
      </h3>
      <p className="relative text-base leading-relaxed text-slate-400">
        {description}
      </p>

      {/* Arrow */}
      <div className="relative mt-8 flex items-center text-sm font-semibold text-blue-400 opacity-0 transition-all duration-300 group-hover:translate-x-2 group-hover:opacity-100">
        Explore Solution 
        <svg className="ml-2 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
        </svg>
      </div>
    </motion.a>
  );
};

export default ServiceCard;

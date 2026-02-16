import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface NewsCardProps {
  title: string;
  category: string;
  image: string; // URL string
  link?: string; // Optional: link to full article/news page
}

const NewsCard: React.FC<NewsCardProps> = ({ title, category, image, link = "#" }) => {
  return (
    <motion.div
      whileHover={{ y: -10, transition: { duration: 0.3 } }}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      
      className="group relative cursor-pointer overflow-hidden rounded-2xl bg-[#0f172a] border border-slate-800 transition-all duration-500 hover:border-blue-500/50 hover:shadow-[0_20px_50px_rgba(8,_112,_184,_0.15)]"
    >
      {/* 1️⃣ IMAGE SECTION */}
      <div className="h-56 w-full relative overflow-hidden">
        {/* Real Image with Hover Zoom Effect */}
        <motion.img
          src={image}
          alt={title}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />

        {/* Dark Overlay for Text Legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] via-transparent to-transparent opacity-80" />

        {/* Category Tag */}
        <div className="absolute top-4 left-4 z-10">
          <span className="rounded-full bg-blue-600/20 px-3 py-1 text-[10px] font-black uppercase tracking-widest text-blue-400 backdrop-blur-md border border-blue-500/30">
            {category}
          </span>
        </div>
      </div>

      {/* 2️⃣ CONTENT SECTION */}
      <div className="flex flex-col p-6 pt-4">
        {/* Accent Bar */}
        <div className="mb-3 h-[2px] w-8 bg-blue-500 transition-all duration-500 group-hover:w-16" />

        <h3 className="text-lg font-bold leading-tight text-white transition-colors duration-300 group-hover:text-blue-400">
          {title}
        </h3>

        {/* 3️⃣ READ MORE BUTTON */}
        <div className="mt-6">
          <Link
            to='/solutions'
            className="group/btn relative inline-flex items-center gap-3 text-sm font-bold text-slate-300 transition-all hover:text-white"
          >
            Read More
            <span className="flex h-7 w-7 items-center justify-center rounded-full border border-slate-700 bg-slate-800 text-white transition-all group-hover/btn:bg-blue-600 group-hover/btn:border-blue-600">
              <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

export default NewsCard;
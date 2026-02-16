import React from 'react';
import { Link } from 'react-router-dom';
import { Linkedin, Mail, Twitter, Youtube } from 'lucide-react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  // Animation Variants
  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <footer className="relative border-t border-slate-800 bg-[#020617] overflow-hidden">
      
      {/* Subtle Glow Background Effect */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-blue-500/50 to-transparent" />
      
      <div className="mx-auto max-w-7xl px-6 py-16">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid gap-12 md:grid-cols-4 lg:grid-cols-5" // Slightly wider grid for better spacing
        >
          
          {/* Brand Section */}
          <motion.div variants={itemVariants} className="md:col-span-2 lg:col-span-1">
            <div className="mb-6 flex items-center gap-3 group cursor-pointer">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br">
                <img 
                  src="/logo.png" 
                  alt="STPL Logo" 
                  className="h-full w-full object-contain" 
                  onError={(e) => { e.currentTarget.style.display = 'none'; }}
                />
              </div>
              <span className="text-2xl font-black tracking-tighter text-white">
                STPL
              </span>
            </div>
            <p className="mb-6 text-sm leading-relaxed text-slate-400 max-w-xs">
              Powering the world's leading enterprises with next-generation digital infrastructure.
            </p>
            {/* <div className="flex gap-3">
              {[Linkedin, Twitter, Youtube,Mail].map((Icon, i) => (
                <motion.a 
                  key={i} 
                  whileHover={{ y: -4 }}
                  whileTap={{ scale: 0.95 }}
                  href="#" 
                  className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-900 border border-slate-800 text-slate-400 transition-all hover:border-blue-500/50 hover:bg-blue-600 hover:text-white"
                  aria-label="Social media"
                >
                  <Icon className="h-5 w-5" />
                </motion.a>
              ))}
            </div> */}
            <div className="flex gap-3">

              <motion.a
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.95 }}
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-900 border border-slate-800 text-slate-400 transition-all hover:border-blue-500/50 hover:bg-blue-600 hover:text-white"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </motion.a>

              <motion.a
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.95 }}
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-900 border border-slate-800 text-slate-400 transition-all hover:border-blue-500/50 hover:bg-blue-600 hover:text-white"
                aria-label="Twitter"
              >
                <Twitter className="h-5 w-5" />
              </motion.a>

              <motion.a
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.95 }}
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-900 border border-slate-800 text-slate-400 transition-all hover:border-blue-500/50 hover:bg-red-600 hover:text-white"
                aria-label="YouTube"
              >
                <Youtube className="h-5 w-5" />
              </motion.a>

              <motion.a
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.95 }}
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-900 border border-slate-800 text-slate-400 transition-all hover:border-blue-500/50 hover:bg-blue-600 hover:text-white"
                aria-label="Mail"
              >
                <Mail className="h-5 w-5" />
              </motion.a>
            </div>

          </motion.div>

          {/* Company Links */}
          <motion.div variants={itemVariants}>
            <h3 className="mb-6 text-xs font-bold uppercase tracking-[0.2em] text-blue-500">Company</h3>
            <ul className="space-y-3 text-sm text-slate-400">
              {['About Us', 'Leadership', 'Careers', 'Newsroom'].map((item) => (
                <li key={item}>
                  <Link 
                    to={`/${item.toLowerCase().replace(' ', '-')}`} 
                    className="group flex items-center hover:text-white transition-colors"
                  >
                    <span className="h-[1px] w-0 bg-blue-500 transition-all duration-300 group-hover:mr-2 group-hover:w-3" />
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Support Links */}
          <motion.div variants={itemVariants}>
            <h3 className="mb-6 text-xs font-bold uppercase tracking-[0.2em] text-blue-500">Support</h3>
            <ul className="space-y-3 text-sm text-slate-400">
              {['FAQs', 'Terms of Service', 'Contact Us', 'Team Support'].map((item) => (
                <li key={item}>
                  <Link 
                    to={`/${item.toLowerCase().replace(/\s+/g, '-')}`} 
                    className="group flex items-center hover:text-white transition-colors"
                  >
                    <span className="h-[1px] w-0 bg-blue-500 transition-all duration-300 group-hover:mr-2 group-hover:w-3" />
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Useful Links */}
          <motion.div variants={itemVariants}>
            <h3 className="mb-6 text-xs font-bold uppercase tracking-[0.2em] text-blue-500">Services</h3>
            <ul className="space-y-3 text-sm text-slate-400">
              {['Technical Support', 'Customer Support', 'Business Support', 'Company Overview'].map((item) => (
                <li key={item}>
                  <Link 
                    to={`/${item.toLowerCase().replace(/\s+/g, '-')}`} 
                    className="group flex items-center hover:text-white transition-colors"
                  >
                    <span className="h-[1px] w-0 bg-blue-500 transition-all duration-300 group-hover:mr-2 group-hover:w-3" />
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Resources */}
          <motion.div variants={itemVariants}>
            <h3 className="mb-6 text-xs font-bold uppercase tracking-[0.2em] text-blue-500">Resources</h3>
            <ul className="space-y-3 text-sm text-slate-400">
              {['Case Studies', 'Insights', 'Documentation', 'Partners'].map((item) => (
                <li key={item}>
                  <Link 
                    to={`/${item.toLowerCase().replace(/\s+/g, '-')}`} 
                    className="group flex items-center hover:text-white transition-colors"
                  >
                    <span className="h-[1px] w-0 bg-blue-500 transition-all duration-300 group-hover:mr-2 group-hover:w-3" />
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>

        {/* Bottom Bar */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-16 flex flex-col items-center justify-between gap-6 border-t border-slate-800/50 pt-8 text-xs font-medium text-slate-500 md:flex-row"
        >
          <p>© {new Date().getFullYear()} Sudhana Telecommunications Pvt Ltd. All rights reserved.</p>
          <div className="flex flex-wrap justify-center gap-x-8 gap-y-2">
            {['Privacy Policy', 'Terms of Service','Do Not Sell My Info' ,'Cookies'].map((text) => (
              <Link key={text} to={`/${text.toLowerCase().replace(/\s+/g, '-')}`} className="hover:text-blue-400 transition-colors uppercase tracking-widest">
                {text}
              </Link>
            ))}
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
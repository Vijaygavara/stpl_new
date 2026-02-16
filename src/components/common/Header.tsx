import React, { useState, useEffect, useRef } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { motion, AnimatePresence, useMotionValue, useSpring } from 'framer-motion';
import {
  Menu, X, ChevronDown, Shield, Network, Building2, Users,
  Briefcase, Phone, FileText, BookOpen, Award, Building,
} from 'lucide-react';

// ─── CURSOR GLOW (follows mouse inside nav) ──────────────────────────────────
const CursorGlow = () => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 120, damping: 18 });
  const sy = useSpring(y, { stiffness: 120, damping: 18 });

  useEffect(() => {
    const move = (e: MouseEvent) => { x.set(e.clientX); y.set(e.clientY); };
    window.addEventListener('mousemove', move);
    return () => window.removeEventListener('mousemove', move);
  }, [x, y]);

  return (
    <motion.div
      className="pointer-events-none fixed z-[9999] h-64 w-64 rounded-full opacity-[0.06]"
      style={{
        left: sx,
        top: sy,
        translateX: '-50%',
        translateY: '-50%',
        background: 'radial-gradient(circle, #3b82f6 0%, transparent 70%)',
      }}
    />
  );
};

// ─── ANIMATED GRID LINE BG ───────────────────────────────────────────────────
const NavGrid = () => (
  <motion.div
    className="absolute inset-0 overflow-hidden pointer-events-none"
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ duration: 1.5 }}
  >
    <div
      className="absolute inset-0 opacity-[0.04]"
      style={{
        backgroundImage:
          'linear-gradient(rgba(59,130,246,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.6) 1px, transparent 1px)',
        backgroundSize: '80px 80px',
      }}
    />
  </motion.div>
);

// ─── DROPDOWN ITEM ───────────────────────────────────────────────────────────
const DropdownItem = ({
  item,
  index,
}: {
  item: { name: string; desc: string; icon: React.ElementType; link: string };
  index: number;
}) => {
  const Icon = item.icon;
  return (
    <motion.div
      initial={{ opacity: 0, x: -12 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.055, duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
    >
      <Link
        to={item.link}
        className="group/item relative flex items-center gap-3 rounded-xl p-3 transition-all duration-200 hover:bg-white/5 overflow-hidden"
      >
        {/* Hover shine sweep */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-blue-500/0 via-blue-500/5 to-blue-500/0 translate-x-[-100%]"
          whileHover={{ translateX: '100%' }}
          transition={{ duration: 0.6 }}
        />

        {/* Icon */}
        <motion.div
          whileHover={{ scale: 1.12, rotate: 8 }}
          transition={{ type: 'spring', stiffness: 400, damping: 15 }}
          className="relative flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-blue-500/10 transition-colors duration-200 group-hover/item:bg-blue-600"
        >
          <Icon className="h-5 w-5 text-blue-400 transition-colors duration-200 group-hover/item:text-white" />
        </motion.div>

        <div className="relative">
          <div className="text-sm font-bold text-white transition-colors duration-200 group-hover/item:text-blue-400">
            {item.name}
          </div>
          <div className="text-[11px] text-slate-500 transition-colors duration-200 group-hover/item:text-slate-400">
            {item.desc}
          </div>
        </div>

        {/* Arrow on hover */}
        <motion.div
          className="ml-auto opacity-0 text-blue-400"
          animate={{}}
          whileHover={{}}
        >
          <motion.div
            initial={{ opacity: 0, x: -6 }}
            whileHover={{ opacity: 1, x: 0 }}
            className="text-blue-400 text-xs font-bold"
          >
            →
          </motion.div>
        </motion.div>
      </Link>
    </motion.div>
  );
};

// ─── MAIN HEADER ─────────────────────────────────────────────────────────────
const Header: React.FC = () => {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [activeNavItem, setActiveNavItem] = useState<string | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent body scroll when mobile menu open
  useEffect(() => {
    document.body.style.overflow = isMobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isMobileOpen]);

  const menuItems = {
    services: [
      { name: 'Leased Lines',    desc: 'Internet Leased Lines 1:1',  icon: Network,   link: '/our-services' },
      { name: 'Infrastructure',  desc: 'Scalable Infra solutions',   icon: Building,  link: '/our-services#infrastructure' },
      { name: 'Security',        desc: 'Zero-trust architecture',    icon: Shield,    link: '/our-services#security' },
      { name: 'SIP',             desc: 'Connected ecosystems',       icon: Phone,     link: '/services/sip' },
    ],
    company: [
      { name: 'About STPL',  desc: 'Our story & vision',   icon: Building2, link: '/about' },
      { name: 'Leadership',  desc: 'Meet our executives',  icon: Users,     link: '/leadership' },
      { name: 'Careers',     desc: 'Join our team',        icon: Briefcase, link: '/careers' },
      { name: 'Newsroom',    desc: 'Latest updates',       icon: FileText,  link: '/news-room' },
    ],
    resources: [
      { name: 'Case Studies',   desc: 'Success stories',          icon: Award,    link: '/case-studies' },
      { name: 'Insights',       desc: 'Industry research',         icon: BookOpen, link: '/insights' },
      { name: 'Documentation',  desc: 'Company overview & guides', icon: FileText, link: '/documentation' },
      { name: 'Partners',       desc: 'Ecosystem',                 icon: Users,    link: '/partners' },
    ],
  };

  // Debounced close for smooth hover
  const handleMouseEnter = (key: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setActiveDropdown(key);
    setActiveNavItem(key);
  };
  const handleMouseLeave = () => {
    closeTimer.current = setTimeout(() => {
      setActiveDropdown(null);
      setActiveNavItem(null);
    }, 120);
  };

  // ── Animation Variants ──────────────────────────────────────────────────────
  const dropdownVariants = {
    hidden: { opacity: 0, y: 15, scale: 0.95, filter: 'blur(4px)' },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      filter: 'blur(0px)',
      transition: { duration: 0.22, ease: [0.23, 1, 0.32, 1] },
    },
    exit: {
      opacity: 0,
      y: 10,
      scale: 0.96,
      filter: 'blur(3px)',
      transition: { duration: 0.15, ease: 'easeIn' },
    },
  };

  const headerVariants = {
    hidden: { y: -100, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
  };

  const mobileMenuVariants = {
    hidden: { opacity: 0, x: '100%' },
    visible: {
      opacity: 1,
      x: 0,
      transition: { type: 'spring', damping: 28, stiffness: 220 },
    },
    exit: {
      opacity: 0,
      x: '100%',
      transition: { type: 'spring', damping: 30, stiffness: 260 },
    },
  };

  return (
    <>
      <CursorGlow />

      <motion.header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'border-b border-white/10 bg-[#020617]/80 py-3 backdrop-blur-md shadow-[0_20px_50px_rgba(0,0,0,0.5)]'
            : 'bg-transparent py-6'
        }`}
        variants={headerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Subtle grid bg inside header */}
        {!scrolled && <NavGrid />}

        {/* Scrolled — animated border glow */}
        {scrolled && (
          <motion.div
            className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-blue-500/40 to-transparent"
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          />
        )}

        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 relative z-10">

          {/* ── LOGO ── */}
          <Link to="/" className="group flex items-center gap-3 z-50">
            <motion.div
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
              transition={{ type: 'spring', stiffness: 400, damping: 15 }}
              className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-Linear-to-br"
            >
              {/* Logo glow on hover */}
              <motion.div
                className="absolute inset-0 rounded-xl bg-blue-500/20 opacity-0 blur-md"
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              />
              <img
                src="/logo.png"
                alt="STPL Logo"
                className="h-full w-full object-contain relative z-10"
                onError={(e) => { e.currentTarget.style.display = 'none'; }}
              />
            </motion.div>

            <motion.div
              className="flex flex-col border-l border-white/20 pl-3"
              whileHover={{ x: 3 }}
              transition={{ type: 'spring', stiffness: 400, damping: 20 }}
            >
              <span className="text-lg font-black tracking-tighter text-white lg:text-xl leading-none">
                SUDHANA TELECOMMUNICATIONS
              </span>
              <motion.span
                className="text-[8px] font-bold uppercase tracking-[0.2em] text-blue-400"
                initial={{ opacity: 0.7 }}
                whileHover={{ opacity: 1 }}
              >
                Future of Connectivity
              </motion.span>
            </motion.div>
          </Link>

          {/* ── DESKTOP NAV ── */}
          <nav className="hidden h-full items-center gap-2 lg:flex">
            {Object.entries(menuItems).map(([key, items]) => (
              <div
                key={key}
                className="relative px-3 py-2"
                onMouseEnter={() => handleMouseEnter(key)}
                onMouseLeave={handleMouseLeave}
              >
                {/* Active indicator dot */}
                <AnimatePresence>
                  {activeNavItem === key && (
                    <motion.div
                      className="absolute bottom-0 left-1/2 h-0.5 w-4 -translate-x-1/2 rounded-full bg-blue-500"
                      layoutId="navIndicator"
                      initial={{ scaleX: 0, opacity: 0 }}
                      animate={{ scaleX: 1, opacity: 1 }}
                      exit={{ scaleX: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    />
                  )}
                </AnimatePresence>

                <motion.button
                  className="flex items-center gap-1 text-sm font-bold text-slate-300 transition-colors hover:text-white capitalize"
                  whileHover={{ color: '#fff' }}
                >
                  {key}
                  <motion.span
                    animate={{ rotate: activeDropdown === key ? 180 : 0 }}
                    transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
                  >
                    <ChevronDown
                      className={`h-3 w-3 transition-colors duration-200 ${
                        activeDropdown === key ? 'text-blue-500' : ''
                      }`}
                    />
                  </motion.span>
                </motion.button>

                <AnimatePresence>
                  {activeDropdown === key && (
                    <motion.div
                      variants={dropdownVariants}
                      initial="hidden"
                      animate="visible"
                      exit="exit"
                      onMouseEnter={() => handleMouseEnter(key)}
                      onMouseLeave={handleMouseLeave}
                      className="absolute left-1/2 top-full mt-2 w-80 -translate-x-1/2 rounded-2xl border border-white/10 bg-[#0B1221]/95 p-2 shadow-2xl backdrop-blur-2xl"
                      style={{
                        boxShadow:
                          '0 25px 60px rgba(0,0,0,0.6), 0 0 0 1px rgba(59,130,246,0.08), inset 0 1px 0 rgba(255,255,255,0.05)',
                      }}
                    >
                      {/* Top glow inside dropdown */}
                      <div className="absolute -top-px left-8 right-8 h-px bg-gradient-to-r from-transparent via-blue-500/50 to-transparent" />

                      <div className="grid gap-1">
                        {items.map((item, i) => (
                          <DropdownItem key={item.name} item={item} index={i} />
                        ))}
                      </div>

                      {/* Bottom flair */}
                      <div className="mt-2 rounded-xl border border-white/5 bg-white/[0.02] px-3 py-2 flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
                        <span className="text-[10px] text-slate-500 tracking-wider uppercase font-semibold">
                          {key === 'services' ? 'Enterprise-grade solutions' :
                           key === 'company'  ? 'Building the future together' :
                                                'Knowledge & partnerships'}
                        </span>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}

            <NavLink
              to="/solutions"
              className={({ isActive }) =>
                `relative px-4 py-2 text-sm font-bold transition-all hover:text-white ${
                  isActive ? 'text-blue-500' : 'text-slate-300'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  Solutions
                  {isActive && (
                    <motion.div
                      layoutId="activeLink"
                      className="absolute bottom-0 left-1/2 h-0.5 w-4 -translate-x-1/2 rounded-full bg-blue-500"
                    />
                  )}
                </>
              )}
            </NavLink>

            <NavLink
              to="/contact-us"
              className={({ isActive }) =>
                `relative px-4 py-2 text-sm font-bold transition-all hover:text-white ${
                  isActive ? 'text-blue-500' : 'text-slate-300'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  Contact
                  {isActive && (
                    <motion.div
                      layoutId="activeLink"
                      className="absolute bottom-0 left-1/2 h-0.5 w-4 -translate-x-1/2 rounded-full bg-blue-500"
                    />
                  )}
                </>
              )}
            </NavLink>
          </nav>

          {/* ── CTA + Mobile Toggle ── */}
          <div className="flex items-center gap-4">
            <Link
              to="/contact"
              className="group hidden lg:inline-flex items-center gap-2 overflow-hidden rounded-full bg-blue-600 px-6 py-2.5 text-sm font-bold text-white transition-all duration-300 hover:bg-blue-500 hover:shadow-[0_0_30px_rgba(37,99,235,0.5)] active:scale-95 relative"
            >
              {/* Shimmer */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/15 to-transparent -translate-x-full"
                animate={{ translateX: ['−100%', '200%'] }}
                transition={{ duration: 2.5, repeat: Infinity, repeatDelay: 1.5, ease: 'easeInOut' }}
              />
              <Phone className="h-4 w-4 relative z-10 transition-transform group-hover:-rotate-12 duration-300" />
              <span className="relative z-10">Get in Touch</span>
            </Link>

            <motion.button
              whileTap={{ scale: 0.88 }}
              whileHover={{ scale: 1.05 }}
              transition={{ type: 'spring', stiffness: 400, damping: 15 }}
              className="relative flex h-11 w-11 items-center justify-center rounded-xl bg-white/5 text-white lg:hidden border border-white/10 hover:bg-white/10 hover:border-blue-500/30 transition-colors duration-200"
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              aria-label="Toggle menu"
            >
              <AnimatePresence mode="wait">
                {isMobileOpen ? (
                  <motion.span
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.18 }}
                  >
                    <X className="h-5 w-5" />
                  </motion.span>
                ) : (
                  <motion.span
                    key="open"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.18 }}
                  >
                    <Menu className="h-5 w-5" />
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          </div>
        </div>

        {/* ── MOBILE MENU ── */}
        <AnimatePresence>
          {isMobileOpen && (
            <motion.div
              variants={mobileMenuVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="fixed inset-0 top-0 z-40 flex h-screen w-full flex-col bg-[#020617] pt-24 lg:hidden overflow-y-auto"
            >
              {/* Ambient glow */}
              <div className="absolute top-32 left-1/2 -translate-x-1/2 w-80 h-80 rounded-full bg-blue-600/10 blur-[80px] pointer-events-none" />

              {/* Grid lines */}
              <div
                className="absolute inset-0 opacity-[0.03] pointer-events-none"
                style={{
                  backgroundImage:
                    'linear-gradient(rgba(59,130,246,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.8) 1px, transparent 1px)',
                  backgroundSize: '60px 60px',
                }}
              />

              <div className="relative flex flex-col gap-3 p-6">
                {['Services', 'Solutions', 'Company', 'Resources', 'Contact'].map((item, i) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, x: 40, filter: 'blur(8px)' }}
                    animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ delay: i * 0.07, duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
                  >
                    <Link
                      to={`/${item.toLowerCase()}`}
                      className="group flex items-center justify-between rounded-2xl border border-white/5 bg-white/5 p-5 text-xl font-bold text-white hover:bg-white/8 hover:border-blue-500/30 active:bg-blue-600 transition-all duration-200"
                      onClick={() => setIsMobileOpen(false)}
                    >
                      <span className="group-hover:text-blue-400 transition-colors duration-200">
                        {item}
                      </span>
                      <motion.div
                        whileHover={{ x: 4 }}
                        transition={{ type: 'spring', stiffness: 400, damping: 15 }}
                      >
                        <ChevronDown className="-rotate-90 h-5 w-5 text-slate-500 group-hover:text-blue-400 transition-colors duration-200" />
                      </motion.div>
                    </Link>
                  </motion.div>
                ))}

                <motion.div
                  initial={{ opacity: 0, y: 24, filter: 'blur(8px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ delay: 0.42, duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
                  className="mt-4"
                >
                  <Link
                    to="/contact"
                    className="group relative flex items-center justify-center gap-3 rounded-2xl bg-blue-600 p-5 text-lg font-bold text-white shadow-xl shadow-blue-900/30 hover:bg-blue-500 transition-all duration-200 overflow-hidden"
                    onClick={() => setIsMobileOpen(false)}
                  >
                    {/* Shimmer */}
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/15 to-transparent"
                      initial={{ translateX: '-100%' }}
                      animate={{ translateX: '200%' }}
                      transition={{ duration: 2, repeat: Infinity, repeatDelay: 1, ease: 'easeInOut' }}
                    />
                    <Phone className="h-5 w-5 relative z-10 transition-transform group-hover:-rotate-12 duration-300" />
                    <span className="relative z-10">Start a Conversation</span>
                  </Link>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
    </>
  );
};

export default Header;
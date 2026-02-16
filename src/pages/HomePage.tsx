import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom'; // correct import for routing
import BrandCard from '../components/sections/BrandCard';
import NewsCard from '../components/sections/NewsCard';

const HomePage: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      title: "Internet Leased Lines for Seamless Connectivity",
      subtitle: "Reliable | High-Speed | Dual Redundancy.",
      image: "https://www.fiberpipe.in/img/new-images/Services-(L.L)-Images-(630X458).jpg",
      bg: "from-transparent via-[#020617]/20 to-[#020617]"
    },
    {
      title: "Optimize Your IT Infrastructure",
      subtitle: "IT infrastructure can be challenging and time-consuming for businesses.",
      image: "https://images.unsplash.com/photo-1698668975271-2ba9a323be6b?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      bg: "from-transparent via-[#020617]/20 to-[#020617]"
    },
    {
      title: "Unlock the Power of SIP Trunking",
      subtitle: "Enabling you to make data-driven decisions to optimize your communication strategies.",
      image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=2070",
      bg: "from-transparent via-[#020617]/20 to-[#020617]"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const containerverbatiModuleSyntaxs = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1, 
      transition: { staggerChildren: 0.15 } 
    }
  };

  return (
    <div className="min-h-screen bg-[#020617] text-white overflow-x-hidden">
      
      {/* 1️⃣ ADVANCED HERO SLIDER */}
      <section className="relative h-[85vh] lg:h-screen w-full overflow-hidden bg-[#020617]">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            className="absolute inset-0 flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2 }}
          >
            {/* BACKGROUND IMAGE LAYER */}
            <motion.div
              initial={{ scale: 1.15, opacity: 0 }}
              animate={{ scale: 1, opacity: 0.5 }}
              exit={{ scale: 1.05, opacity: 0 }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className="absolute inset-0 z-0"
            >
              <img 
                src={slides[currentSlide].image} 
                alt="Background" 
                className="h-full w-full object-cover object-center"
              />
              <div className={`absolute inset-0 bg-gradient-to-b ${slides[currentSlide].bg} mix-blend-multiply`} />
              <div className="absolute inset-0 bg-[#020617]/50" />
            </motion.div>

            {/* CONTENT LAYER */}
            <div className="relative z-10 w-full max-w-7xl px-6 lg:px-8">
              <div className="text-center">
                <motion.div
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.4, duration: 0.8 }}
                >
                  <span className="mb-6 inline-block rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-blue-400 backdrop-blur-md">
                    Global Technology Partner
                  </span>

                  <h1 className="mb-6 text-4xl font-extrabold tracking-tight text-white sm:text-6xl lg:text-8xl leading-[1.1]">
                    {slides[currentSlide].title}
                  </h1>

                  <p className="mx-auto mb-10 max-w-2xl text-base text-slate-300 sm:text-lg lg:text-xl">
                    {slides[currentSlide].subtitle}
                  </p>

                  {/* FIXED: Buttons now properly aligned and visible */}
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-5 sm:gap-6">
                    <Link
                      to="/solutions"
                      className="w-full sm:w-auto rounded-full bg-blue-600 px-10 py-4 font-bold text-white transition-all hover:bg-blue-500 hover:scale-105 active:scale-95 shadow-lg shadow-blue-600/20 text-center"
                    >
                      Explore Solutions
                    </Link>

                    <Link
                      to="/contact"
                      className="w-full sm:w-auto rounded-full border border-slate-700 bg-slate-900/50 px-10 py-4 font-bold text-white backdrop-blur-md transition-all hover:bg-white hover:text-black hover:scale-105 text-center"
                    >
                      Contact Sales
                    </Link>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Navigation Indicators */}
        <div className="absolute bottom-10 left-1/2 z-20 flex -translate-x-1/2 gap-3">
          {slides.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setCurrentSlide(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={`h-1.5 rounded-full transition-all duration-500 focus:outline-none focus:ring-2 focus:ring-blue-400 ${
                currentSlide === i
                  ? 'w-12 bg-blue-500'
                  : 'w-2 bg-slate-700 hover:bg-slate-500'
              }`}
            />
          ))}
        </div>
      </section>

      {/* 2️⃣ NEWS/INSIGHTS SECTION */}
      <section className="relative z-30 -mt-20 px-4 sm:px-6">
        <motion.div 
          verbatiModuleSyntaxs={containerverbatiModuleSyntaxs}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="mx-auto max-w-7xl"
        >
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <NewsCard 
              title="High-speed, reliable internet connectivity with scalable plans." 
              category="Internet" 
              image="https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800" 
            />
            <NewsCard 
              title="End-to-end network monitoring and optimization." 
              category="Managed Network" 
              image="https://images.unsplash.com/photo-1683322499436-f4383dd59f5a?q=80&w=1171" 
            />
            <NewsCard 
              title="Maintain IT Infrastructure solutions tailored to your business." 
              category="Solutions" 
              image="https://images.unsplash.com/photo-1762163516269-3c143e04175c?q=80&w=1176" 
            />
            <NewsCard 
              title="Enterprise-grade physical and digital security solutions." 
              category="Security" 
              image="https://securitybrief.com.au/uploads/story/2022/08/05/GettyImages-1296650655.webp" 
            />
          </div>
        </motion.div>
      </section>

      {/* 3️⃣ INTRODUCTION SECTION */}
      <section className="py-24 lg:py-32 relative overflow-hidden bg-[#020617]">
        {/* Subtle Background Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-blue-600/5 blur-[120px] rounded-full z-0" />

        <div className="mx-auto max-w-7xl px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* TEXT CONTENT */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <div className="flex items-center gap-3 mb-6">
                <span className="h-0.5 w-8 bg-blue-500"></span>
                <h2 className="text-xs font-bold uppercase tracking-[0.3em] text-blue-500">Introducing Sudhana Telecommunications</h2>
              </div>
              
              <h3 className="text-4xl font-bold text-white sm:text-5xl lg:text-6xl leading-[1.1] mb-8">
                Driving the Future of <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-500">Digital Infrastructure.</span>
              </h3>
              
              <p className="text-lg leading-relaxed text-slate-400 mb-10">
                At Sudhana Telecommunications (STPL), we don't just provide services; we build the backbone of your digital success. From high-speed fiber connectivity to complex IT ecosystems, we ensure your business stays ahead in a hyper-connected world.
              </p>

              <div className="flex flex-wrap gap-6 items-center">
                <button className="group relative overflow-hidden rounded-full bg-blue-600 px-8 py-4 font-bold text-white transition-all hover:bg-blue-500 hover:shadow-[0_0_30px_rgba(37,99,235,0.4)]">
                  <span className="relative z-10">Learn Our Story</span>
                  <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-500 group-hover:translate-x-full" />
                </button>
                
                <div className="flex items-center gap-4 border-l border-slate-800 pl-6">
                  <div className="text-3xl font-bold text-white">10+</div>
                  <div className="text-xs uppercase tracking-tighter text-slate-500 font-bold">Years of <br/> Excellence</div>
                </div>
              </div>
            </motion.div>
            
            {/* IMAGE COMPOSITION WITH ANIMATION */}
            <div className="relative">
              {/* Main Image Container */}
              <motion.div 
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1 }}
                className="relative z-10 rounded-[2.5rem] overflow-hidden border border-white/10 shadow-2xl"
              >
                <img 
                  src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=1000&auto=format&fit=crop" 
                  alt="STPL Innovation Center" 
                  className="w-full aspect-4/5 object-cover brightness-90 hover:scale-105 transition-transform duration-1000"
                />
                {/* Inner Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-transparent to-transparent opacity-60" />
              </motion.div>

              {/* FLOATING SECONDARY CARD */}
              <motion.div
                animate={{ 
                  y: [0, -20, 0],
                }}
                transition={{ 
                  duration: 5, 
                  repeat: Infinity, 
                  ease: "easeInOut" 
                }}
                className="absolute -bottom-10 -left-10 z-20 hidden md:block w-64 p-6 rounded-3xl border border-white/10 bg-slate-900/80 backdrop-blur-xl shadow-2xl"
              >
                <div className="flex flex-col gap-3">
                  <div className="h-10 w-10 rounded-full bg-blue-500 flex items-center justify-center text-white shadow-lg shadow-blue-500/30">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m13.35-.622l1.757-1.757a4.5 4.5 0 00-6.364-6.364l-4.5 4.5a4.5 4.5 0 001.242 7.244" />
                    </svg>
                  </div>
                  <p className="text-sm font-bold text-white">Advanced Connectivity</p>
                  <p className="text-xs text-slate-400 leading-tight">Reliable network uptime with enterprise-grade dual redundancy.</p>
                </div>
              </motion.div>

              {/* Decorative Background Element */}
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-blue-600/20 rounded-full blur-[80px] -z-10 animate-pulse" />
            </div>
          </div>
        </div>
      </section>

      {/* 4️⃣ CORE CAPABILITIES */}
      <section className="bg-slate-950/50 py-24 border-y border-white/5">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-16 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div>
              <h2 className="text-xs font-bold uppercase tracking-[0.3em] text-blue-500">Expertise</h2>
              <h3 className="mt-3 text-3xl font-bold text-white sm:text-4xl">Core Service Vertical.</h3>
            </div>
            <a href="/services" className="group flex items-center text-sm font-bold text-slate-400 transition-colors hover:text-blue-400">
              Explore All Services <span className="ml-2 transition-transform group-hover:translate-x-2">→</span>
            </a>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { name: "Managed IT Services", cat: "Infrastructure" },
              { name: "Internet Leased Lines", cat: "Connectivity" },
              { name: "SIP Trunking Solutions", cat: "Telephony" },
              { name: "In-Building Solutions", cat: "Operations" },          
            ].map((brand, i) => (
              <BrandCard key={i} name={brand.name} category={brand.cat} index={i} />
            ))}
          </div>
        </div>
      </section>
        
      {/* 5️⃣ CAREERS CTA */}
      <section className="py-24 px-4 sm:px-6">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto max-w-7xl relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br  to-blue-900 px-8 py-16 text-center shadow-2xl md:py-24"
        >
          {/* Decorative Orbs */}
          <div className="absolute -left-20 -top-20 h-80 w-80 rounded-full bg-white/10 blur-[100px]"></div>
          <div className="absolute -right-20 -bottom-20 h-80 w-80 rounded-full bg-blue-400/20 blur-[100px]"></div>
          
          <div className="relative z-10">
            <h2 className="mx-auto max-w-4xl text-3xl font-bold text-white sm:text-4xl lg:text-6xl leading-tight">
              Ready to Upgrade Your <br /> Digital Infrastructure?
            </h2>
            <p className="mx-auto mt-6 mb-10 max-w-2xl text-lg text-blue-100/80">
              Join hundreds of enterprises that trust STPL for their mission-critical connectivity and IT security needs.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-5 sm:gap-6">
                    <Link
                      to="/contact"
                      className="w-full sm:w-auto rounded-full bg-green-600 px-10 py-4 font-bold text-white transition-all hover:bg-green-500 hover:scale-105 active:scale-95 shadow-lg shadow-green-600/20 text-center"
                    >
                      Talk to an Expert
                    </Link>
                    </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
};

export default HomePage;
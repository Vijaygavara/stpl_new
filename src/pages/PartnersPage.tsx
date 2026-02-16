import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Award, Handshake, Globe2, Building2, ShieldCheck,
  MapPin, Users2, Cpu, ArrowUpRight, HardHat, X,
  LayoutList, LayoutGrid,
} from 'lucide-react';

const PartnersPage: React.FC = () => {
  const [selectedPartner, setSelectedPartner] = useState<any>(null);
  const [viewMode, setViewMode] = useState<'list' | 'panel'>('panel');

  // Strategic Partners with images (you can replace with real partner images)
  const strategicPartners = [
    { name: "ZOHO", tier: "Alliance Partner", logo: "", color: "from-blue-700 to-indigo-600", image: "https://i.ytimg.com/vi/VHzesoI-HXw/maxresdefault.jpg" },
    { name: "AWS", tier: "Data Storage Partner", logo: "", color: "from-orange-500 to-yellow-500", image: "https://media2.dev.to/dynamic/image/width=800%2Cheight=%2Cfit=scale-down%2Cgravity=auto%2Cformat=auto/https%3A%2F%2Fdev-to-uploads.s3.amazonaws.com%2Fuploads%2Farticles%2Fcvvwv77u9oivso9oxspw.png" },
    { name: "Microsoft ", tier: "Application Partner", logo: "", color: "from-blue-600 to-cyan-500", image: "https://gamingbolt.com/wp-content/uploads/2021/04/Microsoft-logo.jpg" },
    { name: "Google Cloud", tier: "Cloud Partner", logo: "", color: "from-green-500 to-emerald-600", image: "https://devoncroft.com/wp-content/uploads/2019/08/Google-Cloud-Logo-180pxX180px.png" },
    { name: "Cisco", tier: "Technology Partner", logo: "", color: "from-gray-700 to-slate-600", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR5d-ZnXBDXetAp5IRU39kWvz8mx5BwelDn4A&s" },
    { name: "ZOHO ONE", tier: "CRM Partner", logo: "", color: "from-red-600 to-orange-500", image: "https://www.zohowebstatic.com/sites/zweb/images/ogimage/crm-logo.png" },
  ];

  const Itpartners = [
    "aruba.png", "canon.png", "cisco.png", "cisco-meraki.avif", "fortigate.png",
    "paloalto.png", "sophos.png", "sonicwall.png", "mikrotik.png", "rukus.png",
    "tp-link.png", "ploy.png", "logitech.jpeg", "matrix.png", "zyco.png",
    "dell.png", "hp.png", "lenovo.png", "samsung.png"
  ];

  const telecomLogos = [
    "Tata.png", "airtel.png", "ttsl.jpg", "bsnl.png", "jio.png",
    "Sify--1.png", "act.png", "vi.png", "pioneer.png"
  ];

  const infraLogos = [
    "PURVA.png", "gowra_ventures_logo.jpg", "rmz.png", "auroreality.jpg",
    "rajpushap.png", "terminus.png", "dsl.jpg", "salarpuria-sattva.png",
    "preston-developers.jpeg"
  ];

  // White-background marquee
  const Marquee = ({ items }: { items: string[] }) => (
    <div className="overflow-hidden py-6">
      <motion.div
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        className="flex gap-8 whitespace-nowrap"
      >
        {[...items, ...items].map((src, i) => (
          <div
            key={i}
            className="h-28 w-48 md:w-56 flex-shrink-0 bg-white rounded-2xl p-5 flex items-center justify-center shadow-md border border-gray-200 hover:shadow-xl hover:border-blue-300 transition-all duration-300"
          >
            <img
              src={`/${src}`}
              alt={src}
              className="max-h-full max-w-full object-contain grayscale hover:grayscale-0 transition-all duration-500"
            />
          </div>
        ))}
      </motion.div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#020617] text-slate-200 pb-24">
      {/* Modal - unchanged */}
      <AnimatePresence>
        {selectedPartner && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-black/90 backdrop-blur-xl"
            onClick={() => setSelectedPartner(null)}
          >
            <motion.div
              initial={{ scale: 0.85, y: 60 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.85, y: 60 }}
              className="bg-white border border-gray-200 rounded-3xl w-full max-w-3xl overflow-hidden shadow-2xl"
              onClick={e => e.stopPropagation()}
            >
              <div className={`h-3 w-full bg-gradient-to-r ${selectedPartner.color}`} />
              <div className="relative">
                <img
                  src={selectedPartner.image}
                  alt={selectedPartner.name}
                  className="w-full h-64 md:h-80 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent" />
              </div>
              <div className="p-8 md:p-12 text-slate-800">
                <button
                  onClick={() => setSelectedPartner(null)}
                  className="absolute top-6 right-6 text-slate-600 hover:text-slate-900 transition-colors"
                >
                  <X size={32} />
                </button>
                <div className="text-8xl mb-6 drop-shadow-md">{selectedPartner.logo}</div>
                <h2 className="text-4xl md:text-5xl font-bold mb-3">{selectedPartner.name}</h2>
                <p className="text-2xl text-blue-600 font-semibold mb-8">{selectedPartner.tier}</p>
                <p className="text-lg leading-relaxed">
                  As a trusted {selectedPartner.tier.toLowerCase()} of Sudhana Telecommunications, we deliver enterprise-grade solutions with world-class support, cutting-edge integration, and 24/7 reliability.
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header + Toggle */}
      <section className="relative pt-28 pb-12 px-6 text-center">
        <div className="mx-auto max-w-7xl relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="inline-flex items-center gap-3 rounded-full border border-blue-500/30 bg-blue-500/10 px-6 py-2.5 text-sm font-semibold text-blue-400 mb-6">
              <Handshake size={18} /> Trusted Global Ecosystem
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight mb-6">
              Our <span className="text-blue-400">Trusted Partners</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-400 max-w-3xl mx-auto mb-10">
              Collaborating with global leaders to deliver secure, scalable, and high-performance connectivity solutions.
            </p>

            {/* View Toggle - white background style */}
            <div className="inline-flex bg-white/10 backdrop-blur-md border border-white/20 rounded-full p-1.5 mb-12 shadow-lg">
              <button
                onClick={() => setViewMode('panel')}
                className={`px-7 py-3 rounded-full text-sm md:text-base font-medium transition-all duration-300 ${
                  viewMode === 'panel'
                    ? 'bg-white text-slate-900 shadow-md'
                    : 'text-white hover:bg-white/20'
                }`}
              >
                <LayoutGrid size={20} className="inline mr-2" />
                Panel View
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`px-7 py-3 rounded-full text-sm md:text-base font-medium transition-all duration-300 ${
                  viewMode === 'list'
                    ? 'bg-white text-slate-900 shadow-md'
                    : 'text-white hover:bg-white/20'
                }`}
              >
                <LayoutList size={20} className="inline mr-2" />
                List View
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* STRATEGIC PARTNERS - List or Panel */}
      <section className="px-6 pb-20">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-10 flex items-center gap-3">
            <ShieldCheck className="text-blue-400" size={32} />
            Strategic Technology Partners
          </h2>

          <AnimatePresence mode="wait">
            {viewMode === 'panel' ? (
              // Panel View - white cards
              <motion.div
                key="panel"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6"
              >
                {strategicPartners.map((partner, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.06 }}
                    whileHover={{ y: -12, scale: 1.04 }}
                    onClick={() => setSelectedPartner(partner)}
                    className="group cursor-pointer bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-blue-500/20 transition-all duration-300 border border-gray-200"
                  >
                    <div className="relative h-40 md:h-48 overflow-hidden">
                      <img
                        src={partner.image}
                        alt={partner.name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                      <div className="absolute bottom-4 left-4 text-7xl drop-shadow-2xl">
                        {partner.logo}
                      </div>
                    </div>
                    <div className="p-5 text-center">
                      <h3 className="font-bold text-lg text-slate-900 mb-1">{partner.name}</h3>
                      <p className="text-blue-600 text-sm font-medium">{partner.tier}</p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              // List View - white cards
              <motion.div
                key="list"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-6"
              >
                {strategicPartners.map((partner, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.08 }}
                    whileHover={{ x: 10 }}
                    onClick={() => setSelectedPartner(partner)}
                    className="group flex flex-col md:flex-row items-center gap-6 p-6 bg-white rounded-2xl shadow-lg hover:shadow-2xl hover:shadow-blue-500/20 transition-all duration-300 border border-gray-200 cursor-pointer"
                  >
                    <div className="w-32 h-32 md:w-40 md:h-40 rounded-xl overflow-hidden flex-shrink-0 bg-gray-50">
                      <img
                        src={partner.image}
                        alt={partner.name}
                        className="w-full h-full object-cover transition-transform group-hover:scale-110 duration-500"
                      />
                    </div>
                    <div className="flex-1 text-center md:text-left">
                      <h3 className="text-2xl font-bold text-slate-900 mb-2">{partner.name}</h3>
                      <p className="text-blue-600 font-medium text-lg">{partner.tier}</p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* MARQUEE SECTIONS - All white cards */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="text-3xl font-bold text-white mb-10 flex items-center gap-3">
            <HardHat className="text-blue-400" /> Technology Partners
          </h2>
          <Marquee items={Itpartners} />
        </div>
      </section>

      <section className="py-16 bg-slate-950/30">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="text-3xl font-bold text-white mb-10 flex items-center gap-3">
            <Building2 className="text-blue-400" /> Telecom Service Partners
          </h2>
          <Marquee items={telecomLogos} />
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="text-3xl font-bold text-white mb-10 flex items-center gap-3">
            <HardHat className="text-blue-400" /> Infrastructure Partners
          </h2>
          <Marquee items={infraLogos} />
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 text-center">
        <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Partner with the Best?
          </h2>
          <p className="text-xl text-slate-300 mb-10 max-w-3xl mx-auto">
            Join the ecosystem powering Hyderabad’s top IT parks and enterprises.
          </p>
          <button className="bg-blue-600 hover:bg-blue-500 px-12 py-6 rounded-full text-xl font-bold transition-all flex items-center gap-3 mx-auto shadow-xl shadow-blue-600/20">
            Start Collaboration <ArrowUpRight className="group-hover:rotate-45 transition-transform" />
          </button>
        </motion.div>
      </section>
    </div>
  );
};

export default PartnersPage;
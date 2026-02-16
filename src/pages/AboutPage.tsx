import React from 'react';
import { motion } from 'framer-motion';
import { 
  ArrowRight,
  Globe,
  Users,
  ExternalLink as LinkIcon,
  PhoneCall,
  ChevronRight
} from 'lucide-react';
import { Link } from 'react-router-dom';

const AboutPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#020617] text-slate-200 selection:bg-blue-500/30 font-sans">
      
      {/* 1️⃣ OUR STORY HERO SECTION */}
      <section className="relative h-[70vh] flex items-center overflow-hidden">
        {/* Background Image: Corporate Building / Telecom Tower */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=2070" 
            className="w-full h-full object-cover opacity-60"
            alt="Corporate Foundation"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#020617] via-[#020617]/80 to-transparent" />
        </div>

        <div className="mx-auto max-w-7xl px-6 relative z-10 w-full">
          <motion.div 
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="max-w-3xl border-l-4 border-slate-500 pl-8"
          >
            <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight">
              Our story: <span className="text-[#00AEEF]">How we uncomplicate and innovate</span>
            </h1>
          </motion.div>
        </div>
      </section>

      {/* 2️⃣ WHAT SETS US APART (Advanced) */}
      <section className="py-24 px-6 relative bg-[#020617] overflow-hidden">
        {/* Ambient Glow */}
        <div className="absolute -top-40 -right-40 w-[500px] h-[500px] bg-[#00AEEF]/10 blur-[140px]" />

        <div className="mx-auto max-w-7xl relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="grid lg:grid-cols-2 gap-12 mb-20"
          >
            <h2 className="text-5xl font-bold text-white leading-tight">
              Sudhana's{' '}
              <span className="text-[#00AEEF]">Messaging Solutions That Matter.</span>
            </h2>

            <p className="text-xl text-slate-400 leading-relaxed">
              Sudhana Telecommunications Pvt Ltd (STPL) is a leading provider of secure and
              efficient messaging solutions, specializing in SMS, Email, and Voice services.
              At STPL, we pride ourselves on our commitment to quality and customer satisfaction.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
            viewport={{ once: true }}
            className="relative aspect-video lg:aspect-[21/9] rounded-3xl overflow-hidden group"
          >
            {/* Background Image */}
            <img
              src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=2072"
              className="absolute inset-0 w-full h-full object-cover opacity-40 
                        scale-100 group-hover:scale-110 transition-transform duration-1000 ease-out"
              alt="Global Presence"
            />

            {/* Overlays */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#00AEEF]/20 via-[#020617]/40 to-[#020617]/80" />
            <div className="absolute inset-0 backdrop-blur-[3px]" />

            {/* Cards */}
            <div className="relative z-10 grid md:grid-cols-2 gap-6 p-8 h-full">
              {[
                {
                  title: "One World, one contract",
                  desc: "Sudhana Telecommunications Private Limited (STPL) operates across all major IT buildings located in Hyderabad and is expanding gateway services to every IT/ITES building in Telangana. Our highly qualified team brings esteemed experience in ISP and Cloud services."
                },
                {
                  title: "Region presence",
                  desc: "We specialize in deploying multiple services including Data, Voice, Video, and IBS—offering both wired and wireless solutions like DSL, ADSL, Metro Ethernet, and GPON with triple play services, ILL, and Broadband. With strong onsite support and 24/7 certified network administrators, STPL ensures reliability and unique solutions for every customer."
                },
                {
                  title: "Our Customers, Our Focus",
                  desc: "We deliver the mobility benefits of truly wired/wireless internet, whether inside or outside the office. The STPL team has strong dedicated Onsite Support with 24/7 Trained and Certified Network & System Administrators."
                },
                {
                  title: "A leader in network services",
                  desc: "STPL is operating in all Major IT Buildings located in Hyderabad Region. We have a Highly Qualified Team with Esteem Experience in ISP and Cloud Services, and we are expanding our Gateway Services to each and every IT/ITES Building in Telangana Region."
                }
              ].map((card, i) => (
                <motion.div
                  key={i}
                  whileHover={{ y: -6 }}
                  transition={{ type: 'spring', stiffness: 200, damping: 18 }}
                  className="relative bg-slate-900/60 backdrop-blur-xl 
                            border border-white/10 p-8 rounded-2xl
                            hover:border-[#00AEEF]/40 hover:bg-slate-800/80
                            shadow-lg hover:shadow-[#00AEEF]/20 transition-all"
                >
                  {/* Accent Line */}
                  <div className="absolute left-0 top-6 h-12 w-1 bg-[#00AEEF] rounded-full opacity-70" />

                  <h3 className="text-2xl font-bold text-[#00AEEF] mb-3">
                    {card.title}
                  </h3>
                  <p className="text-slate-300 text-sm leading-relaxed">
                    {card.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>


      {/* 3️⃣ INNOVATE, GROW, BELONG (Image 2) */}
      <section className="py-24 px-6">
        <div className="mx-auto max-w-7xl">
          <div className="relative rounded-[2.5rem] overflow-hidden bg-slate-900 min-h-[500px] flex items-center">
            <img 
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=2070" 
              className="absolute inset-0 w-full h-full object-cover opacity-40"
              alt="Team Collaboration"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent" />

            <div className="relative z-10 p-12 md:p-20 max-w-2xl">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Innovate, Grow, Belong: <br />
                <span className="text-[#00AEEF]">Your Career Here</span>
              </h2>
              <p className="text-slate-200 text-lg mb-8 leading-relaxed">
                Discover a vibrant and inclusive workplace where your career can thrive. 
                At STPL, we foster a culture of daring, responsiveness, inclusivity, venturing and ethical practices, 
                empowering our 200+ employees across Telegana.In future we are planning to expand our team to 500+ employees. Join us to be part of a dynamic team that values innovation, growth, and belonging. Explore exciting career opportunities with us and help shape the future of telecommunications.
              </p>
              <button className="px-10 py-3 border-2 border-white text-white rounded-full font-bold hover:bg-white hover:text-black transition-all">
                Join Us
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4️⃣ WHAT'S NEXT (Image 2 bottom) */}
      <section className="py-24 px-6 bg-[#020617]">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-5xl font-bold text-white text-center mb-20">
            What’s <span className="text-[#00AEEF]">next?</span>
          </h2>
          
          <div className="grid md:grid-cols-3 gap-12">
            <div className="border-l border-slate-700 pl-8 hover:border-[#00AEEF] transition-colors group">
              <h3 className="text-2xl font-bold text-white mb-4">Experience our solutions</h3>
              <p className="text-slate-400 mb-6 text-sm leading-relaxed">
                Engage with interactive demos, insightful surveys, and calculators to uncover how our solutions fit your needs.
              </p>
              <Link to="#" className="text-[#00AEEF] flex items-center gap-2 font-bold group-hover:translate-x-2 transition-transform">
                Go To Demo Experience Hub <LinkIcon size={16} />
              </Link>
            </div>

            <div className="border-l border-slate-700 pl-8 hover:border-[#00AEEF] transition-colors group">
              <h3 className="text-2xl font-bold text-white mb-4">Talk to us</h3>
              <p className="text-slate-400 mb-6 text-sm leading-relaxed">
                Talk to our experts to know about the STPL Digital Fabric and next-gen connectivity.
              </p>
              <Link to="#" className="text-[#00AEEF] flex items-center gap-2 font-bold group-hover:translate-x-2 transition-transform">
                Contact Us <LinkIcon size={16} />
              </Link>
            </div>

            <div className="border-l border-slate-700 pl-8 hover:border-[#00AEEF] transition-colors group">
              <h3 className="text-2xl font-bold text-white mb-4">Exclusively for you</h3>
              <p className="text-slate-400 mb-6 text-sm leading-relaxed">
                Get exclusive insights on the STPL Digital Fabric and other platforms and solutions.
              </p>
              <div className="h-6" /> {/* Spacer to align with others */}
            </div>
          </div>
        </div>
      </section>

      {/* 5️⃣ FINAL CALL TO ACTION (Image 1) */}
      <section className="py-24 px-6 bg-[#020617] border-t border-white/5">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col md:flex-row justify-between items-center gap-12">
            <div className="max-w-3xl">
              <h2 className="text-3xl md:text-4xl font-light text-white mb-4 leading-tight">
                To build a strong digital foundation for tomorrow, <span className="text-[#00AEEF] font-semibold">talk to us today</span>
              </h2>
              <p className="text-slate-500 text-lg">
                Simplify your IT Infrastructure, uncomplicate your processes and make your enterprise’s digital foundation, business and future-ready.
              </p>
            </div>
            <button className="whitespace-nowrap px-12 py-4 bg-[#00AEEF] text-white rounded-full font-bold text-lg shadow-[0_0_20px_rgba(0,174,239,0.3)] hover:scale-105 transition-transform">
              Contact Us
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};

export default AboutPage;
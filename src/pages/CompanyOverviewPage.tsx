// import React from "react";
import {
  CheckCircle,
  Network,
  Cloud,
  ShieldCheck,
  Phone,
  Users,
  Eye,
  Target,
  Handshake,
} from "lucide-react";

const CompanyOverviewPage = () => {
  return (
    <main className="min-h-screen bg-[#020617] text-white">
      {/* Hero Section */}
      <section
        className="relative min-h-[80vh] flex items-center justify-center text-center px-5 py-20 md:py-32 bg-cover bg-center"
        style={{
          backgroundImage: "url('/building-connections.webp')",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/70 to-black/90" />

        <div className="relative z-10 max-w-6xl mx-auto">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 tracking-tight">
            Welcome to STPL
          </h1>

          <p className="text-xl md:text-2xl opacity-90 mb-12">
            Empowering Connections, Enabling Progress
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="bg-slate-900/60 backdrop-blur-sm p-6 rounded-xl border border-slate-700/50">
              <div className="text-4xl md:text-5xl font-black text-blue-400 mb-2">7+</div>
              <p className="text-lg text-slate-300">Years Experience</p>
            </div>

            <div className="bg-slate-900/60 backdrop-blur-sm p-6 rounded-xl border border-slate-700/50">
              <div className="text-4xl md:text-5xl font-black text-blue-400 mb-2">1000+</div>
              <p className="text-lg text-slate-300">Happy Clients</p>
            </div>

            <div className="bg-slate-900/60 backdrop-blur-sm p-6 rounded-xl border border-slate-700/50">
              <div className="text-4xl md:text-5xl font-black text-blue-400 mb-2">24/7</div>
              <p className="text-lg text-slate-300">Support</p>
            </div>
          </div>
        </div>
      </section>

      {/* Company Description Section */}
      <section className="py-20 px-5">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">About STPL</h2>
            <p className="text-xl opacity-80">Leading the Future of Telecommunications</p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src="/building-connections.webp"
                alt="STPL Office Building"
                className="rounded-2xl shadow-2xl w-full object-cover"
              />
            </div>

            <div className="space-y-6">
              <p className="text-xl font-medium text-blue-400">
                Sudhana Telecommunications Private Limited (STPL) is a premier provider of comprehensive telecommunications solutions, serving businesses across India.
              </p>

              <p className="text-lg leading-relaxed opacity-90">
                Founded with a vision to revolutionize the telecommunications industry, STPL has grown into a trusted partner for businesses seeking reliable, innovative, and secure communication solutions. Our state-of-the-art infrastructure and dedicated team of experts ensure that we deliver excellence in every project we undertake.
              </p>

              <div className="space-y-4 mt-8">
                <div className="flex items-center gap-3 text-lg">
                  <CheckCircle className="text-green-500 w-6 h-6 flex-shrink-0" />
                  <span>Industry-leading telecommunications solutions</span>
                </div>
                <div className="flex items-center gap-3 text-lg">
                  <CheckCircle className="text-green-500 w-6 h-6 flex-shrink-0" />
                  <span>24/7 technical support and maintenance</span>
                </div>
                <div className="flex items-center gap-3 text-lg">
                  <CheckCircle className="text-green-500 w-6 h-6 flex-shrink-0" />
                  <span>Nationwide network coverage</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview Section */}
      <section className="py-20 px-5 bg-slate-950/50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Core Services</h2>
            <p className="text-xl opacity-80">Comprehensive Solutions for Modern Business</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Network, title: "Network Solutions", desc: "Enterprise-grade networking infrastructure with high reliability" },
              { icon: Cloud, title: "Cloud Services", desc: "Scalable cloud solutions for growing businesses" },
              { icon: ShieldCheck, title: "Security Systems", desc: "Advanced security protocols and protection" },
              { icon: Phone, title: "VoIP Services", desc: "Modern voice communication solutions" },
            ].map((service, i) => (
              <div
                key={i}
                className="bg-slate-900/70 backdrop-blur-md p-8 rounded-2xl border border-slate-800 hover:border-blue-600/50 transition-all duration-300 shadow-lg hover:shadow-blue-900/20 text-center"
              >
                <service.icon className="w-12 h-12 text-blue-400 mx-auto mb-6" />
                <h3 className="text-xl font-bold mb-4">{service.title}</h3>
                <p className="text-slate-300">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision & Mission Section */}
      <section className="py-20 px-5">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Vision & Mission</h2>
            <p className="text-xl opacity-80">Building Tomorrow's Communication Infrastructure</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-slate-900/70 backdrop-blur-md p-8 rounded-2xl border border-slate-800 hover:border-blue-600/50 transition-all duration-300 shadow-lg hover:shadow-blue-900/20 text-center">
              <Eye className="w-12 h-12 text-blue-400 mx-auto mb-6" />
              <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
              <p className="text-slate-300">
                To be Hyderabad's leading telecommunications provider, setting industry standards in innovation, reliability, and customer service.
              </p>
            </div>

            <div className="bg-slate-900/70 backdrop-blur-md p-8 rounded-2xl border border-slate-800 hover:border-blue-600/50 transition-all duration-300 shadow-lg hover:shadow-blue-900/20 text-center">
              <Target className="w-12 h-12 text-blue-400 mx-auto mb-6" />
              <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
              <p className="text-slate-300">
                To deliver cutting-edge telecommunications solutions that empower businesses to thrive in the digital age.
              </p>
            </div>

            <div className="bg-slate-900/70 backdrop-blur-md p-8 rounded-2xl border border-slate-800 hover:border-blue-600/50 transition-all duration-300 shadow-lg hover:shadow-blue-900/20 text-center">
              <Handshake className="w-12 h-12 text-blue-400 mx-auto mb-6" />
              <h3 className="text-2xl font-bold mb-4">Our Values</h3>
              <ul className="text-left space-y-3 mt-4 text-slate-300">
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  Innovation Excellence
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  Customer Focus
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  Integrity & Trust
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  Quality Service
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Section */}
      <section className="py-20 px-5 bg-slate-950/50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Leadership</h2>
            <p className="text-xl opacity-80">The Visionaries Behind STPL</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Founder & CEO */}
            <div className="bg-slate-900/70 backdrop-blur-md p-8 rounded-2xl border border-slate-800 hover:border-blue-600/50 transition-all duration-300 shadow-lg hover:shadow-blue-900/20 text-center">
              <div className="w-48 h-48 mx-auto mb-6 rounded-full overflow-hidden border-4 border-blue-600/30">
                <img src="/avatar.jpg" alt="Founder & CEO" className="w-full h-full object-cover" />
              </div>
              <h3 className="text-2xl font-bold mb-2">Sudhanshu Vardhan</h3>
              <p className="text-blue-400 mb-4">Founder & CEO</p>
              <p className="text-slate-300 mb-6">
                With over 15 years of experience in telecommunications, leads STPL's strategic vision and growth initiatives.
              </p>
              <div className="flex flex-wrap gap-2 justify-center">
                <span className="px-3 py-1 bg-blue-900/40 rounded-full text-sm">Strategic Planning</span>
                <span className="px-3 py-1 bg-blue-900/40 rounded-full text-sm">Innovation</span>
                <span className="px-3 py-1 bg-blue-900/40 rounded-full text-sm">Leadership</span>
              </div>
            </div>

            {/* Co-Founder & CTO */}
            <div className="bg-slate-900/70 backdrop-blur-md p-8 rounded-2xl border border-slate-800 hover:border-blue-600/50 transition-all duration-300 shadow-lg hover:shadow-blue-900/20 text-center">
              <div className="w-48 h-48 mx-auto mb-6 rounded-full overflow-hidden border-4 border-blue-600/30">
                <img src="/avatar.jpg" alt="Co-Founder & CTO" className="w-full h-full object-cover" />
              </div>
              <h3 className="text-2xl font-bold mb-2">Raj Kumar</h3>
              <p className="text-blue-400 mb-4">Co-Founder & CTO</p>
              <p className="text-slate-300 mb-6">
                Technical visionary with expertise in network infrastructure and cloud solutions, driving STPL's technological advancement.
              </p>
              <div className="flex flex-wrap gap-2 justify-center">
                <span className="px-3 py-1 bg-blue-900/40 rounded-full text-sm">Network Architecture</span>
                <span className="px-3 py-1 bg-blue-900/40 rounded-full text-sm">Cloud Computing</span>
                <span className="px-3 py-1 bg-blue-900/40 rounded-full text-sm">Innovation</span>
              </div>
            </div>

            {/* Head of Business Development */}
            <div className="bg-slate-900/70 backdrop-blur-md p-8 rounded-2xl border border-slate-800 hover:border-blue-600/50 transition-all duration-300 shadow-lg hover:shadow-blue-900/20 text-center">
              <div className="w-48 h-48 mx-auto mb-6 rounded-full overflow-hidden border-4 border-blue-600/30">
                <img src="/avatar.jpg" alt="Head of Business Development" className="w-full h-full object-cover" />
              </div>
              <h3 className="text-2xl font-bold mb-2">Arun Patel</h3>
              <p className="text-blue-400 mb-4">Head of Business Development</p>
              <p className="text-slate-300 mb-6">
                Leads strategic partnerships and expansion initiatives across new markets and sectors.
              </p>
              <div className="flex flex-wrap gap-2 justify-center">
                <span className="px-3 py-1 bg-blue-900/40 rounded-full text-sm">Business Strategy</span>
                <span className="px-3 py-1 bg-blue-900/40 rounded-full text-sm">Market Analysis</span>
                <span className="px-3 py-1 bg-blue-900/40 rounded-full text-sm">Partnership Building</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default CompanyOverviewPage;
import React from "react";
import {
  Network,
  ShieldCheck,
  Cloud,
  Headset,
  Activity,
  Users,
  Wrench,
  Phone,
  Mail,
  Calendar,
} from "lucide-react";

const BusinessSupportPage = () => {
  return (
    <main className="min-h-screen bg-[#020617] text-white">
      {/* Business Support Hero Section */}
      <section
        className="relative py-32 px-5 text-center text-white overflow-hidden bg-cover bg-center"
        style={{
          backgroundImage: `url('/building-connections.webp')`,
        }}
      >
        <div className="relative z-10 max-w-[1000px] mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 tracking-wide">
            Enterprise Business Support
          </h1>

          <p className="text-xl md:text-2xl opacity-90 mb-10 max-w-3xl mx-auto">
            Comprehensive solutions for your telecommunications infrastructure
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#"
              className="inline-flex items-center justify-center rounded-full px-8 py-6 text-lg font-bold bg-[#004e92] hover:bg-[#003b70] text-white hover:scale-105 transition-all shadow-lg hover:shadow-xl"
            >
              Schedule Consultation
            </a>

            <a
              href="#solutions"
              className="inline-flex items-center justify-center rounded-full px-8 py-6 text-lg font-bold bg-transparent text-white border-white hover:bg-white hover:text-[#004e92] hover:scale-105 transition-all shadow-lg hover:shadow-xl"
            >
              Explore Solutions
            </a>
          </div>
        </div>
      </section>

      {/* Business Solutions */}
      <section className="py-20 px-5" id="solutions">
        <div className="max-w-[1200px] mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#004e92] mb-4">
              Enterprise Solutions
            </h2>
            <p className="text-lg opacity-80 max-w-2xl mx-auto">
              Tailored telecommunications solutions for your business needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Network,
                title: "Network Infrastructure",
                desc: "Enterprise-grade networking solutions with high availability and redundancy",
                features: [
                  "High-speed Fiber Connectivity",
                  "Network Architecture Design",
                  "24/7 Infrastructure Support",
                ],
              },
              {
                icon: ShieldCheck,
                title: "Security Services",
                desc: "Comprehensive security solutions for enterprise networks",
                features: [
                  "Advanced Firewall Protection",
                  "Threat Detection & Response",
                  "Compliance Management",
                ],
              },
              {
                icon: Cloud,
                title: "Cloud Integration",
                desc: "Seamless cloud connectivity and hybrid solutions",
                features: [
                  "Cloud Network Design",
                  "Hybrid Cloud Solutions",
                  "Cloud Security Services",
                ],
              },
            ].map((solution, index) => (
              <div
                key={index}
                className="bg-slate-900/70 backdrop-blur-md p-8 rounded-2xl border border-slate-800 hover:border-[#004e92]/50 transition-all duration-300 shadow-lg hover:shadow-blue-900/20"
              >
                <solution.icon className="w-12 h-12 text-[#004e92] mx-auto mb-6" />
                <h3 className="text-2xl font-bold mb-4 text-center">{solution.title}</h3>
                <p className="text-slate-300 mb-6 text-center leading-relaxed">
                  {solution.desc}
                </p>
                <ul className="space-y-3">
                  {solution.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm">
                      <span className="text-[#004e92] text-lg leading-none">•</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enterprise Support Services */}
      <section className="py-20 px-5">
        <div className="max-w-[1200px] mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#004e92] mb-4">
              Enterprise Support Services
            </h2>
            <p className="text-lg opacity-80 max-w-2xl mx-auto">
              Dedicated support for your business operations
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Headset,
                title: "24/7 Technical Support",
                desc: "Round-the-clock assistance from our expert engineering team",
              },
              {
                icon: Activity,
                title: "Performance Monitoring",
                desc: "Proactive monitoring and performance optimization",
              },
              {
                icon: Users,
                title: "Dedicated Account Team",
                desc: "Personalized support and account management",
              },
              {
                icon: Wrench,
                title: "Maintenance Services",
                desc: "Regular maintenance and system updates",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="text-center p-8 rounded-2xl bg-slate-900/70 backdrop-blur-md border border-slate-800 hover:border-[#004e92]/50 transition-all duration-300 shadow-lg hover:shadow-blue-900/20"
              >
                <item.icon className="w-12 h-12 text-[#004e92] mx-auto mb-6" />
                <h3 className="text-xl font-bold mb-4">{item.title}</h3>
                <p className="text-slate-300 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Level Agreements */}
      <section className="py-20 px-5 bg-slate-950/50">
        <div className="max-w-[1200px] mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#004e92] mb-4">
              Service Level Agreements
            </h2>
            <p className="text-lg opacity-80 max-w-2xl mx-auto">
              Our commitment to enterprise service excellence
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {[
              {
                title: "Response Time",
                value: "< 15 min",
                desc: "Critical issue response time",
              },
              {
                title: "Network Uptime",
                value: "99.99%",
                desc: "Guaranteed network availability",
              },
              {
                title: "Resolution Time",
                value: "4 hours",
                desc: "Average issue resolution time",
              },
            ].map((sla, index) => (
              <div
                key={index}
                className="p-8 bg-slate-900/70 backdrop-blur-md rounded-2xl border border-slate-800 hover:border-[#004e92]/50 transition-all duration-300 shadow-lg hover:shadow-blue-900/20"
              >
                <h3 className="text-xl font-bold mb-4">{sla.title}</h3>
                <div className="text-4xl md:text-5xl font-bold text-[#004e92] my-6">
                  {sla.value}
                </div>
                <p className="text-slate-300">{sla.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 px-5" id="consult">
        <div className="max-w-[1200px] mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#004e92] mb-4">
              Enterprise Support Contacts
            </h2>
            <p className="text-lg opacity-80 max-w-2xl mx-auto">
              Get in touch with our business support team
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-8 rounded-2xl bg-slate-900/70 backdrop-blur-md border border-slate-800 hover:border-[#004e92]/50 transition-all duration-300 shadow-lg hover:shadow-blue-900/20">
              <Phone className="w-10 h-10 text-[#004e92] mx-auto mb-6" />
              <h3 className="text-xl font-bold mb-6">Enterprise Support Line</h3>
              <div className="space-y-2">
                <p>
                  <a
                    href="tel:04045474747"
                    className="text-lg font-bold text-blue-400 hover:text-blue-300 transition-colors"
                  >
                    040-45474747
                  </a>
                </p>
                <p>
                  <a
                    href="tel:+917337369743"
                    className="text-lg font-bold text-blue-400 hover:text-blue-300 transition-colors"
                  >
                    +91 7337369743
                  </a>
                </p>
              </div>
            </div>

            <div className="text-center p-8 rounded-2xl bg-slate-900/70 backdrop-blur-md border border-slate-800 hover:border-[#004e92]/50 transition-all duration-300 shadow-lg hover:shadow-blue-900/20">
              <Mail className="w-10 h-10 text-[#004e92] mx-auto mb-6" />
              <h3 className="text-xl font-bold mb-6">Business Email</h3>
              <a
                href="mailto:enterprise@stpl.network"
                className="text-lg font-bold text-blue-400 hover:text-blue-300 transition-colors block mt-4"
              >
                enterprise@stpl.network
              </a>
            </div>

            <div className="text-center p-8 rounded-2xl bg-slate-900/70 backdrop-blur-md border border-slate-800 hover:border-[#004e92]/50 transition-all duration-300 shadow-lg hover:shadow-blue-900/20">
              <Calendar className="w-10 h-10 text-[#004e92] mx-auto mb-6" />
              <h3 className="text-xl font-bold mb-6">Schedule Meeting</h3>
              <a
                href="#consult"
                className="inline-block bg-[#004e92] hover:bg-[#003b70] text-white rounded-full px-8 py-3 font-bold mt-2 transition-colors"
              >
                Book Appointment
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default BusinessSupportPage;
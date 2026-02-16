import React from 'react';
import { motion } from 'framer-motion';
import { Building2, Wifi, ShieldCheck, Network, ArrowRight } from 'lucide-react';

const CaseStudiesPage = () => {
  const caseStudies = [
    {
      title: "RMZ My Home Skyview – Tower 10 & 20",
      client: "RMZ Group",
      industry: "IT / ITES – Large Campus",
      challenge:
        "Provide high-availability, dual-redundant internet connectivity across two towers (SEZ & Non-SEZ) with zero downtime during business hours while supporting 3000+ employees.",
      solution:
        "Deployed dual Internet Leased Lines with automatic failover + In-Building Solution (IBS) to ensure full coverage in high-density floors.",
      results: [
        "99.99% uptime achieved over 18 months",
        "Zero critical incidents during peak business hours",
        "Reduced complaint tickets by 85%",
        "Successful support for video conferencing and cloud workloads",
      ],
      icon: <Network className="h-10 w-10 text-blue-500" />,
      gradient: "from-blue-950 to-slate-950",
    },
    {
      title: "Salarpuria Sattva Knowledge City – Parcel 4",
      client: "Salarpuria Sattva",
      industry: "Commercial IT Park",
      challenge:
        "Poor indoor coverage and inconsistent speeds in lower and basement floors affecting multiple tenants.",
      solution:
        "Designed and implemented custom In-Building Solution (IBS) with distributed antenna system + Metro Ethernet backbone.",
      results: [
        "Improved signal strength by 4–5 bars across all floors",
        "Average speed increased from 8 Mbps to 220+ Mbps",
        "Tenant satisfaction score rose from 6.2 to 9.1",
        "No major escalations in 14 months",
      ],
      icon: <Building2 className="h-10 w-10 text-emerald-500" />,
      gradient: "from-emerald-950 to-slate-950",
    },
    {
      title: "Rajapushpa Summit & Paradigm",
      client: "Rajapushpa Realty",
      industry: "Premium IT / Corporate Towers",
      challenge:
        "Requirement for secure, high-speed, and scalable connectivity to support enterprise clients and upcoming data-intensive workloads.",
      solution:
        "End-to-end Internet Leased Line deployment with 1:1 bandwidth + 24×7 NOC monitoring + Managed Firewall & DDoS protection.",
      results: [
        "Delivered committed 1 Gbps symmetrical bandwidth",
        "Zero latency-sensitive application issues",
        "Successful migration of 12+ enterprise tenants without disruption",
        "Received appreciation letters from 4 major tenants",
      ],
      icon: <ShieldCheck className="h-10 w-10 text-purple-500" />,
      gradient: "from-purple-950 to-slate-950",
    },
    {
      title: "Aurobindo Orbit & Galaxy",
      client: "Aurobindo Realty",
      industry: "Mixed-use IT & Commercial",
      challenge:
        "Multiple tenants requiring different SLAs, bandwidth profiles, and voice + data + video services on a single infrastructure.",
      solution:
        "Multi-tenant GPON + Metro Ethernet architecture with QoS policies + SIP Trunking for unified communication.",
      results: [
        "Successfully onboarded 18 tenants on shared infrastructure",
        "Reduced CAPEX for building owner by ~42%",
        "Enabled triple-play services (data + voice + IPTV)",
        "Maintained 99.95% SLA compliance",
      ],
      icon: <Wifi className="h-10 w-10 text-amber-500" />,
      gradient: "from-amber-950 to-slate-950",
    },
  ];

  return (
    <div className="min-h-screen bg-[#020617] pt-20 pb-24">
      {/* Header */}
      <section className="px-6 py-16 md:py-24 text-center">
        <div className="mx-auto max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6">
              Real Results. Real Buildings.
            </h1>
            <p className="text-xl md:text-2xl text-slate-400 max-w-3xl mx-auto">
              Proven connectivity solutions powering Hyderabad's top IT parks and enterprise towers.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="px-6">
        <div className="mx-auto max-w-7xl space-y-16 md:space-y-24">
          {caseStudies.map((study, index) => (
            <motion.div
              key={study.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, delay: index * 0.1 }}
              className="group rounded-3xl overflow-hidden border border-slate-800 bg-slate-900/60 backdrop-blur-sm hover:border-slate-600 transition-all duration-300 hover:shadow-2xl hover:shadow-blue-950/30"
            >
              <div className={`p-8 md:p-12 lg:p-16 bg-gradient-to-br ${study.gradient}`}>
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-10">
                  {/* Left – Icon & Title */}
                  <div className="flex-1">
                    <div className="mb-6">{study.icon}</div>
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
                      {study.title}
                    </h2>
                    <div className="inline-flex items-center gap-3 text-lg text-slate-300">
                      <Building2 className="h-5 w-5" />
                      {study.client} • {study.industry}
                    </div>
                  </div>

                  {/* Right – Challenge & Solution */}
                  <div className="flex-1 space-y-8">
                    <div>
                      <div className="text-sm uppercase tracking-wider text-blue-400 font-semibold mb-2">
                        The Challenge
                      </div>
                      <p className="text-slate-300 leading-relaxed">{study.challenge}</p>
                    </div>

                    <div>
                      <div className="text-sm uppercase tracking-wider text-emerald-400 font-semibold mb-2">
                        Our Solution
                      </div>
                      <p className="text-slate-300 leading-relaxed">{study.solution}</p>
                    </div>
                  </div>
                </div>

                {/* Results */}
                <div className="mt-12 pt-10 border-t border-slate-700/70">
                  <div className="text-sm uppercase tracking-wider text-white/80 font-semibold mb-6">
                    Measurable Results
                  </div>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {study.results.map((result, i) => (
                      <div
                        key={i}
                        className="bg-slate-950/50 rounded-xl p-5 border border-slate-800 group-hover:border-slate-600 transition-colors"
                      >
                        <p className="text-slate-200 font-medium">{result}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Optional link / teaser */}
                <div className="mt-10 flex items-center gap-2 text-blue-400 font-medium group-hover:text-blue-300 transition-colors">
                  Read full success story <ArrowRight className="h-5 w-5" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="px-6 py-20 text-center">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Power Your Building?
          </h2>
          <p className="text-xl text-slate-400 mb-10">
            Let's build reliable, high-performance connectivity for your IT park or enterprise campus.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center gap-3 rounded-full bg-blue-600 px-10 py-5 text-lg font-bold text-white hover:bg-blue-500 transition-all"
          >
            Talk to Our Team <ArrowRight className="h-5 w-5" />
          </a>
        </div>
      </section>
    </div>
  );
};

export default CaseStudiesPage;
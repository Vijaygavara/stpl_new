// import React from "react";
import { motion } from "framer-motion";

import { Shield, Lock, Eye, Server, FileText, Scale, Clock, Mail, Phone, MapPin } from "lucide-react";

// Animation variants (consistent with your site)
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.2,
    },
  },
};

const cardHover = {
  rest: { y: 0, scale: 1 },
  hover: {
    y: -6,
    scale: 1.015,
    transition: { duration: 0.3, type: "spring", stiffness: 400 },
  },
};

const PrivacyPolicyPage = () => {
  return (
    <main className="min-h-screen bg-[#020617] text-white pt-20 pb-16">
      {/* ================= Hero Banner ================= */}
      <section className="relative py-24 md:py-32 px-5 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('https://imageio.forbes.com/specials-images/imageserve/63d22a0b8c85bfb9504c5504/0x0.jpg?format=jpg&crop=2667,1500,x333,y0,safe&height=900&width=1600&fit=bounds')",
            backgroundPosition: "center",
            backgroundSize: "cover",
            backgroundRepeat:"no-repeat",
            // filter: "brightness(0.5) contrast(1.2) grayscale(20%)",

          }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-black/85 via-black/75 to-[#020617]/95" />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
          >
            <div className="inline-flex items-center gap-4 mb-8">
              <Shield className="w-16 h-16 md:w-20 md:h-20 text-blue-500" />
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight">
                Privacy Policy
              </h1>
            </div>

            <p className="text-xl md:text-2xl text-blue-300 font-medium mb-6">
              Sudhana Telecommunications Pvt Ltd (STPL)
            </p>

            {/* <p className="text-lg text-slate-300 max-w-4xl mx-auto">
              Last Updated: February 12, 2026
            </p> */}
          </motion.div>
        </div>
      </section>

      {/* ================= Main Privacy Content ================= */}
      <section className="py-20 px-5">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="space-y-16"
          >
            {/* Introduction */}
            <motion.div variants={fadeInUp} className="prose prose-invert max-w-none text-lg leading-relaxed">
              <p>
                Sudhana Telecommunications Pvt Ltd (“STPL”, “we”, “us”, or “our”) is committed to protecting your privacy and ensuring the security of your personal data. This Privacy Policy explains how we collect, use, share, store, and protect your information when you visit our website, use our telecom/internet/cloud services, contact us, or interact with us in any way.
              </p>

              <p className="mt-6">
                By using our services or providing us with your information, you consent to the practices described in this policy. If you do not agree, please do not use our services or provide us with your data.
              </p>
            </motion.div>

            {/* Key Sections – Card Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {[
                {
                  icon: Eye,
                  title: "1. Information We Collect",
                  content: (
                    <ul className="list-disc pl-5 space-y-2 text-slate-300">
                      <li>Name, email address, phone number, postal address, company name</li>
                      <li>Billing and payment information (processed securely via third-party gateways)</li>
                      <li>Account login credentials and authentication data</li>
                      <li>Usage and technical data (IP address, device type, browser, pages visited, timestamps)</li>
                      <li>Network performance and service usage metrics</li>
                      <li>Communications data (support tickets, emails, call logs where applicable)</li>
                    </ul>
                  ),
                },
                {
                  icon: Lock,
                  title: "2. How We Use Your Information",
                  content: (
                    <ul className="list-disc pl-5 space-y-2 text-slate-300">
                      <li>To provide, activate, manage, and improve our connectivity and IT services</li>
                      <li>To process payments, generate invoices, and manage subscriptions</li>
                      <li>To communicate with you regarding support, billing, service updates, and promotions (with opt-out option)</li>
                      <li>To detect and prevent fraud, abuse, security incidents, or unauthorized access</li>
                      <li>To comply with legal obligations, respond to lawful requests, and protect our rights</li>
                      <li>For internal analytics, network planning, service optimization, and quality improvement</li>
                    </ul>
                  ),
                },
                {
                  icon: Server,
                  title: "3. Sharing & Disclosure of Data",
                  content: (
                    <>
                      <p className="text-slate-300">
                        We do not sell your personal information to third parties. We may share your data only in these limited cases:
                      </p>
                      <ul className="list-disc pl-5 space-y-2 text-slate-300 mt-4">
                        <li>With trusted service providers (payment processors, cloud infrastructure, support tools) under strict confidentiality agreements</li>
                        <li>When required by law, court order, regulatory authority, or government request</li>
                        <li>In connection with a merger, acquisition, or sale of assets (with notice where required by law)</li>
                        <li>With your explicit consent for specific purposes</li>
                      </ul>
                    </>
                  ),
                },
                {
                  icon: Clock,
                  title: "4. Data Retention Period",
                  content: (
                    <p className="text-slate-300">
                      We retain your personal data only for as long as necessary to fulfill the purposes outlined in this policy, comply with legal obligations, resolve disputes, and enforce agreements. After this period, data is securely deleted, destroyed, or anonymized.
                    </p>
                  ),
                },
                {
                  icon: Scale,
                  title: "5. Your Rights Under Indian Law",
                  content: (
                    <>
                      <p className="text-slate-300">
                        Under the Digital Personal Data Protection Act, 2023 (DPDP Act), you have the right to:
                      </p>
                      <ul className="list-disc pl-5 space-y-2 text-slate-300 mt-4">
                        <li>Access, correct, complete, or update your personal data</li>
                        <li>Withdraw consent where processing is based on consent</li>
                        <li>Object to or restrict processing of your data in certain cases</li>
                        <li>Nominate a data heir for your digital data</li>
                        <li>Grieve or complain to the Data Protection Board of India</li>
                      </ul>
                      <p className="text-slate-300 mt-4">
                        To exercise these rights, contact our Data Protection Officer at privacy@stpl.network.
                      </p>
                    </>
                  ),
                },
                {
                  icon: Shield,
                  title: "6. Data Security Measures",
                  content: (
                    <p className="text-slate-300">
                      We implement appropriate technical, organizational, and physical security measures — including encryption, access controls, firewalls, regular security audits, and incident response protocols — to protect your data from unauthorized access, loss, misuse, alteration, or disclosure.
                    </p>
                  ),
                },
              ].map((section, i) => (
                <motion.div
                  key={i}
                  variants={fadeInUp}
                  whileHover="hover"
                  initial="rest"
                  animate="rest"
                  variants={cardHover}
                  className="bg-slate-900/70 backdrop-blur-xl border border-slate-700/70 rounded-2xl p-6 md:p-8 shadow-lg hover:shadow-blue-900/30 transition-all duration-300"
                >
                  <section.icon className="w-10 h-10 text-blue-500 mb-4 mx-auto" />
                  <h3 className="text-xl font-bold mb-3 text-blue-300">{section.title}</h3>
                  {section.content}
                </motion.div>
              ))}
            </div>

            {/* Contact & Jurisdiction Footer */}
            <motion.div
              variants={fadeInUp}
              className="bg-slate-900/70 backdrop-blur-xl border border-slate-700/70 rounded-2xl p-8 md:p-10 text-center"
            >
              <h3 className="text-2xl md:text-3xl font-bold mb-6 text-blue-300">
                Questions, Concerns or Rights Requests?
              </h3>

              <p className="text-lg text-slate-300 mb-8">
                Contact our Data Protection Officer:
              </p>

              <div className="flex flex-wrap justify-center gap-8 md:gap-12 mb-8">
                <div className="flex items-center gap-3">
                  <Mail className="w-6 h-6 text-blue-400" />
                  <a href="mailto:privacy@stpl.network" className="hover:text-blue-300 transition-colors">
                    privacy@stpl.network
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-6 h-6 text-blue-400" />
                  <a href="tel:+917337369746" className="hover:text-blue-300 transition-colors">
                    +91-7337369746
                  </a>
                </div>
              </div>

              <p className="text-slate-400">
                All disputes are governed by the laws of India and subject to the exclusive jurisdiction of courts in Hyderabad, Telangana.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </main>
  );
};

export default PrivacyPolicyPage;
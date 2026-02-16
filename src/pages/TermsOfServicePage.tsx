import React from "react";
import { motion } from "framer-motion";
import {
  FileText,
  Scale,
  ShieldCheck,
  Clock,
  Lock,
  Users,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

// Animation variants (unchanged)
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

const TermsOfServicePage = () => {
  return (
    <main className="min-h-screen bg-[#020617] text-white pt-20 pb-16">
      {/* ================= Hero Banner ================= */}
      <section className="relative py-24 md:py-32 px-5 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('/building-connections.webp')",
          }}
        >
          <div className="absolute inset-0 bg-linear-to-br from-black/55 to-[#020617]/85" />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
          >
            <div className="inline-flex items-center gap-4 mb-8">
              <FileText className="w-16 h-16 md:w-20 md:h-20 text-blue-500" />
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight">
                Terms & Conditions
              </h1>
            </div>

            <p className="text-xl md:text-2xl text-blue-300 font-medium mb-6">
              Sudhana Telecommunications Pvt Ltd (STPL)
            </p>

            <p className="text-lg text-slate-300 max-w-4xl mx-auto">
              Effective Date: February 12, 2026
            </p>
          </motion.div>
        </div>
      </section>

      {/* ================= Main Terms Content ================= */}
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
            <motion.div variants={fadeInUp} className="text-center max-w-4xl mx-auto">
              <p className="text-lg md:text-xl text-slate-300 leading-relaxed mb-8">
                Please read these Terms & Conditions carefully before using Sudhana Telecommunications Pvt Ltd (STPL) services. 
                By continuing to use our services, you agree to be bound by the following terms.
              </p>
            </motion.div>

            {/* Terms Cards – using your exact content */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {[
                {
                  icon: ShieldCheck,
                  title: "Accurate Information",
                  content:
                    "Customers must provide accurate and up-to-date personal information. Providing false details may lead to service termination.",
                },
                {
                  icon: Clock,
                  title: "Service Availability & Modifications",
                  content:
                    "STPL reserves the right to modify, suspend, or terminate services without prior notice due to upgrades, maintenance, or legal obligations. Users must comply with applicable laws, and activities compromising network security are strictly prohibited.",
                },
                {
                  icon: Scale,
                  title: "Billing & Payments",
                  content:
                    "Billing terms are transparent. Late payments may lead to service suspension until settlement. STPL is not responsible for indirect damages, data loss, or downtime beyond our control.",
                },
                {
                  icon: Lock,
                  title: "Prohibited Activities",
                  content:
                    "Illegal usage, hacking, spamming, distribution of malware, copyright infringement, or any activity that violates Indian law is strictly prohibited.",
                },
                {
                  icon: FileText,
                  title: "Content & Compliance",
                  content:
                    "Content shared via STPL services must comply with laws and not violate copyright, intellectual property, or community standards.",
                },
                {
                  icon: Clock,
                  title: "Service Availability & Refunds",
                  content:
                    "Service availability may vary due to network conditions. Refunds or adjustments follow STPL policies. Prepaid users may be eligible for refunds on unused balances.",
                },
                {
                  icon: Users,
                  title: "Account Security & Data Usage",
                  content:
                    "Customers are responsible for safeguarding account credentials. STPL may collect usage data to enhance services, ensuring privacy under our Privacy Policy.",
                },
                {
                  icon: Scale,
                  title: "Governing Law & Jurisdiction",
                  content:
                    "Disputes are governed under Indian laws, with Hyderabad, Telangana as the venue for legal proceedings.",
                },
                {
                  icon: Clock,
                  title: "Changes to Terms",
                  content:
                    "STPL may periodically update these terms. Changes will be communicated via website or email. Continued use indicates acceptance.",
                },
                {
                  icon: ShieldCheck,
                  title: "Non-Compliance & Indemnity",
                  content:
                    "Non-compliance may result in suspension, termination, or legal action. Customers agree to indemnify STPL against claims or damages resulting from misuse of services.",
                },
                {
                  icon: FileText,
                  title: "Acceptance",
                  content:
                    "By continuing to use STPL services, customers acknowledge they have read, understood, and accepted these Terms & Conditions.",
                },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  variants={fadeInUp}
                  whileHover="hover"
                  initial="rest"
                  animate="rest"
                  variants={cardHover}
                  className="bg-slate-900/70 backdrop-blur-xl border border-slate-700/70 rounded-2xl p-6 md:p-8 shadow-lg hover:shadow-blue-900/30 transition-all duration-300"
                >
                  <item.icon className="w-10 h-10 text-blue-500 mb-4 mx-auto" />
                  <h3 className="text-xl font-bold mb-3 text-blue-300">{item.title}</h3>
                  <p className="text-slate-300 text-sm md:text-base leading-relaxed">
                    {item.content}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Key Highlights */}
            <motion.div
              variants={fadeInUp}
              className="bg-slate-900/70 backdrop-blur-xl border border-slate-700/70 rounded-2xl p-6 md:p-8"
            >
              <details className="group">
                <summary className="flex items-center justify-between cursor-pointer text-2xl font-bold text-blue-300">
                  <span>Key Highlights</span>
                  <span className="transition-transform group-open:rotate-180">▼</span>
                </summary>
                <div className="mt-6 space-y-4 text-slate-300">
                  <ul className="list-disc pl-6 space-y-3">
                    <li>Accurate personal information is mandatory.</li>
                    <li>Services may be modified or suspended.</li>
                    <li>Compliance with applicable laws is required.</li>
                    <li>Billing is transparent; late payments suspend service.</li>
                    <li>STPL may collect usage data to improve services.</li>
                    <li>Disputes fall under Hyderabad jurisdiction.</li>
                    <li>Continued use implies acceptance of updated terms.</li>
                  </ul>
                </div>
              </details>
            </motion.div>

            {/* Privacy Policy */}
            <motion.div variants={fadeInUp} className="bg-slate-900/70 backdrop-blur-xl border border-slate-700/70 rounded-2xl p-6 md:p-8">
              <h3 className="text-2xl font-bold mb-4 text-blue-300">🔒 Privacy Policy</h3>
              <p className="text-slate-300 mb-4">
                STPL values your privacy. We collect only necessary personal data to deliver services, improve network performance, and ensure security. Data is protected with encryption and never sold to third parties. Detailed policies are available in our Privacy Policy.
              </p>
              <a
                href="/privacy-policy"
                className="text-blue-400 hover:text-blue-300 transition-colors font-medium"
              >
                Read full Privacy Policy →
              </a>
            </motion.div>

            {/* Acceptable Use Policy */}
            <motion.div variants={fadeInUp} className="bg-slate-900/70 backdrop-blur-xl border border-slate-700/70 rounded-2xl p-6 md:p-8">
              <h3 className="text-2xl font-bold mb-4 text-blue-300">🌐 Acceptable Use Policy</h3>
              <ul className="text-slate-300 space-y-3 list-disc pl-6">
                <li>No spamming, phishing, or distribution of malware.</li>
                <li>No attempts to bypass, hack, or exploit network vulnerabilities.</li>
                <li>Content shared must respect community guidelines & local laws.</li>
                <li>Services must not be used for illegal or harmful activities.</li>
              </ul>
            </motion.div>

            {/* Billing & Payments */}
            <motion.div variants={fadeInUp} className="bg-slate-900/70 backdrop-blur-xl border border-slate-700/70 rounded-2xl p-6 md:p-8">
              <h3 className="text-2xl font-bold mb-4 text-blue-300">💳 Billing & Payments</h3>
              <p className="text-slate-300">
                Payments are due as per the billing cycle. Invoices will be sent electronically. Late or missed payments may result in service suspension. For prepaid services, refunds may be processed based on unused balance, subject to STPL’s refund policy.
              </p>
            </motion.div>

            {/* Legal & Jurisdiction */}
            <motion.div variants={fadeInUp} className="bg-slate-900/70 backdrop-blur-xl border border-slate-700/70 rounded-2xl p-6 md:p-8">
              <h3 className="text-2xl font-bold mb-4 text-blue-300">⚖ Legal & Jurisdiction</h3>
              <p className="text-slate-300">
                These Terms & Conditions are governed under the laws of India. Any disputes shall be handled under the jurisdiction of Hyderabad, Telangana. Customers agree to settle disputes amicably before escalating to legal forums.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ================= Contact Footer ================= */}
      <section className="py-20 px-5 bg-slate-950/50 border-t border-slate-800">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-8">📞 Contact Us</h2>

          <p className="text-lg text-slate-300 mb-8">
            If you have any questions about these Terms & Conditions, please contact us:
          </p>

          <div className="grid sm:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div>
              <Mail className="w-10 h-10 text-blue-500 mx-auto mb-4" />
              <p className="text-lg">
                <a href="mailto:support@stpl.network" className="hover:text-blue-400 transition-colors">
                  support@stpl.network
                </a>
              </p>
            </div>

            <div>
              <Phone className="w-10 h-10 text-blue-500 mx-auto mb-4" />
              <p className="text-lg">
                <a href="tel:+917337369746" className="hover:text-blue-400 transition-colors">
                  +91-7337369746
                </a>
              </p>
            </div>

            <div>
              <MapPin className="w-10 h-10 text-blue-500 mx-auto mb-4" />
              <p className="text-lg text-slate-300">
                Hyderabad, Telangana, India
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default TermsOfServicePage;
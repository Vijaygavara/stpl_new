import React, { useState, useEffect, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import {
  Zap, Server, ShieldCheck, PhoneCall, Network, Cloud,
  ArrowRight, ChevronDown, Check, TrendingUp, Lock, Cpu,
  BarChart3, Building2, Shield, Wifi, Database,
  Activity, AlertCircle, MonitorDot, Menu, X, ExternalLink,
  EthernetPort,
} from "lucide-react";

// ─── TYPES ────────────────────────────────────────────────────────────────────
interface NavItem { label: string; href: string }
interface Metric  { value: string; label: string; icon: React.ReactNode }

// ─── ANIMATION VARIANTS ───────────────────────────────────────────────────────
const fadeUp  = { hidden: { opacity: 0, y: 48 }, visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } } };
const stagger = { visible: { transition: { staggerChildren: 0.1, delayChildren: 0.15 } } };

// ─── REUSABLE ANIMATED SECTION ────────────────────────────────────────────────
const AnimSection = ({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      variants={{
        hidden: { opacity: 0, y: 40 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] } },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

// ─── SECTION LABEL ────────────────────────────────────────────────────────────
const SectionLabel = ({ number, text }: { number: string; text: string }) => (
  <div className="flex items-center gap-3 mb-6">
    <span className="font-mono text-xs font-bold tracking-[0.2em] text-[#00c8ff] bg-[#00c8ff]/10 border border-[#00c8ff]/30 px-3 py-1 rounded-full">
      {number}
    </span>
    <span className="text-xs font-semibold tracking-[0.25em] uppercase text-slate-400">{text}</span>
    <div className="flex-1 h-px bg-gradient-to-r from-[#00c8ff]/30 to-transparent" />
  </div>
);

// ─── DATA TABLE ───────────────────────────────────────────────────────────────
const DataTable = ({
  headers,
  rows,
  widths,
}: {
  headers: string[];
  rows: string[][];
  widths?: string[];
}) => (
  <div className="overflow-x-auto rounded-xl border border-white/10 shadow-xl">
    <table className="w-full text-sm">
      <thead>
        <tr className="bg-gradient-to-r from-[#0f2a4a] to-[#0a1628]">
          {headers.map((h, i) => (
            <th
              key={i}
              style={widths ? { width: widths[i] } : undefined}
              className="text-left px-5 py-4 text-[#00c8ff] font-semibold tracking-wide text-xs uppercase border-b border-white/10"
            >
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, ri) => (
          <tr key={ri} className={ri % 2 === 0 ? "bg-white/[0.02]" : "bg-white/[0.05]"}>
            {row.map((cell, ci) => (
              <td key={ci} className="px-5 py-3.5 text-slate-300 border-b border-white/5 align-top leading-relaxed">
                {cell}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

// ─── ARCHITECTURE DIAGRAM ─────────────────────────────────────────────────────
const ArchDiagram = ({ title, rows }: { title: string; rows: string[] }) => (
  <div className="rounded-2xl border border-[#00c8ff]/20 overflow-hidden shadow-2xl shadow-[#00c8ff]/5">
    <div className="bg-gradient-to-r from-[#0a1628] to-[#0f2a4a] px-5 py-3 border-b border-[#00c8ff]/20 flex items-center gap-3">
      <div className="flex gap-1.5">
        <div className="w-3 h-3 rounded-full bg-red-500/70" />
        <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
        <div className="w-3 h-3 rounded-full bg-green-500/70" />
      </div>
      <span className="font-mono text-xs text-slate-400 tracking-wider">{title}</span>
    </div>
    <div className="bg-[#050e1a] p-5 overflow-x-auto">
      <pre className="font-mono text-xs text-[#7eceff] leading-relaxed whitespace-pre select-all">
        {rows.join("\n")}
      </pre>
    </div>
  </div>
);

// ─── BULLET ───────────────────────────────────────────────────────────────────
const Bullet = ({ children }: { children: React.ReactNode }) => (
  <li className="flex items-start gap-3 text-slate-300 text-sm leading-relaxed">
    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#00c8ff] flex-shrink-0" />
    <span>{children}</span>
  </li>
);

// ─── METRIC CARD ─────────────────────────────────────────────────────────────
const MetricCard = ({ value, label, icon }: Metric) => (
  <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] p-6 group hover:border-[#00c8ff]/40 transition-all duration-300">
    <div className="absolute inset-0 bg-gradient-to-br from-[#00c8ff]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    <div className="relative">
      <div className="text-[#00c8ff] mb-3 opacity-80">{icon}</div>
      <div className="text-3xl font-bold text-white font-mono tracking-tight">{value}</div>
      <div className="text-xs text-slate-400 mt-1 font-medium tracking-wide">{label}</div>
    </div>
  </div>
);

// ─── INFO BOX ─────────────────────────────────────────────────────────────────
const InfoBox = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <div className="rounded-xl border-l-4 border-[#00c8ff] bg-[#00c8ff]/5 border border-[#00c8ff]/20 p-5">
    <p className="text-[#00c8ff] text-xs font-bold uppercase tracking-widest mb-2">{label}</p>
    <p className="text-slate-300 text-sm leading-relaxed">{children}</p>
  </div>
);

// ═══════════════════════════════════════════════════════════════════════════════
// MAIN COMPONENT
// ═══════════════════════════════════════════════════════════════════════════════
const OurServicesPage = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navItems: NavItem[] = [
    { label: "ILL",           href: "#ill" },
    { label: "IT Infrastructure", href: "#infra" },
    { label: "Security",      href: "#security" },
    { label: "VoIP / SIP",   href: "#voip" },
    { label: "Analytics",           href: "#Analytics" },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#040c18] text-white font-sans selection:bg-[#00c8ff]/30">

      {/* Noise texture */}
      <div
        className="fixed inset-0 opacity-[0.03] pointer-events-none z-0"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E\")",
        }}
      />

      {/* Ambient glows */}
      <div className="fixed top-0 left-1/4 w-[600px] h-[600px] rounded-full bg-[#00c8ff]/[0.04] blur-[120px] pointer-events-none" />
      <div className="fixed top-1/2 right-0 w-[400px] h-[400px] rounded-full bg-blue-600/[0.04] blur-[100px] pointer-events-none" />

      {/* ── NAV ── */}
      {/* <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "bg-[#040c18]/95 backdrop-blur-xl border-b border-white/5 shadow-xl" : ""
        }`}
      >
        <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#00c8ff] to-blue-600 flex items-center justify-center">
              <Network className="w-4 h-4 text-white" />
            </div>
            <div>
              <span className="font-bold text-white tracking-tight text-sm">STPL</span>
              <span className="text-[10px] text-slate-400 block -mt-0.5 tracking-widest uppercase">Sudhana Telecom</span>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="px-4 py-2 text-sm text-slate-400 hover:text-white hover:bg-white/5 rounded-lg transition-all duration-200 font-medium tracking-wide"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <a
              href="#contact"
              className="px-5 py-2 text-sm font-semibold text-[#00c8ff] border border-[#00c8ff]/40 rounded-full hover:bg-[#00c8ff]/10 transition-all duration-200"
            >
              Contact
            </a>
            <a
              href="#contact"
              className="px-5 py-2 text-sm font-semibold text-white bg-gradient-to-r from-[#00c8ff] to-blue-600 rounded-full hover:opacity-90 transition-all duration-200 shadow-lg shadow-[#00c8ff]/20"
            >
              Get Proposal
            </a>
          </div>

          <button
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="md:hidden p-2 rounded-lg hover:bg-white/5 text-slate-300"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </nav>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="md:hidden bg-[#040c18]/98 backdrop-blur-xl border-t border-white/5 px-6 py-4 space-y-1"
            >
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-4 py-3 text-sm text-slate-300 hover:text-white hover:bg-white/5 rounded-lg transition-all"
                >
                  {item.label}
                </a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </header> */}
    
      {/* ── HERO ── */}
      <section
        id="hero"
        className="relative min-h-screen flex items-center pt-20 pb-16 px-6 overflow-hidden"
      >
        {/* Grid bg */}
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "url('https://c4.wallpaperflare.com/wallpaper/737/93/233/technology-computer-hi-tech-wallpaper-preview.jpg')",
            backgroundRepeat: "no-repeat",
            backgroundSize: "cover",
            backgroundPosition: "center"
          }}
        />

        {/* Animated rings */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
          {[400, 600, 800, 1000].map((size, i) => (
            <motion.div
              key={size}
              className="absolute rounded-full border border-[#00c8ff]/10"
              style={{ width: size, height: size, top: -size / 2, left: -size / 2 }}
              animate={{ rotate: i % 2 === 0 ? 360 : -360 }}
              transition={{ duration: 60 + i * 20, repeat: Infinity, ease: "linear" }}
            />
          ))}
        </div>

        <div className="relative z-10 max-w-7xl mx-auto w-full">
          <motion.div initial="hidden" animate="visible" variants={stagger} className="max-w-4xl">
            <motion.div
              variants={fadeUp}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#00c8ff]/30 bg-[#00c8ff]/5 text-[#00c8ff] text-xs font-semibold tracking-widest uppercase mb-8"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#00c8ff] animate-pulse" />
              Better For Future Connectivity
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight leading-[0.9] mb-6"
            >
              <span className="text-white">Empowering</span>
              <br />
              <span className="bg-gradient-to-r from-[#00c8ff] via-blue-400 to-violet-400 bg-clip-text text-transparent">
                Enterprise
              </span>
              <br />
              <span className="text-white">Connectivity</span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="text-lg md:text-xl text-slate-400 max-w-2xl leading-relaxed mb-10"
            >
              Sudhana Telecommunications (STPL) delivers carrier-neutral, mission-critical internet,
              infrastructure, security, and unified communications — built for 99.9% uptime and zero compromise.
            </motion.p>

            <motion.div variants={fadeUp} className="flex flex-wrap gap-4">
              <a
                href="#ill"
                className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[#00c8ff] to-blue-600 text-white font-bold rounded-full hover:opacity-90 active:scale-95 transition-all shadow-2xl shadow-[#00c8ff]/25"
              >
                Explore Solutions <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#Analytics"
                className="inline-flex items-center gap-2 px-8 py-4 border border-white/20 text-white font-semibold rounded-full hover:bg-white/5 transition-all"
              >
                View Analytics <BarChart3 className="w-4 h-4" />
              </a>
            </motion.div>
          </motion.div>

          {/* Hero metrics */}
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4"
          >
            {(
              [
                { value: "99.9%",  label: "SLA Uptime",          icon: <Activity className="w-5 h-5" /> },
                { value: "24/7",   label: "NOC Monitoring",       icon: <MonitorDot className="w-5 h-5" /> },
                { value: "4,117+", label: "Enterprise Clients",   icon: <Building2 className="w-5 h-5" /> },
                { value: "<1%",    label: "Escalation Rate",      icon: <TrendingUp className="w-5 h-5" /> },
              ] as Metric[]
            ).map((m) => (
              <MetricCard key={m.label} {...m} />
            ))}
          </motion.div>
        </div>

        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ChevronDown className="w-6 h-6 text-slate-600" />
        </motion.div>
      </section>

      {/* ── EXECUTIVE SUMMARY ── */}
      <section className="py-28 px-6">
        <div className="max-w-7xl mx-auto">
          <AnimSection>
            <SectionLabel number="-" text="Executive Summary" />
            <h2 className="text-4xl md:text-5xl font-black text-white mb-6 tracking-tight">
              A Single Partner.<br />
              <span className="text-[#00c8ff]">Complete Infrastructure.</span>
            </h2>
          </AnimSection>

          <div className="grid lg:grid-cols-2 gap-12 mt-10">
            <AnimSection delay={0.1}>
              <p className="text-slate-400 leading-relaxed text-base mb-6">
                STPL is a carrier-neutral telecommunications provider embedded within India's leading IT parks
                and business districts. This proposal presents four core pillars of enterprise digital
                infrastructure — each designed to eliminate downtime, reduce costs, and accelerate
                organizational performance.
              </p>
              <p className="text-slate-400 leading-relaxed text-base mb-8">
                With strategic infrastructure partnerships at RMZ, Auro Realty, Rajapushpa, DSL, Purvanakara,
                and Gowra, STPL delivers direct, low-latency last-mile connectivity while continuously
                selecting the best-performing backbone per location.
              </p>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { icon: <Zap className="w-4 h-4" />,        text: "Internet Leased Lines" },
                  { icon: <Server className="w-4 h-4" />,      text: "IT Infrastructure" },
                  { icon: <ShieldCheck className="w-4 h-4" />, text: "Network Security" },
                  { icon: <PhoneCall className="w-4 h-4" />,   text: "SIP / VoIP Comms" },
                ].map((item) => (
                  <div
                    key={item.text}
                    className="flex items-center gap-3 p-4 rounded-xl bg-white/[0.03] border border-white/10 hover:border-[#00c8ff]/30 transition-colors"
                  >
                    <span className="text-[#00c8ff]">{item.icon}</span>
                    <span className="text-sm font-medium text-slate-300">{item.text}</span>
                  </div>
                ))}
              </div>
            </AnimSection>

            <AnimSection delay={0.2}>
              <div className="rounded-2xl bg-gradient-to-br from-[#0a1628] to-[#050e1a] border border-white/10 p-8 space-y-5">
                <h3 className="text-sm font-bold text-[#00c8ff] tracking-widest uppercase">Key Differentiators</h3>
                {[
                  { title: "Carrier-Neutral Redundancy", desc: "Selects best backbone per site — no vendor lock-in, maximum reliability" },
                  { title: "Embedded IT Park Presence",  desc: "Direct last-mile at RMZ, Auro Realty, Rajapushpa, DSL, Purvanakara, Gowra" },
                  { title: "24/7 Multi-Layer NOC",       desc: "Zabbix, SolarWinds, Uptime Kuma, ntfy — proactive resolution before impact" },
                  { title: "Digitally Powered by Zoho",  desc: "Complete CRM + support visibility for every interaction and ticket lifecycle" },
                  { title: "Global Partner Ecosystem",   desc: "Cisco, Juniper, Fortinet, HPE, Dell for best-in-class enterprise hardware" },
                ].map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="mt-1 w-5 h-5 rounded-full bg-[#00c8ff]/20 border border-[#00c8ff]/40 flex items-center justify-center flex-shrink-0">
                      <Check className="w-3 h-3 text-[#00c8ff]" />
                    </div>
                    <div>
                      <p className="text-white text-sm font-semibold">{item.title}</p>
                      <p className="text-slate-500 text-xs mt-0.5 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </AnimSection>
          </div>
        </div>
      </section>

      {/* ── INTERNET LEASED LINES ── */}
      <section id="ill" className="py-28 px-6 bg-gradient-to-b from-transparent via-[#00c8ff]/[0.02] to-transparent">
        <div className="max-w-7xl mx-auto">
          <AnimSection>
            <SectionLabel number="-" text="Internet Leased Lines (ILL)"/>
            <h2 className="text-4xl md:text-5xl font-black text-white mb-4 tracking-tight">
              Dedicated Leased Lines.<br />
              <span className="text-[#00c8ff]">Uncompromised.</span>
            </h2>
            <p className="text-slate-400 max-w-2xl text-base leading-relaxed mb-12">
              Unlike shared broadband, STPL's ILL provides guaranteed, uncontended bandwidth over private
              fiber — with fixed public IPs, 99.9%+ SLA uptime, and priority 24/7 support.
            </p>
          </AnimSection>

          <AnimSection delay={0.15}>
            <h3 className="text-lg font-bold text-white mb-4">ILL vs. Standard Broadband</h3>
            <DataTable
              headers={["Parameter", "ILL (STPL)", "Standard Broadband"]}
              rows={[
                ["Bandwidth",        "Dedicated & Guaranteed",             "Shared & Variable"],
                ["ILL",         "99% ILL (Up = Down)",         "ILL (Download-biased)"],
                ["Uptime SLA",       "99.9%+ with financial penalties",    "Best-effort, no SLA"],
                ["Latency",          "Low & Consistent (<10ms)",           "Variable & Unpredictable"],
                ["IP Addresses",     "Static Fixed Public IPs included",   "Dynamic shared IP"],
                ["Contention Ratio", "1:1 (fully uncontended)",            "Typically 1:20 to 1:50"],
                ["Support",          "Priority 24/7 NOC + Dedicated Eng.", "Standard helpdesk only"],
              ]}
              widths={["28%", "36%", "36%"]}
            />
          </AnimSection>

          {/* <AnimSection delay={0.2} className="mt-10">
            <ArchDiagram
              title="ILL Connectivity Architecture — Client to Internet Backbone"
              rows={[
                "  [ CLIENT PREMISES ]                                      [ INTERNET BACKBONE ]",
                "  +---------------------------+   Dedicated Fiber    +-------------------------------+",
                "  |  Corporate LAN / Router   |══════════════════════| STPL PoP (Point of Presence)  |",
                "  |  (Fixed Static IP Block)  |  Symmetric Bandwidth |  (Multi-Carrier Redundant)    |",
                "  +---------------------------+  SLA 99.9% | Low RTT +-------------------------------+",
                "                                                               |",
                "                              +────────────────────────────────┴────────────────────+",
                "                              |        Global Internet Backbone (Tier-1 ISPs)        |",
                "                              +────────────────────────────────────────────────────+",
                "",
                "  Upload Speed = Download Speed | No Contention | Static Public IPs | 24/7 NOC",
              ]}
            />
          </AnimSection> */}

          <div className="grid md:grid-cols-2 gap-8 mt-10">
            <AnimSection delay={0.1}>
              <h3 className="text-lg font-bold text-white mb-4">SLA Commitments</h3>
              <ul className="space-y-3">
                {[
                  "99.9% Uptime Guarantee — less than 8.76 hours downtime per year",
                  "MTTR < 4 hours for critical fault resolution",
                  "Proactive monitoring via Zabbix and SolarWinds with real-time alerting",
                  "Automatic SMS, email, and push (ntfy) alerts for rapid issue response",
                  "Dedicated Account Manager as single escalation point of contact",
                ].map((b, i) => <Bullet key={i}>{b}</Bullet>)}
              </ul>
            </AnimSection>
            <AnimSection delay={0.2}>
              <h3 className="text-lg font-bold text-white mb-4">Business Use Cases</h3>
              <ul className="space-y-3">
                {[
                  "Cloud & SaaS — AWS, Azure, M365, Salesforce with consistent low latency",
                  "VoIP & Unified Comms — QoS-enabled voice traffic for crystal-clear calls",
                  "ERP Systems — real-time SAP, Oracle, Tally transactional performance",
                  "Data Center Interconnect — high-throughput branch-to-DC links",
                  "Financial APIs & PCI-DSS — secure, dedicated connectivity for banking",
                ].map((b, i) => <Bullet key={i}>{b}</Bullet>)}
              </ul>
            </AnimSection>
          </div>
        </div>
      </section>

      {/* ── IT INFRASTRUCTURE ── */}
      <section id="infra" className="py-28 px-6">
        <div className="max-w-7xl mx-auto">
          <AnimSection>
            <SectionLabel number="-" text="IT Infrastructure Architecture" />
            <h2 className="text-4xl md:text-5xl font-black text-white mb-4 tracking-tight">
              Built to Scale.<br />
              <span className="text-[#00c8ff]">Designed to Last.</span>
            </h2>
            <p className="text-slate-400 max-w-2xl text-base leading-relaxed mb-12">
              STPL delivers a complete IT infrastructure ecosystem — from end-user devices and structured
              cabling through server virtualization, cloud integration, and enterprise networking.
            </p>
          </AnimSection>

          {/* <AnimSection delay={0.15}>
            <ArchDiagram
              title="IT Infrastructure — 5-Layer Topology Architecture"
              rows={[
                "  +─────────────────────────────────────────────────────────────────────+",
                "  |         LAYER 5: END-USER DEVICES (Desktops · Laptops · Mobile)     |",
                "  +─────────────────────────────────────────────────────────────────────+",
                "                            |  802.1X Auth / VLAN Assignment",
                "  +─────────────────────────v───────────────────────────────────────────+",
                "  |   LAYER 4: NETWORK LAYER (Core Switches · Distribution · Access)    |",
                "  |           NGFW | IDS/IPS | VPN | VLAN Segmentation | SD-WAN         |",
                "  +─────────────────────────v───────────────────────────────────────────+",
                "                            |  iSCSI / Fibre Channel / 10GbE",
                "  +─────────────────────────v───────────────────────────────────────────+",
                "  |     LAYER 3: SERVER & STORAGE (Physical / Virtualized / SAN)        |",
                "  |           VMware vSphere / Hyper-V | All-Flash NVMe | Backup & DR   |",
                "  +─────────────────────────v───────────────────────────────────────────+",
                "                            |  SD-WAN / MPLS / Direct Connect",
                "  +─────────────────────────v───────────────────────────────────────────+",
                "  |    LAYER 2: CLOUD & HYBRID INTEGRATION (AWS · Azure · GCP)          |",
                "  +─────────────────────────v───────────────────────────────────────────+",
                "                            |  ILL / WAN Backbone",
                "  +─────────────────────────v───────────────────────────────────────────+",
                "  |          LAYER 1: ILL / WAN CONNECTIVITY — STPL CORE               |",
                "  +─────────────────────────────────────────────────────────────────────+",
              ]}
            />
          </AnimSection> */}

          <div className="grid md:grid-cols-2 gap-6 mt-10">
            {[
              {
                icon: <MonitorDot className="w-6 h-6" />,
                title: "24/7/365 NOC Monitoring",
                items: [
                  "Monitor the Network: Zabbix,Uptime Kuma for real-time device and link health",
                  "Alerting: ntfy for instant SMS, email, and push notifications on critical events",
                  "Automated Ticketing: Zoho Desk integration for seamless incident management and escalation",
                  "Performance Analytics: Proactive capacity planning and trend analysis to prevent bottlenecks",
                ],
              },
              {
                icon: < Building2 className="w-6 h-6" />,
                title: "IT Infrastructure",
                items: [
                  "building out a complete IT infrastructure ecosystem.",
                  "from Networking devices and structured cabling through Mux integration, and enterprise networking",
                  "infrastructure - cabling, structured cabling, fiber to every endpoint",
                  "In builidng solution-to  care entire building and IT infrastructure",
                ],
              },
              {
                icon: <EthernetPort className="w-6 h-6" />,
                title: "Network Infrastructure",
                items: [
                  "Core/distribution/access switching ",
                  "Wi-Fi 6 / Wi-FVLAN across all floors — dead zone elimination",
                  "IBS structured cabling: fiber and copper to every endpoint",
                  "SD-WAN intelligent traffic routing for branch connectivity",
                ],
              },
              {
                icon: <Cloud className="w-6 h-6" />,
                title: "Managed Network Services",
                items: [
                  "To provide end to end support for the entire IT infrastructure ecosystem.",
                  "enable the customer to focus on their core business while we take care of the IT infrastructure.",
                  "our support team is available 24/7 to provide assistance and resolve any issues that may arise.",
                  "24/7 availability for all network services and support.",
                ],
              },
            ].map((card, i) => (
              <AnimSection key={i} delay={0.1 * i}>
                <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-7 h-full hover:border-[#00c8ff]/30 transition-colors">
                  <div className="flex items-center gap-3 mb-5">
                    <div className="p-2.5 rounded-xl bg-[#00c8ff]/10 text-[#00c8ff]">{card.icon}</div>
                    <h3 className="text-white font-bold text-base">{card.title}</h3>
                  </div>
                  <ul className="space-y-2.5">
                    {card.items.map((b, j) => <Bullet key={j}>{b}</Bullet>)}
                  </ul>
                </div>
              </AnimSection>
            ))}
          </div>

          <AnimSection delay={0.2} className="mt-10">
            <h3 className="text-lg font-bold text-white mb-5">Managed Network Services</h3>
            <DataTable
              headers={["Service Component", "Description"]}
              rows={[
                ["24/7 NOC Monitoring",       "Real-time tracking via Zabbix, SolarWinds, Uptime Kuma across all devices"],
                ["Proactive Alert System",    "Instant SMS, email, and push alerts via ntfy for sub-minute response times"],
                ["Configuration Management", "Version-controlled device configs with automated rollback capability"],
                ["Capacity Planning",         "Bandwidth utilization trending and growth forecasting reports"],
                ["Incident Management",       "ITIL-aligned ticketing via Zoho Desk with full audit trail and SLA tracking"],
                ["Change Management",         "Scheduled maintenance windows with zero-downtime change procedures"],
              ]}
            />
          </AnimSection>
        </div>
      </section>

      {/* ── RACK-BASED NETWORK SECURITY ── */}
      <section id="security" className="py-28 px-6 bg-gradient-to-b from-transparent via-blue-950/10 to-transparent">
        <div className="max-w-7xl mx-auto">
          <AnimSection>
            <SectionLabel number="-" text="Network Security" />
            <h2 className="text-4xl md:text-5xl font-black text-white mb-4 tracking-tight">
              Defense in Depth.<br />
              <span className="text-[#00c8ff]">Layer by Layer.</span>
            </h2>
            <p className="text-slate-400 max-w-2xl text-base leading-relaxed mb-12">
              Enterprise-grade security deployed in secure rack environments — next-gen firewalls, intrusion
              prevention, VLAN segmentation, encrypted VPN, and real-time compliance monitoring.
            </p>
          </AnimSection>

          {/* <AnimSection delay={0.15}>
            <ArchDiagram
              title="Rack Security Stack — Defense-in-Depth Architecture"
              rows={[
                "  +────────────────────────────────────────────────────────────────────────+",
                "  |                   [ INTERNET / ILL UPLINK ]                           |",
                "  +──────────────────────────────┬─────────────────────────────────────────+",
                "                                 |",
                "  +──────────────────────────────v─────────────────────────────────────────+",
                "  |  [RU 1-2]  Next-Generation Firewall (NGFW)                            |",
                "  |   Palo Alto / Fortinet / Cisco FTD  |  Deep Packet Inspection (L7)    |",
                "  |   SSL/TLS Decrypt | App-ID | URL Filter | Geo-IP | Threat Intelligence |",
                "  +──────────────────────────────┬─────────────────────────────────────────+",
                "                                 |",
                "  +──────────────────────────────v─────────────────────────────────────────+",
                "  |  [RU 3-4]  IDS / IPS (Intrusion Detection & Prevention)               |",
                "  |   Signature + Anomaly-Based Detection | Inline Prevention Mode         |",
                "  +──────────────────────────────┬─────────────────────────────────────────+",
                "                                 |",
                "  +──────────────────────────────v─────────────────────────────────────────+",
                "  |  [RU 5]    VPN Concentrator + Session Border Controller (SBC)          |",
                "  |   IPSec / SSL VPN | MFA-Enforced Access | ZTNA | SIP Border Control    |",
                "  +──────────────────────────────┬─────────────────────────────────────────+",
                "                                 |",
                "  +──────────────────────────────v─────────────────────────────────────────+",
                "  |  [RU 6-7]  Core Switch + VLAN Segmentation                            |",
                "  |   802.1Q VLANs | ACLs | 802.1X Port Auth | Micro-Segmentation         |",
                "  +──────────────────────────────┬─────────────────────────────────────────+",
                "                                 |",
                "  +──────────────────────────────v─────────────────────────────────────────+",
                "  |  [RU 8]    SIEM + Compliance Logging + NOC Dashboard                  |",
                "  |   Zabbix | SolarWinds | ELK Stack | Audit Logs | Zoho Desk            |",
                "  +────────────────────────────────────────────────────────────────────────+",
              ]}
            />
          </AnimSection> */}

          {/* <AnimSection delay={0.2} className="mt-10">
            <h3 className="text-lg font-bold text-white mb-5">VLAN Segmentation Policy</h3>
            <DataTable
              headers={["VLAN Segment", "Assigned Systems", "Security Policy"]}
              rows={[
                ["VLAN 10 — Management",   "Firewalls, Switches, Servers",  "Restricted: Admin access only"],
                ["VLAN 20 — Corporate",    "Employee Workstations, ERP",    "Monitored & filtered traffic"],
                ["VLAN 30 — VoIP / SIP",  "IP Phones, SIP Gateways",       "QoS priority, fully isolated"],
                ["VLAN 40 — Guest / DMZ",  "Guest Wi-Fi, Visitor Devices",  "Internet-only, hard isolated"],
                ["VLAN 50 — Surveillance", "IP Cameras, Access Control",    "Restricted inbound only"],
                ["VLAN 60 — Server Farm",  "Application & Database Servers","Zero-trust micro-segmented"],
              ]}
              widths={["22%", "38%", "40%"]}
            />
          </AnimSection> */}

          <div className="grid md:grid-cols-2 gap-6 mt-10">
            {[
              {
                icon: <Shield className="w-5 h-5" />,
                title: "Next-Gen Firewall (NGFW)",
                items: [
                  "Application identification across 4,000+ apps (port-independent)",
                  "SSL/TLS traffic decryption and deep inspection",
                  "Geo-IP filtering blocking high-risk geographic regions",
                  "Active-passive HA pair with sub-second failover switchover",
                ],
              },
              {
                icon: <AlertCircle className="w-5 h-5" />,
                title: "IDS / IPS",
                items: [
                  "Signature-based detection against known CVEs and malware",
                  "Anomaly detection using behavioral baselines in real time",
                  "Inline prevention mode — auto-block confirmed threats instantly",
                  "Daily signature updates from global threat intelligence feeds",
                ],
              },
              {
                icon: <Lock className="w-5 h-5" />,
                title: "VPN & Remote Access",
                items: [
                  "IPSec site-to-site tunnels connecting branches and cloud",
                  "SSL/TLS remote access VPN for any device, any location",
                  "Mandatory MFA (2FA) for all VPN and admin sessions",
                  "Zero-Trust Network Access (ZTNA) — never-trust, always-verify",
                ],
              },
              {
                icon: <Activity className="w-5 h-5" />,
                title: "Monitoring & Compliance",
                items: [
                  "Zabbix — infrastructure metrics, thresholds, and alerting",
                  "SolarWinds — network performance and topology mapping",
                  "ELK Stack SIEM — log aggregation, threat correlation, forensics",
                  "Zoho Desk — SLA-tracked tickets with full compliance audit trail",
                ],
              },
            ].map((card, i) => (
              <AnimSection key={i} delay={0.1 * i}>
                <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-7 hover:border-[#00c8ff]/30 transition-colors">
                  <div className="flex items-center gap-3 mb-5">
                    <div className="p-2.5 rounded-xl bg-[#00c8ff]/10 text-[#00c8ff]">{card.icon}</div>
                    <h3 className="text-white font-bold text-base">{card.title}</h3>
                  </div>
                  <ul className="space-y-2.5">
                    {card.items.map((b, j) => <Bullet key={j}>{b}</Bullet>)}
                  </ul>
                </div>
              </AnimSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── SIP / VoIP ── */}
      <section id="voip" className="py-28 px-6">
        <div className="max-w-7xl mx-auto">
          <AnimSection>
            <SectionLabel number="-" text="SIP / VoIP Communication Architecture" />
            <h2 className="text-4xl md:text-5xl font-black text-white mb-4 tracking-tight">
              Modern Voice.<br />
              <span className="text-[#00c8ff]">Enterprise Grade.</span>
            </h2>
            <p className="text-slate-400 max-w-2xl text-base leading-relaxed mb-12">
              STPL's SIP Trunking replaces costly PSTN circuits with carrier-grade IP voice — delivered over
              your dedicated ILL for guaranteed quality, with HD audio, call recording, and CRM integration.
            </p>
          </AnimSection>

          {/* <AnimSection delay={0.15}>
            <ArchDiagram
              title="SIP / VoIP — End-to-End Call Flow Architecture"
              rows={[
                "  +─────────────────+   SIP REGISTER / INVITE   +──────────────────────────+",
                "  |  IP Phone / SIP  | ────────────────────────> |  IP PBX (On-Prem/Cloud)  |",
                "  |  Softphone / UCM |                           |  Asterisk / 3CX / CUCM   |",
                "  +─────────────────+                           +────────────┬─────────────+",
                "                                                             |  SIP Trunk",
                "                                          +──────────────────v─────────────+",
                "                                          |   STPL SBC (Session Border     |",
                "                                          |   Controller) — Topology Hide  |",
                "                                          |   SPIT Protection | Transcoding |",
                "                                          +──────────────────┬─────────────+",
                "                                                             |  ILL / Dedicated",
                "                                          +──────────────────v─────────────+",
                "                                          |    STPL SIP Trunk Core          |",
                "                                          |  Carrier-Grade Media Gateway    |",
                "                                          +──────────────────┬─────────────+",
                "                                                             |",
                "                              +──────────────────────────────v─────────────+",
                "                              |   PSTN / Other VoIP Carrier / ITSP          |",
                "                              |   Domestic | ISD | Toll-Free Numbers        |",
                "                              +────────────────────────────────────────────+",
                "",
                "  MEDIA: RTP/SRTP (AES-256) | SIGNALING: SIP over TLS 1.3 | QoS: DSCP EF",
              ]}
            />
          </AnimSection> */}

          <div className="grid md:grid-cols-2 gap-8 mt-10">
            <AnimSection delay={0.1}>
              <h3 className="text-lg font-bold text-white mb-5">IP PBX Feature Matrix</h3>
              <DataTable
                headers={["Feature", "Specification"]}
                rows={[
                  ["Platform Support",     "Asterisk, FreePBX, 3CX, Cisco CUCM, Avaya"],
                  ["Auto-Attendant (IVR)", "Multi-level with schedule-based routing"],
                  ["Call Queuing",         "ACD with agent skill-based routing"],
                  ["Call Recording",       "100% encrypted cloud recording + compliance tags"],
                  ["Voicemail to Email",   "Auto MP3 transcription delivered to inbox"],
                  ["CRM Integration",      "Zoho, Salesforce, HubSpot screen-pop + logging"],
                  ["Mobile Extension",     "iOS/AndAnalyticsd softphone applications"],
                ]}
              />
            </AnimSection>

            {/* <AnimSection delay={0.15}>
              <h3 className="text-lg font-bold text-white mb-5">Codec Bandwidth Requirements</h3>
              <DataTable
                headers={["Codec", "Bandwidth/Call", "Quality"]}
                rows={[
                  ["G.711 (PCM)",    "~87 Kbps",    "HD — Best Quality"],
                  ["G.729",          "~26 Kbps",    "Standard — Most Efficient"],
                  ["G.722 Wideband", "~87 Kbps",    "HD Wideband — Recommended"],
                  ["Opus (WebRTC)",  "~32–64 Kbps", "Adaptive — Best for Web"],
                ]}
              />
              <div className="mt-4">
                <InfoBox label="Bandwidth Formula">
                  Required BW = Concurrent Calls × Codec BW × 1.2 (overhead). Example: 50 concurrent G.711
                  calls = 50 × 87 Kbps × 1.2 ={" "}
                  <strong className="text-white">5.22 Mbps</strong> dedicated VoIP bandwidth.
                </InfoBox>
              </div>
            </AnimSection> */}
          </div>

          {/* <AnimSection delay={0.2} className="mt-10">
            <h3 className="text-lg font-bold text-white mb-5">VoIP Security Measures</h3>
            <div className="grid md:grid-cols-3 gap-4">
              {[
                {
                  title: "Session Border Controller (SBC)",
                  items: [
                    "SPIT robocall prevention and SIP flood blocking",
                    "SIP registration rate limiting vs. brute-force",
                    "Topology hiding — mask internal PBX from external networks",
                    "Codec transcoding for incompatible endpoint negotiation",
                  ],
                },
                {
                  title: "Encryption & Transport Security",
                  items: [
                    "SIP over TLS 1.3 — all signaling encrypted end-to-end",
                    "SRTP (AES-128/256) — voice media stream encryption",
                    "Mutual TLS certificate auth between PBX and SIP trunk",
                    "ZRTP for peer-to-peer call media encryption",
                  ],
                },
                {
                  title: "Firewall & Network Controls",
                  items: [
                    "VLAN 30 isolation with strict ACL enforcement",
                    "Application-layer firewall (ALG) SIP deep inspection",
                    "Rate limiting on concurrent INVITE/REGISTER requests",
                    "Geo-IP blocking — SIP registrations from trusted regions only",
                  ],
                },
              ].map((card, i) => (
                <div
                  key={i}
                  className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 hover:border-[#00c8ff]/30 transition-colors"
                >
                  <h4 className="text-white font-bold text-sm mb-4">{card.title}</h4>
                  <ul className="space-y-2">
                    {card.items.map((b, j) => <Bullet key={j}>{b}</Bullet>)}
                  </ul>
                </div>
              ))}
            </div>
          </AnimSection> */}
        </div>
      </section>

      {/* ── Analytics ── */}
      <section id="Analytics" className="py-28 px-6 bg-gradient-to-b from-transparent via-[#00c8ff]/[0.02] to-transparent">
        <div className="max-w-7xl mx-auto">
          <AnimSection>
            <SectionLabel number="-" text="Benefits & Analytics" />
            <h2 className="text-4xl md:text-5xl font-black text-white mb-4 tracking-tight">
              Best Network Support.<br />
              <span className="text-[#00c8ff]">Proven Results.</span>
            </h2>
          </AnimSection>

          {/* <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-10 mb-12">
            {(
              [
                { value: "50–70%", label: "Reduction in telecom costs via SIP", icon: <TrendingUp className="w-5 h-5" /> },
                { value: "40%+",   label: "IT ops savings with managed NOC",    icon: <Server className="w-5 h-5" /> },
                { value: "81%",    label: "Long-term client retention rate",     icon: <Building2 className="w-5 h-5" /> },
                { value: "12–18m", label: "Typical full Analytics payback period",     icon: <BarChart3 className="w-5 h-5" /> },
              ] as Metric[]
            ).map((m) => (
              <AnimSection key={m.label}>
                <MetricCard {...m} />
              </AnimSection>
            ))}
          </div> */}

          <AnimSection delay={0.15}>
            <DataTable
              headers={["Benefit Area", "Impact"]}
              rows={[
                ["Network Reliability",        "99.9% SLA uptime eliminates revenue-impacting downtime and SLA breach penalties"],
                ["Security Posture",           "Multi-layer defense reduces breach risk; compliance-ready for ISO 27001, PCI-DSS, GDPR"],
                ["IT Operational Efficiency",  "24/7 NOC monitoring reduces internal IT staff burden by 40–60% through proactive management"],
                ["Communication Costs",        "SIP Trunking reduces PSTN telephony costs by 50–70% vs. traditional PRI/ISDN circuits"],
                ["Scalability",                "Bandwidth and call channels scale up in 24–48 hours without additional hardware procurement"],
                ["Business Continuity",        "Multi-carrier redundancy and automated failover protect against all single points of failure"],
                ["Compliance Visibility",      "Zoho Desk + SIEM deliver complete audit trails for regulatory and governance requirements"],
              ]}
            />
          </AnimSection>

          <AnimSection delay={0.2} className="mt-10">
            <h3 className="text-lg font-bold text-white mb-5">The STPL Advantage</h3>
            <DataTable
              headers={["STPL Differentiator", "Client Value Proposition"]}
              rows={[
                ["Carrier-Neutral Redundancy", "Selects best backbone per site — no vendor lock-in, maximum uptime reliability"],
                ["Embedded IT Park Presence",  "Direct last-mile at RMZ, Auro Realty, Rajapushpa, DSL, Purvanakara, Gowra"],
                ["24/7 Multi-Layer NOC",       "Proactive issue resolution before client impact — MTTR reduced by 60%"],
                ["Digitally Powered by Zoho",  "Full CRM + support ticket visibility for every client interaction lifecycle"],
                ["Multi-Carrier Partnerships", "Access to all major national and regional carriers for resilient backbones"],
                ["Global Technology Partners", "Cisco, Juniper, Fortinet, HPE, Dell hardware for best-in-class deployments"],
              ]}
            />
          </AnimSection>
        </div>
      </section>

      {/* ── CONCLUSION & CTA ── */}
      <section id="contact" className="py-28 px-6">
        <div className="max-w-7xl mx-auto">
          <AnimSection>
            <SectionLabel number="-" text="Conclusion" />
          </AnimSection>

          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <AnimSection delay={0.1}>
              <h2 className="text-4xl md:text-5xl font-black text-white mb-6 tracking-tight">
                Your Partner in<br />
                <span className="text-[#00c8ff]">Digital Resilience.</span>
              </h2>
              <p className="text-slate-400 leading-relaxed text-base mb-6">
                STPL's integrated enterprise solution addresses the full spectrum of organizational
                connectivity, security, and communication requirements — with every component engineered
                for reliability, scalability, and performance.
              </p>
              <p className="text-slate-400 leading-relaxed text-base mb-8">
                Our embedded presence within India's premier IT parks, carrier-neutral redundancy, and
                24/7 proactive NOC monitoring ensure that service quality is not merely promised — it is
                continuously measured, managed, and optimized.
              </p>
              <div className="grid grid-cols-3 gap-4">
                {[
                  { value: "2,007+",  label: "Clients Served" },
                  { value: "216+",    label: "City Covered" },
                  { value: "18+ Yrs", label: "Experience" },
                ].map((s) => (
                  <div key={s.label} className="text-center p-4 rounded-xl bg-white/[0.03] border border-white/10">
                    <div className="text-2xl font-black text-[#00c8ff]">{s.value}</div>
                    <div className="text-xs text-slate-500 mt-1">{s.label}</div>
                  </div>
                ))}
              </div>
            </AnimSection>

            <AnimSection delay={0.2}>
              <div className="rounded-3xl border border-[#00c8ff]/20 bg-gradient-to-br from-[#0a1628] to-[#050e1a] p-10">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#00c8ff] to-blue-600 flex items-center justify-center mb-6">
                  <Network className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-black text-white mb-3">Ready to Get Started?</h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-8">
                  Schedule a free site assessment and receive a fully customized technical and commercial
                  proposal tailored to your organization's requirements, growth plans, and compliance obligations.
                </p>
                {/* <div className="space-y-4 mb-8">
                  {[
                    "Free site assessment & network audit",
                    "Custom SLA-backed commercial proposal",
                    "Dedicated pre-sales technical engineer",
                    "14-day proof-of-concept trial available",
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="w-5 h-5 rounded-full bg-[#00c8ff]/20 border border-[#00c8ff]/40 flex items-center justify-center flex-shrink-0">
                        <Check className="w-3 h-3 text-[#00c8ff]" />
                      </div>
                      <span className="text-slate-300 text-sm">{item}</span>
                    </div>
                  ))}
                </div> */}
                <div className="flex flex-col gap-3">
                  <a
                    href="mailto:info@stpl.in"
                    className="flex items-center justify-center gap-2 w-full px-6 py-4 bg-gradient-to-r from-[#00c8ff] to-blue-600 text-white font-bold rounded-xl hover:opacity-90 active:scale-95 transition-all shadow-xl shadow-[#00c8ff]/20"
                  >
                    Request a Proposal <ExternalLink className="w-4 h-4" />
                  </a>
                  <a
                    href="tel:7337369746"
                    className="flex items-center justify-center gap-2 w-full px-6 py-4 border border-[#00c8ff]/30 text-[#00c8ff] font-semibold rounded-xl hover:bg-[#00c8ff]/5 transition-all"
                  >
                    <PhoneCall className="w-4 h-4" /> Call                </a>
                </div>
              </div>
            </AnimSection>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      {/* <footer className="border-t border-white/5 py-10 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#00c8ff] to-blue-600 flex items-center justify-center">
              <Network className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="text-slate-400 text-sm">Sudhana Telecommunications Pvt. Ltd. — www.stpl.in</span>
          </div>
          <p className="text-slate-600 text-xs text-center">
            This document is confidential and intended solely for the designated recipient. © 2026 STPL. All rights reserved.
          </p>
        </div>
      </footer> */}

    </div>
  );
};

export default OurServicesPage;
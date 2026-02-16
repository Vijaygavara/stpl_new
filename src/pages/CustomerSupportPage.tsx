import React from "react";
import {
  Headset,
  Phone,
  MessageCircle,
  Mail,
  Ticket,
  CheckCircle,
  Zap,
  Wrench,
  Users,
  Clock,
} from "lucide-react";

const CustomerSupportPage = () => {
  return (
    <main className="min-h-screen bg-[#020617] text-white">
      {/* Hero Section */}
      <section className="relative py-28 md:py-40 px-5 text-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('/building-connections.webp')",
          }}
        >
          <div className="absolute inset-0 bg-black/60" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 tracking-tight">
            24/7 Customer Support
          </h1>

          <p className="text-lg md:text-2xl opacity-90 mb-10 max-w-3xl mx-auto">
            Our dedicated support team is available around the clock to assist you with any connectivity, service, or technical issue.
          </p>

          <div className="flex flex-col sm:flex-row gap-5 justify-center">
            <a
              href="tel:04045474747"
              className="inline-flex items-center gap-3 px-10 py-6 bg-blue-700 hover:bg-blue-600 rounded-full text-lg font-bold transition-colors shadow-lg hover:shadow-xl"
            >
              <Phone size={22} />
              Call Now 
            </a>

            <a
              href="https://wa.me/7337369743"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-10 py-6 border border-blue-500 text-blue-400 hover:bg-blue-950/50 rounded-full text-lg font-bold transition-all"
            >
              <MessageCircle size={22} />
              WhatsApp Chat
            </a>
          </div>
        </div>
      </section>

      {/* 24/7 Support Info */}
      <section className="py-20 px-5">
        <div className="max-w-6xl mx-auto text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-blue-900/30 mb-8">
            <Headset className="w-10 h-10 text-blue-400" />
          </div>

          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-blue-400">
            Always Available – 24×7
          </h2>

          <p className="text-xl text-slate-300 mb-12 max-w-4xl mx-auto leading-relaxed">
            Our expert engineers are ready to assist you anytime — whether it's urgent connectivity issues, configuration help, or service questions.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-left max-w-5xl mx-auto">
            {[
              "Instant response – usually within minutes",
              "Remote troubleshooting & diagnostics",
              "Emergency escalation for critical issues",
              "On-site support coordination when needed",
            ].map((feature, i) => (
              <div key={i} className="flex items-start gap-4">
                <CheckCircle className="w-6 h-6 text-green-500 mt-1 flex-shrink-0" />
                <span className="text-lg">{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Channels */}
      <section className="py-20 px-5 bg-slate-950/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-blue-400">
            How to Reach Us
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {[
              {
                icon: Phone,
                title: "Phone Support",
                desc: "Speak directly with our engineers",
                lines: ["040-45474747", "+91 73373 69743"],
              },
              {
                icon: MessageCircle,
                title: "WhatsApp / Live Chat",
                desc: "Fast help via text messaging",
                action: "Start Chat",
                href: "https://wa.me/7337369743",
              },
              {
                icon: Mail,
                title: "Email Support",
                desc: "Send detailed queries or follow-ups", 
                email: "support@stpl.network",
              },
              {
                icon: Ticket,
                title: "Support Ticket",
                desc: "Create & track your issue",
                action: "Raise Ticket",
                href: "/contact",
              },
            ].map((channel, i) => (
              <div
                key={i}
                className="bg-slate-900/70 backdrop-blur-md border border-slate-800 rounded-2xl p-8 text-center hover:border-blue-500/50 transition-all duration-300 shadow-xl hover:shadow-blue-900/20"
              >
                <channel.icon className="w-12 h-12 text-blue-400 mx-auto mb-6" />
                <h3 className="text-2xl font-bold mb-3">{channel.title}</h3>
                <p className="text-slate-400 mb-6 min-h-[3rem]">{channel.desc}</p>

                <div className="mt-4 space-y-3">
                  {channel.lines && channel.lines.map((num, idx) => (
                    <a
                      key={idx}
                      href={`tel:${num.replace(/\s+/g, '')}`}
                      className="block text-lg font-semibold hover:text-blue-400 transition-colors"
                    >
                      {num}
                    </a>
                  ))}

                  {channel.email && (
                    <a
                      href={`mailto:${channel.email}`}
                      className="block text-lg font-semibold hover:text-blue-400 transition-colors"
                    >
                      {channel.email}
                    </a>
                  )}

                  {channel.action && channel.href && (
                    <a
                      href={channel.href}
                      target={channel.href.startsWith('http') ? "_blank" : undefined}
                      rel={channel.href.startsWith('http') ? "noopener noreferrer" : undefined}
                      className="inline-block w-full py-4 bg-blue-700 hover:bg-blue-600 rounded-xl text-lg font-semibold transition-colors"
                    >
                      {channel.action}
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Benefits */}
      <section className="py-20 px-5">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-blue-400">
            Why Choose STPL Support
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Zap, title: "Fast Response", desc: "Most issues resolved quickly" },
              { icon: Wrench, title: "Expert Engineers", desc: "Certified telecom professionals" },
              { icon: Users, title: "Dedicated Team", desc: "Engineers familiar with your setup" },
              { icon: Clock, title: "24/7 Availability", desc: "No downtime — always supported" },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-slate-900/70 backdrop-blur-md border border-slate-800 rounded-2xl p-8 hover:border-blue-500/50 transition-all duration-300 shadow-lg hover:shadow-blue-900/20"
              >
                <item.icon className="w-10 h-10 text-blue-400 mx-auto mb-5" />
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-slate-400 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default CustomerSupportPage;
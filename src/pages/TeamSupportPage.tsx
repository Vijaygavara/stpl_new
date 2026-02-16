import React from "react";
import { motion } from "framer-motion";

import { Users, MessageCircle, Mail, Phone, MapPin } from "lucide-react";

const TeamSupportPage = () => {
  const teamMembers = [
    {
      name: "Naveen",
      role: "Techno Commercial Manager",
      bio: "Leads commercial strategy and ensures seamless delivery of enterprise connectivity projects.",
      photo: "/avatar.jpg",
    },
    {
      name: "Yuva Narasimha",
      role: "NOC Support Head",
      bio: "Manages the NOC team, incident response, and proactive infrastructure health checks for zero-downtime enterprise networks.",
      photo: "/avatar.jpg",
    },
    {
      name: "Naathan",
      role: "Support Manager",
      bio: "Coordinates cross-functional teams to resolve complex issues quickly and improve overall service quality.",
      photo: "/avatar.jpg",
    },
    {
      name: "Aditya",
      role: "Assistant Manager",
      bio: "Handles project coordination, vendor management, and field operations.",
      photo: "/avatar.jpg",
    },
  ];

  return (
    <main className="min-h-screen bg-[#020617] text-white pt-20 pb-16">
      {/* ================= Hero Banner ================= */}
      <section className="relative py-20 px-5 overflow-hidden">
        <div
          className="absolute inset-2 bg-cover bg-center"
          style={{
            backgroundImage: "url('/Background.png')",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-black/65 via-black/65 to-[#020617]/75" />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Meet Our Team</h2>
            <p className="text-xl md:text-2xl text-slate-300 max-w-4xl mx-auto">
              Our dedicated professionals work together to deliver innovative solutions and excellent service.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ================= Team Members ================= */}
      <section className="py-20 px-5">
        <div className="max-w-6xl mx-auto">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10">
            {teamMembers.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: index * 0.1 }}
                whileHover={{ y: -10, transition: { duration: 0.4 } }}
                className="bg-slate-900/80 backdrop-blur-xl rounded-2xl border border-slate-700/70 p-6 md:p-8 text-center hover:border-blue-600/50 transition-all duration-300 shadow-lg hover:shadow-blue-900/30"
              >
                <div className="w-40 h-40 mx-auto mb-6 rounded-full overflow-hidden border-4 border-blue-600/30 shadow-xl">
                  <img
                    src={member.photo}
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                <h3 className="text-2xl font-bold mb-2">{member.name}</h3>
                <p className="text-blue-400 font-medium mb-4">{member.role}</p>

                <p className="text-slate-300 text-sm md:text-base leading-relaxed">
                  {member.bio}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= Get in Touch Form ================= */}
      <section className="py-20 px-5 bg-slate-950/50">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Get in Touch</h2>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto">
              Have a question or request? Fill out the form below, and our team will respond promptly.
            </p>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-slate-900/70 backdrop-blur-xl border border-slate-700 rounded-3xl p-8 md:p-12 shadow-2xl max-w-3xl mx-auto space-y-6"
            action="mailto:admin@stpl.network"
            method="post"
            encType="text/plain"
          >
            <div>
              <label className="block text-sm font-medium text-slate-400 mb-2">Full Name</label>
              <input
                type="text"
                name="Name"
                placeholder="Your full name"
                required
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-5 py-4 text-white placeholder-slate-500 focus:border-blue-500 outline-none transition-all"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-400 mb-2">Email Address</label>
              <input
                type="email"
                name="Email"
                placeholder="Your email"
                required
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-5 py-4 text-white placeholder-slate-500 focus:border-blue-500 outline-none transition-all"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-400 mb-2">Subject</label>
              <input
                type="text"
                name="Subject"
                placeholder="Subject"
                required
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-5 py-4 text-white placeholder-slate-500 focus:border-blue-500 outline-none transition-all"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-400 mb-2">Message / Request</label>
              <textarea
                name="Message"
                rows={6}
                placeholder="Write your message here..."
                required
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-5 py-4 text-white placeholder-slate-500 focus:border-blue-500 outline-none resize-y transition-all"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-5 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl text-lg"
            >
              Send Request
            </button>
          </motion.form>
        </div>
      </section>
    </main>
  );
};

export default TeamSupportPage;
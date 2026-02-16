import { Linkedin, Mail } from 'lucide-react';
import { motion } from 'motion/react';
import React from 'react';

const LeadershipPage: React.FC = () => {
  const leaders = [
    { name: "Dhana Babu", role: "Chief Executive Officer", bio: "25+ years in enterprise tech. Former VP at Sudhana Telecommunication." },
    { name: "Naresh ", role: "Chief Technology Officer", bio: "Expert in Techonology. Led Google Cloud AI initiatives." },
    { name: "Sushant", role: "Chief Financial Officer", bio: "Expert in Finanical. Drove 3 successful tech IPOs." },
    { name: "Sai Venkat", role: "Chief Operations Officer", bio: "Scaled operations from 100 to 5000 employees in 4 years." },
  ];

  return (
    <div className="min-h-screen bg-[#020617] pt-20"
    style={{
            backgroundImage: "url('/leader.png')",
            backgroundPosition: "center",
            backgroundSize: "cover",
            backgroundRepeat:"no-repeat",
            filter: "brightness(1) contrast(1.2) grayscale(10%) opacity(0.8)",

          }}
    >
      <section className="px-6 py-20">
        <div className="mx-auto max-w-7xl"
          
        >
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-16 text-center"
          >
            <h1 className="mb-6 text-5xl font-extrabold text-white md:text-6xl">
              Leadership Team
            </h1>
            <p className="mx-auto max-w-2xl text-xl text-slate-400">
              Visionaries with a proven track record of building world-class technology companies.
            </p>
          </motion.div>

          <div className="grid gap-8 md:grid-cols-2">
            {leaders.map((leader, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group rounded-2xl border border-slate-800 bg-slate-900/50 p-8 backdrop-blur-sm transition-all hover:border-slate-700 hover:shadow-2xl"
              >
                <div className="mb-6 h-32 w-32 rounded-2xl bg-linear-to-br"
                  style={{
                      backgroundImage: `url('https://thumbs.dreamstime.com/b/business-man-cartoon-character-vector-illustration-print-design-instant-download-digital-download-generative-ai-business-man-321798149.jpg')`,
                      backgroundPosition: "center",
                      backgroundSize: "cover",
                      backgroundRepeat:"no-repeat",
                  }}
                />
                <h2 className="mb-1 text-2xl font-bold text-white">{leader.name}</h2>
                <div className="mb-4 text-blue-400 font-semibold">{leader.role}</div>
                <p className="mb-6 text-slate-400">{leader.bio}</p>
                <div className="flex gap-3">
                  <a href="#" className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-800 text-slate-400 transition-colors hover:bg-blue-600 hover:text-white">
                    <Linkedin className="h-4 w-4" />
                  </a>
                  <a href="#" className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-800 text-slate-400 transition-colors hover:bg-blue-600 hover:text-white">
                    <Mail className="h-4 w-4" />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default LeadershipPage;

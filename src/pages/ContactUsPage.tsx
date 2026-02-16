import React from 'react'

const ContactUsPage = () => {
  return (
    <section className="relative min-h-[85vh] flex items-center bg-gradient-to-br from-[#0f172a] to-[#020617] px-5 md:px-12">
  <div className="relative z-10 max-w-7xl mx-auto w-full">
    <div className="grid lg:grid-cols-2 gap-12 items-center">
      {/* Left – Text */}
      <div>
        <div className="inline-block mb-8">
          <div className="flex items-center gap-4">
            {/* <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center"> */}
              {/* <span className="text-3xl font-black text-white">STPL</span> */}
            </div>
            {/* <span className="text-2xl md:text-3xl font-bold text-white">Sudhana Telecom</span> */}
          {/* </div> */}
        </div>

        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-8 leading-tight">
          Your Trusted Partner for
          <span className="block mt-2 text-blue-400">Enterprise Connectivity & IT</span>
        </h1>

        <p className="text-xl md:text-2xl text-slate-300 mb-12 max-w-3xl leading-relaxed">
          Delivering secure, scalable, and always-on digital infrastructure solutions to IT Parks, commercial campuses, and large enterprises across India.
        </p>

        <div className="flex flex-wrap gap-5">
          <a
            href="/contact"
            className="px-10 py-5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-all shadow-lg hover:shadow-xl text-lg"
          >
            Contact Us
          </a>
          <a
            href="/solutions"
            className="px-10 py-5 border-2 border-blue-500 text-blue-400 hover:bg-blue-950/40 font-bold rounded-xl transition-all text-lg"
          >
            Our Solutions
          </a>
        </div>
      </div>

      {/* Right – Visual / Stats */}
      <div className="hidden lg:flex flex-col gap-8">
        <div className="grid grid-cols-2 gap-6">
          <div className="bg-slate-900/60 backdrop-blur-sm p-8 rounded-2xl border border-slate-700/50 text-center">
            <div className="text-5xl font-black text-blue-400 mb-2">18+</div>
            <p className="text-slate-300">Years Experience</p>
          </div>
          <div className="bg-slate-900/60 backdrop-blur-sm p-8 rounded-2xl border border-slate-700/50 text-center">
            <div className="text-5xl font-black text-blue-400 mb-2">1000+</div>
            <p className="text-slate-300">Clients Served</p>
          </div>
        </div>

        <div className="bg-slate-900/60 backdrop-blur-sm p-8 rounded-2xl border border-slate-700/50">
          <h4 className="text-xl font-bold mb-4 text-white">Our Promise</h4>
          <ul className="space-y-3 text-slate-300">
            <li className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-green-500" />
              99.99% Uptime SLA
            </li>
            <li className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-green-500" />
              24/7 Dedicated Engineers
            </li>
            <li className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-green-500" />
              Nationwide Fiber Backbone
            </li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</section>
  )
}

export default ContactUsPage

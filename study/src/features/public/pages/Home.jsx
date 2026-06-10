import React from 'react'
import Navbar from '../../../components/layout/Navbar'
import Footer from '../../../components/layout/Footer'

export default function Home() {
    
    return (
        <div className="">
        {/* <Navbar/> */}

              {/* 1. HERO SECTION (Previously built, condensed for structure) */}
      <section className="min-h-screen pb-20 px-6 max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
            Empower Your <br /> Learning Journey
          </h1>
          <p className="text-gray-400 text-lg">Modern expert-led courses designed for your career.</p>
          <button className="bg-[#7c3aed] px-8 py-4 rounded-full font-bold shadow-lg shadow-purple-500/20">Join Now</button>
        </div>
        <div className="relative">
          <div className="bg-white/5 rounded-[3rem] aspect-square border border-white/10 backdrop-blur-3xl overflow-hidden">
            <img src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80" alt="Hero" className="w-full h-full object-cover opacity-80" />
          </div>
        </div>
      </section>

      {/* 2. FEATURES / WHY US SECTION */}
      <section className="py-20 px-6 bg-white/5 border-y border-white/5">
        <div className="max-w-7xl mx-auto text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Why Choose ABA English?</h2>
          <p className="text-gray-400">Everything you need to master a new skill online.</p>
        </div>
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8">
          {[
            { title: "Expert Tutors", desc: "Learn from industry leaders with years of experience.", icon: "🎓" },
            { title: "Lifetime Access", desc: "Study at your own pace with forever-access to materials.", icon: "♾️" },
            { title: "Certifications", desc: "Get recognized for your hard work with digital certificates.", icon: "📜" }
          ].map((item, i) => (
            <div key={i} className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-purple-500/50 transition-all group">
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">{item.icon}</div>
              <h3 className="text-xl font-bold mb-2">{item.title}</h3>
              <p className="text-gray-400 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. COURSE CATEGORIES (Bento Grid Style) */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-4xl font-bold">Top Categories</h2>
            <p className="text-gray-400 mt-2">Explore courses across different domains.</p>
          </div>
          <button className="text-purple-400 font-semibold hover:underline">View All</button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {['Web Dev', 'Design', 'Marketing', 'Business'].map((cat, i) => (
            <div key={i} className="h-40 bg-gradient-to-br from-white/10 to-white/5 border border-white/10 rounded-2xl flex items-center justify-center hover:bg-white/10 cursor-pointer transition-colors">
              <span className="text-lg font-bold tracking-wide">{cat}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 4. TESTIMONIALS (Glassmorphism Cards) */}
      <section className="py-20 px-6 relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-600/10 blur-[120px] -z-10" />
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <h2 className="text-4xl font-bold leading-tight">What Our Students <br/> Say About Us</h2>
          <div className="p-8 bg-white/5 backdrop-blur-xl border border-white/10 rounded-[2rem] relative">
            <div className="text-purple-400 text-5xl absolute -top-4 -left-4">“</div>
            <p className="text-xl text-gray-300 italic mb-6">
              "The courses are incredibly well-structured. I went from knowing nothing about Python to building my own apps in just 3 months!"
            </p>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-gray-500 overflow-hidden">
                <img src="https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80" alt="Student" />
              </div>
              <div>
                <p className="font-bold">Sarah Jenkins</p>
                <p className="text-sm text-gray-500">Backend Student</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. CTA (Final Action Section) */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto rounded-[3rem] bg-gradient-to-r from-purple-600 to-indigo-600 p-12 text-center relative overflow-hidden shadow-2xl shadow-purple-500/20">
          <div className="relative z-10">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Start Your Journey?</h2>
            <p className="text-purple-100 mb-10 text-lg max-w-2xl mx-auto">
              Join over 1 million students learning today. Get unlimited access to all courses for a special price.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <button className="bg-white text-purple-600 px-10 py-4 rounded-full font-bold hover:bg-gray-100 transition-colors">
                Get Started Now
              </button>
              <button className="bg-purple-800/30 text-white border border-white/20 px-10 py-4 rounded-full font-bold hover:bg-purple-800/50 transition-colors">
                Contact Sales
              </button>
            </div>
          </div>
          {/* Decorative Circle */}
          <div className="absolute top-[-50%] right-[-10%] w-96 h-96 bg-white/10 rounded-full blur-3xl" />
        </div>
      </section>

      
    {/* <Footer/> */}
        
    </div>
  )
}


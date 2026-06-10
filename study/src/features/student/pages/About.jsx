import React from 'react';
import { BookOpen, GraduationCap, Users, Trophy } from 'lucide-react';

export default function About() {
  const stats = [
    { icon: <Users className="w-5 h-5 text-indigo-400" />, value: "15,000+", label: "Active Students" },
    { icon: <BookOpen className="w-5 h-5 text-emerald-400" />, value: "120+", label: "Expert Courses" },
    { icon: <GraduationCap className="w-5 h-5 text-amber-400" />, value: "98%", label: "Success Rate" },
    { icon: <Trophy className="w-5 h-5 text-rose-400" />, value: "50+", label: "Industry Awards" },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-16">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-xs font-bold tracking-wider text-indigo-400 uppercase bg-indigo-500/10 px-3 py-1 rounded-full border border-indigo-500/20">
            Our Story
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
            Evolving The Way The World Learns
          </h1>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            We bridge the gap between heavy industry requirements and student potential using clean software metrics, curated syllabi, and integrated AI-assisted mentoring technology.
          </p>
        </div>

        {/* Content Split Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-white tracking-tight">
              Empowering developers with real-world stacks.
            </h2>
            <p className="text-slate-400 text-sm leading-relaxed">
              Founded by engineering educators, our ecosystem values technical clarity above all else. From microarchitectures to complex enterprise APIs like Django REST Framework, our modules are broken down sequentially to build practical confidence.
            </p>
            <p className="text-slate-400 text-sm leading-relaxed">
              With integrated code sandboxes, live resource log systems, and 24/7 localized automated tutoring modules, we ensure no student hits an unresolvable wall during their engineering journey.
            </p>
          </div>
          
          {/* Visual Asset Box */}
          <div className="relative aspect-video   to-slate-900 border border-slate-800 rounded-2xl overflow-hidden flex items-center justify-center p-8 group">
            <div className="absolute  opacity-100 w-full h-full">
              <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSW-ljA5bYD7N6Fi2njnM04NzyOdKqqQ1KYbg&s" width={"100%"} alt="" />
            </div>
            {/* <div className="text-center space-y-2 z-10">
              <div className="text-5xl font-black text-indigo-500 group-hover:scale-105 transition duration-300">2026</div>
              <div className="text-xs uppercase tracking-widest text-slate-500 font-bold">Shaping Modern Tech Education</div>
            </div> */}
          </div>
        </div>

        {/* Dynamic Metric Dashboard Bar */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 pt-8">
          {stats.map((stat, i) => (
            <div key={i} className="bg-slate-900/50 border border-slate-800/80 p-6 rounded-xl text-center space-y-2">
              <div className="w-9 h-9 rounded-lg bg-slate-950 flex items-center justify-center mx-auto border border-slate-800">
                {stat.icon}
              </div>
              <div className="text-xl sm:text-2xl font-bold text-white">{stat.value}</div>
              <div className="text-xs text-slate-500 font-medium uppercase tracking-wider">{stat.label}</div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
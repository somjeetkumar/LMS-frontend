import React from 'react'

import {  Sparkles } from 'lucide-react';

export default function OutTeam() {
  const team = [
    {
      name: "Arjun Sharma",
      role: "Head of Curriculum / Lead Backend Architect",
      bio: "Former systems developer specializing in Python environments, high-performance API structures, and microservices.",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400&h=400",
    },
    {
      name: "Rohit Verma",
      role: "Senior AI Integration Engineer",
      bio: "Passionate about NLP models and building low-latency localized runtime systems for interactive student aids.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400&h=400",
    },
    {
      name: "Ananya Iyer",
      role: "Director of Frontend Engineering",
      bio: "UI/UX specialist focused on crafting optimized, highly scannable web experiences using atomic state systems.",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=400&h=400",
    }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-12">
        
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">Meet Our Mentors</h2>
          <p className="text-sm text-slate-400">
            The engineering minds behind your curriculum frameworks, video lectures, and AI training pipelines.
          </p>
        </div>

        {/* Team Display Grid Stack */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {team.map((member, index) => (
            <div 
              key={index} 
              className="bg-slate-900 border border-slate-800/80 hover:border-indigo-500/30 rounded-xl overflow-hidden group flex flex-col justify-between transition-all duration-200"
            >
              <div>
                {/* Profile Image View */}
                <div className="relative aspect-square w-full bg-slate-950 overflow-hidden">
                  <img 
                    src={member.image} 
                    alt={member.name} 
                    className="w-full h-full object-cover opacity-85 group-hover:scale-102 group-hover:opacity-100 transition duration-300"
                  />
                  <div className="absolute top-3 left-3 bg-slate-950/80 border border-slate-800/60 text-[10px] text-indigo-400 font-bold px-2.5 py-1 rounded-md backdrop-blur-sm flex items-center gap-1">
                    <Sparkles className="w-2.5 h-2.5" /> Instructor
                  </div>
                </div>

                {/* Info Text Area */}
                <div className="p-5 space-y-2">
                  <h3 className="text-base font-bold text-white group-hover:text-indigo-400 transition truncate">
                    {member.name}
                  </h3>
                  <p className="text-[11px] font-semibold text-indigo-400/90 uppercase tracking-wider">
                    {member.role}
                  </p>
                  <p className="text-xs text-slate-400 leading-relaxed pt-1">
                    {member.bio}
                  </p>
                </div>
              </div>

              {/* Social Navigation Anchors */}
              <div className="p-5 pt-0 border-t border-slate-800/40 mt-auto flex items-center gap-3">
                {/* <a href="#" className="p-1.5 rounded bg-slate-950 hover:bg-slate-800 border border-slate-800/60 text-slate-400 hover:text-white transition">
                  <Linkedin className="w-3.5 h-3.5" />
                </a> */}
                {/* <a href="#" className="p-1.5 rounded bg-slate-950 hover:bg-slate-800 border border-slate-800/60 text-slate-400 hover:text-white transition">
                  <Github className="w-3.5 h-3.5" />
                </a> */}
                {/* <a href="#" className="p-1.5 rounded bg-slate-950 hover:bg-slate-800 border border-slate-800/60 text-slate-400 hover:text-white transition">
                  <Twitter className="w-3.5 h-3.5" />
                </a> */}
              </div>

            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
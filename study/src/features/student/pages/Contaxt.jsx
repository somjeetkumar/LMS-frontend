import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, HelpCircle } from 'lucide-react';

export default function Contaxt() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Message submitted from ${formData.name}. Integrate your active telemetry API pipeline hook here.`);
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-12">
        
        {/* Main Title Metadata Block */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">Get In Touch</h1>
          <p className="text-sm text-slate-400">
            Have questions regarding academic tracks, organizational enterprise licenses, or technical assistance? Send us a request log.
          </p>
        </div>

        {/* Layout Grid Wrapper Splitter */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
          
          {/* LEFT COMPONENT: Interactive Input Dispatch Form Terminal */}
          <form 
            onSubmit={handleSubmit} 
            className="md:col-span-3 bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-4 shadow-xl"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Your Name</label>
                <input 
                  type="text" 
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  placeholder="John Doe" 
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-white outline-none focus:border-indigo-500/50 placeholder-slate-600 transition"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Email Address</label>
                <input 
                  type="email" 
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  placeholder="john@example.com" 
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-white outline-none focus:border-indigo-500/50 placeholder-slate-600 transition"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Subject Ticket</label>
              <input 
                type="text" 
                required
                value={formData.subject}
                onChange={(e) => setFormData({...formData, subject: e.target.value})}
                placeholder="Course enrollment assistance query" 
                className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-white outline-none focus:border-indigo-500/50 placeholder-slate-600 transition"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Message Body</label>
              <textarea 
                rows="4"
                required
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
                placeholder="Describe your inquiry details thoroughly..." 
                className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-white outline-none focus:border-indigo-500/50 placeholder-slate-600 resize-none transition"
              ></textarea>
            </div>

            <button 
              type="submit"
              className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs rounded-lg transition shadow-md shadow-indigo-600/10 flex items-center justify-center gap-2"
            >
              <Send className="w-3.5 h-3.5" /> Submit Inquiry Ticket
            </button>
          </form>

          {/* RIGHT COMPONENT: Platform Metadata Properties Sidebar Information */}
          <div className="md:col-span-2 space-y-4">
            
            {/* Quick Contact Specs */}
            <div className="bg-slate-900/40 border border-slate-800 p-5 rounded-2xl space-y-4">
              <h3 className="text-sm font-bold text-white flex items-center gap-2 mb-2">
                <span>Support Channels</span>
              </h3>
              
              <div className="flex items-start gap-3 text-xs text-slate-400">
                <Mail className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                <div>
                  <span className="block font-semibold text-slate-200">Corporate Email</span>
                  <span className="text-[11px]">support@eduplatform.com</span>
                </div>
              </div>

              <div className="flex items-start gap-3 text-xs text-slate-400">
                <Phone className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                <div>
                  <span className="block font-semibold text-slate-200">Inbound Support Desk</span>
                  <span className="text-[11px]">+1 (555) 019-2834</span>
                </div>
              </div>

              <div className="flex items-start gap-3 text-xs text-slate-400">
                <MapPin className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                <div>
                  <span className="block font-semibold text-slate-200">HQ Operations Lab</span>
                  <span className="text-[11px] text-slate-500">Suite 400, Tech Innovation District, CA</span>
                </div>
              </div>
            </div>

            {/* Quick FAQ Helper Card */}
            <div className="bg-slate-900/20 border border-dashed border-slate-800 p-5 rounded-2xl flex gap-3 items-start">
              <HelpCircle className="w-5 h-5 text-indigo-500 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <h4 className="text-xs font-bold text-slate-200">Looking for live course help?</h4>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  If you are stuck inside a syllabus module track, use the <b>Chat with AI</b> option located directly on your chapter workspace panel for prompt solutions.
                </p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
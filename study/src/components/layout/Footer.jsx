import React from 'react';

const Footer = () => {
  const footerLinks = {
    Company: ['About Us', 'Careers', 'Partner Program', 'News'],
    Resources: ['Documentation', 'Help Center', 'Community', 'Video Tutorials'],
    Legal: ['Terms of Service', 'Privacy Policy', 'Cookie Policy', 'Licenses'],
  };

  return (
    <footer className="bg-[#0a0a0f] pt-20 pb-10 border-t border-white/5 relative overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-purple-600/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          
          {/* Brand and Newsletter */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center gap-2">
              <div className="text-white bg-purple-600 p-1.5 rounded-lg">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 3L1 9l11 6 9-4.91V17h2V9L12 3z"/>
                </svg>
              </div>
              <span className="text-white font-bold tracking-tight text-xl">ABA English</span>
            </div>
            
            <p className="text-gray-400 max-w-sm leading-relaxed">
              Empowering learners worldwide with modern, expert-led courses. Join our community and start your journey today.
            </p>

            <div className="space-y-3">
              <h4 className="font-semibold text-white">Subscribe to our newsletter</h4>
              <div className="flex gap-2 max-w-sm p-1 bg-white/5 rounded-2xl border border-white/10 focus-within:border-purple-500/50 transition-all">
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="bg-transparent border-none outline-none px-4 py-2 w-full text-sm text-white"
                />
                <button className="bg-purple-600 hover:bg-purple-500 px-4 py-2 rounded-xl text-sm font-bold transition-colors">
                  Join
                </button>
              </div>
            </div>
          </div>

          {/* Quick Links Sections */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-bold text-white mb-6 uppercase tracking-wider text-sm">{title}</h4>
              <ul className="space-y-4">
                {links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-gray-400 hover:text-purple-400 transition-colors text-sm">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-gray-500 text-sm italic">
            © 2026 ABA English Platform. All rights reserved.
          </p>

          <div className="flex items-center gap-6">
            {/* Social Icons (Simplified for code brevity) */}
            {['Twitter', 'LinkedIn', 'YouTube', 'GitHub'].map((social) => (
              <a 
                key={social} 
                href="#" 
                className="text-gray-500 hover:text-white transition-colors"
                aria-label={social}
              >
                <span className="text-xs font-medium uppercase tracking-widest">{social}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
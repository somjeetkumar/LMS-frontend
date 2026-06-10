import React, { useState } from 'react';

const TopNav = () => {
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-[#0a0a0f]/80 backdrop-blur-md border-b border-white/5 px-4 py-3">
      <div className="max-w-[1920px] mx-auto flex  justify-between gap-4">
        


                {/* Right Side: Logo */}
        <div className="flex  justify-start flex-1">
          <div className="flex items-center gap-3 group cursor-pointer">
            <span className="text-white font-bold tracking-tighter text-lg hidden sm:block group-hover:text-purple-400 transition-colors">
              ABA ENGLISH
            </span>
            <div className="bg-gradient-to-br from-purple-600 to-indigo-600 p-2 rounded-xl shadow-lg shadow-purple-500/20">
              <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 3L1 9l11 6 9-4.91V17h2V9L12 3z"/>
              </svg>
            </div>
          </div>
        </div>



        {/* Center: Search Bar */}
        <div className="flex-[2] max-w-2xl hidden md:block">
          <div className={`relative flex items-center transition-all duration-300 ${isSearchFocused ? 'scale-105' : ''}`}>
            <div className="absolute left-4 text-gray-500">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <input 
              type="text" 
              placeholder="Search for courses, lessons..."
              onFocus={() => setIsSearchFocused(true)}
              onBlur={() => setIsSearchFocused(false)}
              className="w-full bg-white/5 border border-white/10 rounded-2xl py-2.5 pl-12 pr-4 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:border-purple-500/50 focus:bg-white/10 transition-all"
            />
            <div className="absolute right-3 px-1.5 py-1 bg-white/10 rounded-md text-[10px] text-gray-400 font-mono hidden lg:block">
              CTRL + K
            </div>
          </div>
        </div>





                {/* Left Side: Profile and Menu */}
        <div className="flex justify-end gap-3 lg:gap-6 flex-1">
          <button className="p-2 hover:bg-white/5 rounded-xl transition-colors text-gray-400 hover:text-white" aria-label="Menu">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
            </svg>
          </button>
          
          <div className="relative group cursor-pointer">
            <div className="w-10 h-10 rounded-full border-2 border-purple-500/30 overflow-hidden hover:border-purple-500 transition-all">
              <img 
                src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80" 
                alt="Profile" 
                className="w-full h-full object-cover"
              />
            </div>
            {/* Online Indicator */}
            <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-[#0a0a0f] rounded-full"></div>
          </div>
        </div>



      </div>
      
      {/* Mobile Search (Visible only on small screens) */}
      <div className="mt-3 md:hidden">
        <div className="relative">
          <input 
            type="text" 
            placeholder="Search..."
            className="w-full bg-white/5 border border-white/10 rounded-xl py-2 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-purple-500/50"
          />
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default TopNav;
import React from 'react';

const NotFound = () => {
  return (
    <div className="min-h-screen bg-[#0A0A0C] text-white flex flex-col justify-between font-sans selection:bg-[#7F56D9] selection:text-white">
      
      {/* Navbar (Matching your design) */}
      <header className="w-full max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          {/* Logo Icon */}
          <div className="w-8 h-8 bg-[#8B5CF6] rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">A</span>
          </div>
          <span className="font-semibold text-lg tracking-wide">ABA English</span>
        </div>
        <nav className="hidden md:flex items-center gap-6 text-sm text-gray-400">
          <a href="/" className="hover:text-white transition-colors">Home</a>
          <a href="/courses" className="hover:text-white transition-colors">Courses</a>
          <a href="/about" className="hover:text-white transition-colors">About</a>
          <a href="/contact" className="hover:text-white transition-colors">Contact</a>
        </nav>
        <div className="flex items-center gap-4">
          <button className="text-sm text-gray-300 hover:text-white transition-colors hidden sm:block">Sign In</button>
          <button className="text-sm bg-[#8B5CF6] hover:bg-[#7C3AED] text-white px-5 py-2 rounded-full font-medium transition-all shadow-lg shadow-[#8B5CF6]/20">
            Create Account
          </button>
        </div>
      </header>

      {/* Main 404 Hero Section */}
      <main className="flex-1 flex flex-col items-center justify-center text-center px-4 max-w-4xl mx-auto relative">
        {/* Subtle background glow effect */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-[#8B5CF6]/10 blur-[120px] rounded-full pointer-events-none"></div>

        {/* Big 404 Display */}
        <h1 className="text-[120px] sm:text-[160px] font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-[#1F1F23] leading-none mb-4 select-none">
          404
        </h1>

        {/* Main Heading */}
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
          Lost in the Right Direction?
        </h2>

        {/* Subtitle description */}
        <p className="text-gray-400 text-sm sm:text-base max-w-md mb-8 leading-relaxed">
          The page you are looking for might have been removed, had its name changed, or is temporarily unavailable. Let's get you back on track.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-4 z-10">
          <a 
            href="/" 
            className="w-full sm:w-auto bg-[#8B5CF6] hover:bg-[#7C3AED] text-white text-sm font-medium px-8 py-3.5 rounded-full transition-all shadow-lg shadow-[#8B5CF6]/20 text-center"
          >
            Go Back Home
          </a>
          <a 
            href="/courses" 
            className="w-full sm:w-auto border border-[#27272A] hover:bg-[#18181B] text-gray-300 hover:text-white text-sm font-medium px-8 py-3.5 rounded-full transition-colors text-center"
          >
            Browse Courses
          </a>
        </div>
      </main>

      {/* Footer (Simplified matching layout) */}
      <footer className="w-full border-t border-[#18181B] bg-[#070709] py-6 px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <p>© {new Date().getFullYear()} ABA English Platform. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="/privacy" className="hover:text-gray-300 transition-colors">Privacy Policy</a>
            <a href="/terms" className="hover:text-gray-300 transition-colors">Terms of Service</a>
          </div>
        </div>
      </footer>

    </div>
  );
};

export default NotFound;
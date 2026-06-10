// import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom'; // 1. Imported NavLink
import { useAuth } from '../../context/AuthContext';
import { useState } from 'react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const [isOpen, setIsOpen] = useState(false);

  const handelLogout = async () => {
    await logout();
  };

  // 2. Updated paths from '#' to proper relative routes and removed hardcoded 'active' properties
  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Courses', href: '/courses' },
    { name: 'About', href: '/about' },
    { name: 'Ourteam', href: '/ourteam' },
    { name: 'Contact', href: '/contect' }, // keeping your spelling: /contect
  ];

  return (
    <div className="w-full flex justify-center py-6 px-4 fixed top-0 z-[100]">
      {/* Main Glass Container */}
      <nav className="max-w-7xl w-full bg-white/5 backdrop-blur-xl border border-white/10 rounded-[2rem] px-6 py-3 flex items-center justify-between shadow-2xl">
        
        {/* Logo Section */}
        <div className="flex items-center gap-2">
          <div className="text-white">
            <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 3L1 9l11 6 9-4.91V17h2V9L12 3z"/>
            </svg>
          </div>
          <span className="text-white font-bold tracking-tight text-xl">ABA English</span>
        </div>

        {/* Desktop Links (Centered Capsule Style) */}
        <div className="hidden lg:flex items-center bg-white/5 rounded-full px-2 py-1 border border-white/5">
          {navLinks.map((link) => (
            // 3. Swapped <a> for <NavLink> and utilized its dynamic isActive callback
            <NavLink
              key={link.name}
              to={link.href}
              className={({ isActive }) =>
                `px-4 py-2 text-sm font-medium transition-all rounded-full flex items-center gap-1 ${
                  isActive 
                    ? 'bg-[#7c3aed] text-white' 
                    : 'text-gray-300 hover:text-white hover:bg-white/10'
                }`
              }
            >
              {link.name}
              {link.dropdown && (
                <svg className="w-3 h-3 opacity-60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              )}
            </NavLink>
          ))}
        </div>

        {/* Auth Buttons */}
        <div className="hidden lg:flex items-center gap-3">
          {user ? (
            <button onClick={handelLogout} className="text-white px-6 py-2 rounded-full border border-white/20 hover:bg-white/10 transition-all font-medium">
              Logout
            </button>
          ) : (
            <div className="flex items-center gap-3"> {/* Changed from <ul> to <div> for semantic correctness */}
              <Link to={'/login'} className="text-white px-6 py-2 rounded-full border border-white/20 hover:bg-white/10 transition-all font-medium">
                Sign In
              </Link>
              <Link to={'/register'} className="bg-[#7c3aed] text-white px-6 py-2 rounded-full hover:bg-[#6d28d9] transition-all font-bold shadow-lg shadow-purple-500/20">
                Create Account
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Toggle */}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden p-2 text-white bg-white/10 rounded-full"
        >
          {isOpen ? (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
          ) : (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" /></svg>
          )}
        </button>
      </nav>

      {/* Full-Screen Mobile Menu (Perfectly Centered) */}
      <div className={`fixed inset-0 bg-[#0a0a0f]/98 backdrop-blur-2xl lg:hidden transition-all duration-500 flex items-center justify-center ${
        isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-full'
      }`}>
        <div className="flex flex-col items-center gap-8 w-full px-6">
          <ul className="space-y-6 text-center">
            {navLinks.map((link) => (
              <li key={link.name}>
                {/* 4. Swapped mobile <a> for <NavLink> as well */}
                <NavLink 
                  to={link.href}
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) =>
                    `text-3xl font-bold transition-colors block ${
                      isActive ? 'text-[#a855f7]' : 'text-white/60 hover:text-white'
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="flex flex-col gap-4 w-full max-w-xs">
            {user ? (
              <button onClick={() => { handelLogout(); setIsOpen(false); }} className="w-full py-4 rounded-2xl border border-white/10 text-white text-lg font-medium">
                Logout
              </button>
            ) : (
              <>
                <Link to="/login" onClick={() => setIsOpen(false)} className="w-full py-4 rounded-2xl border border-white/10 text-white text-lg font-medium text-center">
                  Sign In
                </Link>
                <Link to="/register" onClick={() => setIsOpen(false)} className="w-full py-4 rounded-2xl bg-[#7c3aed] text-white text-lg font-bold text-center">
                  Create Account
                </Link>
              </>
            )}
          </div>
          
          {/* Close Button at bottom */}
          <button 
            onClick={() => setIsOpen(false)}
            className="mt-8 p-4 bg-white/5 rounded-full text-white/50"
          >
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
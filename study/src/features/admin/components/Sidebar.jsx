import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../../context/AuthContext';

const Icon = ({ children }) => (
  <span className="flex h-8 w-8 min-w-8 items-center justify-center text-gray-300">
    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      {children}
    </svg>
  </span>
);

const Sidebar = ({menuItems}) => {
  const [isExpanded, setIsExpanded] = useState(true);
  const [openSubMenu, setOpenSubMenu] = useState(null);
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  const toggleSubMenu = (label) => {
    if (!isExpanded) setIsExpanded(true);
    setOpenSubMenu(openSubMenu === label ? null : label);
  };

  return (
    <aside
      className={`sticky top-0 left-0 flex h-screen shrink-0 flex-col border-r border-white/5 bg-[#0a0a0f] pt-24 transition-[width] duration-300
  ${isExpanded ? 'w-64' : 'w-20'}`}
    >
      <button
        type="button"
        onClick={() => setIsExpanded(!isExpanded)}
        aria-label={isExpanded ? 'Collapse sidebar' : 'Expand sidebar'}
        className="absolute -right-3 top-28 z-10 rounded-full bg-purple-600 p-1 text-white shadow-lg shadow-purple-500/40 transition-transform hover:scale-110"
      >
        <svg className={`h-4 w-4 transition-transform ${isExpanded ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M9 5l7 7-7 7" />
        </svg>
      </button>

      <nav className="flex-1 space-y-2 px-3 overflow-y-auto overflow-x-hidden custom-scrollbar">
        {menuItems.map((item) => (
          <div key={item.label} className="space-y-1">
            {item.subItems ? (
              /* Dropdown Trigger */
              <button
                type="button"
                onClick={() => toggleSubMenu(item.label)}
                className={`flex w-full items-center gap-4 rounded-2xl p-3.5 text-left transition-all hover:bg-white/5
                  ${openSubMenu === item.label ? 'text-white bg-white/5' : 'text-gray-500'}`}
              >
                {item.icon}
                <span className={`flex-1 overflow-hidden whitespace-nowrap font-medium transition-all duration-300 ${isExpanded ? 'opacity-100' : 'w-0 opacity-0'}`}>
                  {item.label}
                </span>
                {isExpanded && (
                   <svg className={`h-4 w-4 transition-transform ${openSubMenu === item.label ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                  </svg>
                )}
              </button>
            ) : (
              /* Regular Link */
              <NavLink
                to={item.to}
                className={({ isActive }) => `flex items-center gap-4 rounded-2xl p-3.5 transition-all
                  ${isActive
                    ? 'border-l-4 border-purple-500 bg-gradient-to-r from-purple-600/20 to-transparent text-white'
                    : 'text-gray-500 hover:bg-white/5 hover:text-gray-300'}`}
              >
                {item.icon}
                <span className={`overflow-hidden whitespace-nowrap font-medium transition-all duration-300 ${isExpanded ? 'w-auto opacity-100' : 'w-0 opacity-0'}`}>
                  {item.label}
                </span>
              </NavLink>
            )}

            {/* Sub-items list */}
            {item.subItems && openSubMenu === item.label && isExpanded && (
              <div className="ml-12 space-y-1 transition-all duration-300">
                {item.subItems.map((sub) => (
                  <NavLink
                    key={sub.label}
                    to={sub.to}
                    className={({ isActive }) => `block rounded-lg p-2 text-sm transition-colors 
                      ${isActive ? 'text-purple-400 font-bold' : 'text-gray-500 hover:text-purple-300'}`}
                  >
                    {sub.label}
                  </NavLink>
                ))}
              </div>
            )}
          </div>
        ))}
      </nav>

      <div className="border-t border-white/5 p-4">
        <button
          type="button"
          onClick={handleLogout}
          className="flex w-full items-center gap-4 rounded-2xl p-3 text-left text-red-400 transition-all hover:bg-red-500/10"
        >
          <Icon>
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12H3m0 0 4-4m-4 4 4 4M10 4h8a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-8" />
          </Icon>
          <span className={`overflow-hidden whitespace-nowrap font-medium transition-all ${isExpanded ? 'w-auto opacity-100' : 'w-0 opacity-0'}`}>
            Logout
          </span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
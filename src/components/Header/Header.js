import React, { useState } from "react";
import { NavLink } from "react-router-dom";

const Header = (props) => {
  const [open, setOpen] = useState(false);
  const toggle = () => setOpen((v) => !v);
  const close = () => setOpen(false);

  const links = [
    { to: "/", label: "Home" },
    { to: "/appointments", label: "Appointments" },
    { to: "/services", label: "Services" },
    { to: "/about", label: "About" },
    { to: "/faq", label: "FAQ" },
    { to: "/contact-us", label: "Contact" },
  ];

  return (
    <header className="bg-[#001740] text-white shadow sticky top-0">
      <div className="  container mx-auto px-4 py-4 md:py-6 flex items-center justify-between  ">
        {/* Left: logo (uses Page Title style: semibold, 15px/20px, title case) */}
        <div className="flex items-center">
          <span className="font-semibold text-[15px] leading-[20px] capitalize antialiased">
            LOGO
          </span>
        </div>

        {/* Right: desktop nav + Sign In, and mobile toggle */}
        <div className="flex items-center space-x-4">
          {/* Desktop nav and Sign In grouped to the right */}
          <div className="hidden md:flex items-center space-x-6">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={close}
                className={({ isActive }) =>
                  `pb-1 border-b-2 ${
                    isActive ? "border-white" : "border-transparent"
                  } hover:border-white focus:outline-none focus:ring-0 transition-colors font-semibold text-[15px] leading-[20px] capitalize`
                }
              >
                {link.label}
              </NavLink>
            ))}

            <NavLink
              to="/signin"
              className="inline-flex items-center px-4 py-2 rounded-full bg-white text-[#001740] font-semibold text-[15px] leading-[20px] transform transition duration-200 ease-out shadow-[0_8px_30px_rgba(0,23,64,0.18)] hover:scale-105 hover:shadow-[0_18px_60px_rgba(0,23,64,0.28)] active:scale-95 focus:outline-none focus:ring-4 focus:ring-[#001740]/30 capitalize"
            >
              Sign In
            </NavLink>
            <NavLink
              to="/signup"
              className="inline-flex items-center px-4 py-2 rounded-full bg-blue-700 text-white font-semibold text-[15px] leading-[20px] transform transition duration-200 ease-out shadow-[0_8px_30px_rgba(0,23,64,0.18)] hover:scale-105 hover:shadow-[0_18px_60px_rgba(0,23,64,0.28)] active:scale-95 focus:outline-none focus:ring-4 focus:ring-[#001740]/30 capitalize"
            >
              Sign Up
            </NavLink>
          </div>

          {/* Mobile toggle (stays visible on small screens) */}
          <div className="md:hidden">
            <button
              onClick={toggle}
              aria-expanded={open}
              aria-label={open ? "Close menu" : "Open menu"}
              className="p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-white/30"
            >
              {open ? (
                <svg
                  className="w-6 h-6"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              ) : (
                <svg
                  className="w-6 h-6"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu panel */}
      <div
        className={`${
          open ? "block" : "hidden"
        } md:hidden bg-[#001740] border-t border-white/10`}
      >
        <div className="px-4 pt-2 pb-4 space-y-1">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={close}
              className={({ isActive }) =>
                `block py-2 border-b-2 ${
                  isActive ? "border-white" : "border-transparent"
                } hover:border-white focus:outline-none focus:ring-0 font-semibold text-[15px] leading-[20px] capitalize`
              }
            >
              {link.label}
            </NavLink>
          ))}
           
           <NavLink
              to="/signin"
              onClick={close}
              className="block w-full text-center px-4 py-2 rounded-full bg-white text-[#001740] font-semibold text-[15px] leading-[20px] transform transition duration-200 ease-out shadow-[0_8px_30px_rgba(0,23,64,0.18)] hover:scale-105 hover:shadow-[0_18px_60px_rgba(0,23,64,0.28)] active:scale-95 focus:outline-none focus:ring-4 focus:ring-[#001740]/30 capitalize"
            >
              Sign In
            </NavLink>
            <NavLink
              to="/signup"
              onClick={close}
              className="block w-full text-center px-4 py-2 rounded-full bg-blue-700 text-white font-semibold text-[15px] leading-[20px] transform transition duration-200 ease-out shadow-[0_8px_30px_rgba(0,23,64,0.18)] hover:scale-105 hover:shadow-[0_18px_60px_rgba(0,23,64,0.28)] active:scale-95 focus:outline-none focus:ring-4 focus:ring-[#001740]/30 capitalize"
            >
              Sign Up
            </NavLink>
        </div>
      </div>
    </header>
  );
};

export default Header;

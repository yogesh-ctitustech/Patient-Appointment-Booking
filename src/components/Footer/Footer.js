import React from "react";

const Footer = (props) => {
  const year = new Date().getFullYear();

  return (
    <footer
      role="contentinfo"
      aria-label="Footer"
      className="bottom-0  bg-[#001740]/10 text-[#001740] border-t border-[#001740]/20 backdrop-blur-sm"
    >
      <div className="max-w-7xl mx-auto px-4 py-3 flex flex-col md:flex-row items-center md:justify-end gap-3">
        {/* Copyright text (center on mobile, right on md+) */}
        <div className="w-full md:w-auto text-center md:text-right">
          <p className="text-sm opacity-90">
            Patient Appointment Booking © {year} — All Rights Reserved
          </p>
        </div>

        {/* Logo (center on mobile, right on md+) */}
        <div className="w-full md:w-auto flex items-center justify-center md:justify-end">
          <span className="font-bold text-lg">LOGO</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

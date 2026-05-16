"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useApp } from "@/context/AppContext";

const navLinks = [
  { label: "Features", href: "#features" },
  { label: "Appointment", href: "#appointment" },
  { label: "Doctors", href: "#doctors" },
  { label: "Dashboard", href: "#dashboard" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, login, logout } = useApp();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleSimulatedLogin = (role: "patient" | "doctor" = "patient") => {
    login(role === "patient" ? "patient@demo.com" : "dr.sarah@aurelia.care", role);
  };

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white/85 backdrop-blur-xl border-b border-gray-200/50 shadow-sm"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#4FD1C5] to-[#0A2540] flex items-center justify-center shadow-lg shadow-[#4FD1C5]/20 group-hover:shadow-[#4FD1C5]/30 transition-shadow">
              <span className="text-white font-bold text-lg">A</span>
            </div>
            <div>
              <span className="text-gray-900 font-semibold text-lg tracking-tight">AURELIA</span>
              <span className="text-[#4FD1C5] font-light text-xs block -mt-1 tracking-widest uppercase">CARE</span>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-gray-600 hover:text-[#0A2540] transition-colors duration-300 tracking-wide"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-4">
            {user ? (
              <div className="flex items-center gap-4">
                <div className="flex flex-col items-end">
                  <div className="flex items-center gap-3 px-4 py-2 bg-gray-50 border border-gray-200 rounded-full">
                    <div className={`w-6 h-6 rounded-full ${user.role === 'doctor' ? 'bg-[#0A2540]' : 'bg-[#4FD1C5]'} flex items-center justify-center text-white text-[10px] font-bold`}>
                      {user.name[0].toUpperCase()}
                    </div>
                    <span className="text-sm font-medium text-gray-700">{user.name}</span>
                    <span className="text-[10px] px-2 py-0.5 bg-gray-200 rounded-md text-gray-500 uppercase font-bold tracking-tighter">
                      {user.role}
                    </span>
                  </div>
                </div>
                <button
                  onClick={logout}
                  className="text-sm font-medium text-gray-400 hover:text-red-500 transition-colors"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <div className="flex bg-gray-50 p-1 rounded-full border border-gray-200">
                  <button
                    onClick={() => handleSimulatedLogin("patient")}
                    className="px-4 py-1.5 text-xs font-medium text-gray-600 hover:text-[#0A2540] transition-all"
                  >
                    Patient
                  </button>
                  <div className="w-px h-4 bg-gray-200 self-center" />
                  <button
                    onClick={() => handleSimulatedLogin("doctor")}
                    className="px-4 py-1.5 text-xs font-medium text-gray-600 hover:text-[#0A2540] transition-all"
                  >
                    Doctor
                  </button>
                </div>
                <a
                  href="#appointment"
                  className="px-5 py-2.5 text-sm font-medium text-white bg-[#0A2540] rounded-full hover:bg-[#102A43] shadow-lg shadow-[#0A2540]/20 transition-all duration-300"
                >
                  Get Started
                </a>
              </div>
            )}
          </div>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden w-10 h-10 flex items-center justify-center rounded-lg bg-gray-100 border border-gray-200 text-gray-700"
            aria-label="Toggle menu"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              {mobileOpen ? (
                <path d="M5 5L15 15M15 5L5 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              ) : (
                <>
                  <path d="M3 5H17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  <path d="M3 10H17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  <path d="M3 15H17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white/95 backdrop-blur-xl border-t border-gray-200 overflow-hidden"
          >
            <div className="px-6 py-6 space-y-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block text-gray-600 hover:text-[#0A2540] transition-colors py-2"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-4 flex flex-col gap-3">
                {user ? (
                  <button onClick={logout} className="w-full text-center px-4 py-2.5 text-sm font-medium text-red-500 bg-red-50 border border-red-100 rounded-full">
                    Logout
                  </button>
                ) : (
                  <>
                    <div className="grid grid-cols-2 gap-2">
                      <button onClick={() => handleSimulatedLogin("patient")} className="text-center px-4 py-2.5 text-sm font-medium text-gray-700 bg-gray-50 border border-gray-200 rounded-full">
                        Patient
                      </button>
                      <button onClick={() => handleSimulatedLogin("doctor")} className="text-center px-4 py-2.5 text-sm font-medium text-gray-700 bg-gray-50 border border-gray-200 rounded-full">
                        Doctor
                      </button>
                    </div>
                    <a href="#appointment" className="text-center px-4 py-2.5 text-sm font-medium text-white bg-[#0A2540] rounded-full">
                      Get Started
                    </a>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

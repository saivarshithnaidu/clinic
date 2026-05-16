"use client";

import { motion } from "framer-motion";

const partners = [
  { name: "Mayo Clinic", logo: "🏥" },
  { name: "Cleveland Clinic", logo: "⚕️" },
  { name: "Johns Hopkins", logo: "🔬" },
  { name: "BlueCross", logo: "🛡️" },
  { name: "Aetna", logo: "💎" },
  { name: "Cigna", logo: "🌿" },
];

export default function Partners() {
  return (
    <section className="py-12 bg-gray-50/50 border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="text-center md:text-left">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-1">Trusted Partners</p>
            <p className="text-sm text-gray-500">Connected with top global medical networks.</p>
          </div>
          <div className="flex flex-wrap justify-center gap-8 md:gap-12 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
            {partners.map((partner) => (
              <div key={partner.name} className="flex items-center gap-2 group cursor-default">
                <span className="text-2xl group-hover:scale-110 transition-transform">{partner.logo}</span>
                <span className="text-sm font-semibold text-gray-400 group-hover:text-gray-600 transition-colors">{partner.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

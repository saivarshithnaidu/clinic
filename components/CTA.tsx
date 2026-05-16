"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

export default function CTA() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section className="relative py-28 lg:py-36 overflow-hidden bg-gradient-to-br from-[#F0F4F8] via-white to-[#F8FAFB]">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/3 w-[600px] h-[600px] bg-[#4FD1C5]/6 blur-[150px] rounded-full" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-[#4FD1C5]/4 blur-[100px] rounded-full" />
        <div className="absolute top-0 left-0 w-[300px] h-[300px] bg-[#4FD1C5]/3 blur-[80px] rounded-full" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-8 text-center" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="space-y-8"
        >
          <span className="text-[#4FD1C5] text-sm font-medium tracking-widest uppercase block">
            Start Your Journey
          </span>

          <h2 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight">
            Healthcare Designed For{" "}
            <span className="text-gradient">The Digital Age.</span>
          </h2>

          <p className="text-lg md:text-xl text-gray-500 leading-relaxed max-w-2xl mx-auto">
            Experience modern AI powered healthcare systems with premium digital experiences designed for better patient outcomes.
          </p>

          <div className="flex flex-wrap justify-center gap-4 pt-4">
            <a
              href="#appointment"
              className="group relative px-10 py-4.5 bg-[#0A2540] text-white font-semibold rounded-full overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-[#0A2540]/25 text-lg"
            >
              <span className="relative z-10">Book Consultation</span>
              <div className="absolute inset-0 bg-gradient-to-r from-[#102A43] to-[#0A2540] opacity-0 group-hover:opacity-100 transition-opacity" />
            </a>
            <a
              href="#contact"
              className="px-10 py-4.5 text-gray-700 font-medium rounded-full border border-gray-200 bg-white hover:bg-gray-50 transition-all duration-300 shadow-sm text-lg"
            >
              Contact Clinic
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

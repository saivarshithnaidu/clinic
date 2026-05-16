"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const features = [
  {
    icon: "📱",
    title: "Book Appointments",
    description: "Schedule consultations with any specialist in seconds from your phone.",
  },
  {
    icon: "📊",
    title: "Digital Reports",
    description: "Access your lab results, prescriptions, and medical history instantly.",
  },
  {
    icon: "🤖",
    title: "AI Notifications",
    description: "Smart reminders for medications, appointments, and health checkups.",
  },
  {
    icon: "⏰",
    title: "Patient Reminders",
    description: "Never miss an appointment with intelligent push notifications.",
  },
];

export default function MobileApp() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section className="relative py-28 lg:py-36 overflow-hidden bg-gray-50/80">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-[#4FD1C5]/4 blur-[120px] rounded-full" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-[#4FD1C5] text-sm font-medium tracking-widest uppercase mb-4 block">
            Mobile Experience
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            Healthcare in{" "}
            <span className="text-gradient">Your Pocket</span>
          </h2>
          <p className="text-lg text-gray-500 leading-relaxed">
            Take control of your health anywhere, anytime with our premium mobile application.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-6"
          >
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                className="flex items-start gap-5 p-5 rounded-2xl bg-white border border-gray-100 hover:bg-[#4FD1C5]/5 hover:border-[#4FD1C5]/15 transition-all duration-300 group shadow-sm"
              >
                <span className="text-2xl">{f.icon}</span>
                <div>
                  <h4 className="text-gray-900 font-semibold mb-1 group-hover:text-[#0A2540] transition-colors">{f.title}</h4>
                  <p className="text-gray-500 text-sm">{f.description}</p>
                </div>
              </motion.div>
            ))}

            <div className="flex gap-4 pt-4">
              <button className="flex items-center gap-3 px-6 py-3.5 bg-[#0A2540] border border-gray-200 rounded-2xl hover:bg-[#102A43] transition-all duration-300 group shadow-sm">
                <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
                </svg>
                <div className="text-left">
                  <p className="text-[10px] text-gray-400">Download on the</p>
                  <p className="text-sm text-white font-semibold">App Store</p>
                </div>
              </button>
              <button className="flex items-center gap-3 px-6 py-3.5 bg-white border border-gray-200 rounded-2xl hover:bg-gray-50 transition-all duration-300 group shadow-sm">
                <svg className="w-6 h-6 text-gray-700" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M3.609 1.814L13.792 12 3.61 22.186a.997.997 0 01-.61-.92V2.734a1 1 0 01.609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.199l2.807 1.626a1 1 0 010 1.732l-2.807 1.626L15.206 12l2.492-2.492zM5.864 2.658L16.8 8.99l-2.302 2.302-8.634-8.634z" />
                </svg>
                <div className="text-left">
                  <p className="text-[10px] text-gray-400">Get it on</p>
                  <p className="text-sm text-gray-900 font-semibold">Google Play</p>
                </div>
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex justify-center"
          >
            <div className="relative">
              <div className="phone-frame w-[280px] h-[580px] bg-white relative">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[150px] h-6 bg-gray-900 rounded-b-2xl z-10" />
                <div className="h-full p-4 pt-10">
                  <div className="bg-[#0A2540]/5 rounded-3xl p-4 mb-4 border border-[#0A2540]/10">
                    <p className="text-[#0A2540] text-xs font-medium mb-1">Next Appointment</p>
                    <p className="text-gray-900 text-sm font-semibold">Today at 2:30 PM</p>
                    <p className="text-gray-500 text-xs">Dr. Sarah Mitchell · Cardiology</p>
                  </div>
                  <div className="space-y-3 mb-6">
                    <div className="flex items-center justify-between py-2 border-b border-gray-100">
                      <span className="text-gray-400 text-xs">Heart Rate</span>
                      <span className="text-gray-900 text-sm font-semibold">72 bpm</span>
                    </div>
                    <div className="flex items-center justify-between py-2 border-b border-gray-100">
                      <span className="text-gray-400 text-xs">Blood Pressure</span>
                      <span className="text-gray-900 text-sm font-semibold">120/80</span>
                    </div>
                    <div className="flex items-center justify-between py-2 border-b border-gray-100">
                      <span className="text-gray-400 text-xs">Sleep</span>
                      <span className="text-gray-900 text-sm font-semibold">7.5 hrs</span>
                    </div>
                    <div className="flex items-center justify-between py-2">
                      <span className="text-gray-400 text-xs">Steps</span>
                      <span className="text-gray-900 text-sm font-semibold">8,432</span>
                    </div>
                  </div>
                  <div className="bg-gradient-to-r from-[#4FD1C5]/10 to-transparent rounded-2xl p-4 border border-[#4FD1C5]/20">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="w-2 h-2 bg-[#4FD1C5] rounded-full animate-pulse" />
                      <span className="text-[#0A2540] text-xs font-medium">AI Health Insight</span>
                    </div>
                    <p className="text-gray-600 text-xs leading-relaxed">
                      Your vitals look great! Remember to stay hydrated and maintain your evening walk routine.
                    </p>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-[#4FD1C5]/10 rounded-full blur-2xl" />
              <div className="absolute -top-4 -left-4 w-20 h-20 bg-[#4FD1C5]/10 rounded-full blur-2xl" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

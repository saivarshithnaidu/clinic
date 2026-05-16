"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const stats = [
  { value: "50,000+", label: "Patients Treated" },
  { value: "98.5%", label: "Satisfaction Rate" },
  { value: "200+", label: "Expert Doctors" },
  { value: "15+", label: "Years Experience" },
];

const testimonials = [
  {
    text: "The AI-powered appointment system is incredible. I booked a cardiology consultation in under 30 seconds and the doctor was incredibly knowledgeable. Truly premium healthcare.",
    name: "Jennifer Adams",
    role: "Patient, Cardiology",
    rating: 5,
    initials: "JA",
  },
  {
    text: "Aurelia Care transformed how I manage my clinic. The digital dashboard, automated follow-ups, and AI assistant have reduced my administrative work by 60%. Absolute game-changer.",
    name: "Dr. Robert Kim",
    role: "Clinic Director",
    rating: 5,
    initials: "RK",
  },
  {
    text: "As someone who travels frequently, the online consultation feature is a lifesaver. I can see my doctor from anywhere, get prescriptions digitally, and track my health on the dashboard.",
    name: "Sophia Martinez",
    role: "Patient, Neurology",
    rating: 5,
    initials: "SM",
  },
];

const certifications = [
  "HIPAA Compliant",
  "FDA Approved",
  "ISO 27001",
  "JC Accredited",
];

export default function Testimonials() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section className="relative py-28 lg:py-36 overflow-hidden bg-white">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/4 w-[500px] h-[500px] bg-[#4FD1C5]/4 blur-[120px] rounded-full" />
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
            Trust & Testimonials
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            Loved by{" "}
            <span className="text-gradient">Patients Worldwide</span>
          </h2>
          <p className="text-lg text-gray-500 leading-relaxed">
            Join thousands of patients who trust Aurelia Care for their healthcare journey.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.1 * i }}
              className="bg-white rounded-2xl p-6 text-center border border-gray-100 shadow-sm hover:shadow-lg hover:shadow-gray-200/50 transition-all duration-500"
            >
              <p className="text-3xl lg:text-4xl font-bold text-gradient mb-1">{stat.value}</p>
              <p className="text-sm text-gray-500">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + i * 0.1 }}
              className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm hover:shadow-xl hover:shadow-gray-200/50 transition-all duration-500"
            >
              <div className="flex items-center gap-1 mb-5">
                {[...Array(t.rating)].map((_, i) => (
                  <svg key={i} className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-gray-600 text-sm leading-relaxed mb-6">&quot;{t.text}&quot;</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#4FD1C5]/20 to-[#0A2540]/10 border border-gray-200 flex items-center justify-center text-gray-700 text-xs font-semibold">
                  {t.initials}
                </div>
                <div>
                  <p className="text-gray-900 text-sm font-medium">{t.name}</p>
                  <p className="text-gray-400 text-xs">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          {certifications.map((cert) => (
            <div
              key={cert}
              className="px-5 py-3 rounded-full bg-gray-50 border border-gray-200 text-gray-500 text-sm font-medium hover:bg-[#4FD1C5]/5 hover:border-[#4FD1C5]/20 hover:text-[#0A2540] transition-all duration-300"
            >
              {cert}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import Image from "next/image";

const FloatingOrb = ({ className, delay = 0 }: { className?: string; delay?: number }) => (
  <motion.div
    className={`absolute rounded-full ${className}`}
    initial={{ opacity: 0 }}
    animate={{ opacity: [0.15, 0.3, 0.15] }}
    transition={{ duration: 4, delay, repeat: Infinity, ease: "easeInOut" }}
  />
);

const FloatingCard = ({
  icon,
  label,
  value,
  className,
  delay = 0,
}: {
  icon: string;
  label: string;
  value: string;
  className?: string;
  delay?: number;
}) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8, delay }}
    className="bg-white/90 backdrop-blur-xl rounded-2xl px-5 py-4 flex items-center gap-4 shadow-xl shadow-black/5 border border-gray-100"
  >
    <div className="w-12 h-12 rounded-xl bg-[#4FD1C5]/10 border border-[#4FD1C5]/20 flex items-center justify-center text-2xl">
      {icon}
    </div>
    <div>
      <p className="text-xs text-gray-400 tracking-wide">{label}</p>
      <p className="text-sm font-semibold text-gray-900">{value}</p>
    </div>
  </motion.div>
);

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-content > *", {
        y: 60,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power4.out",
      });

      gsap.from(".hero-image", {
        scale: 0.9,
        opacity: 0,
        duration: 1.5,
        delay: 0.5,
        ease: "power2.out",
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative min-h-screen hero-gradient flex items-center overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <FloatingOrb className="w-[600px] h-[600px] bg-[#4FD1C5]/10 blur-[120px] -top-40 -right-40" />
        <FloatingOrb className="w-[400px] h-[400px] bg-[#4FD1C5]/15 blur-[100px] -bottom-20 -left-20" delay={1} />
        <FloatingOrb className="w-[300px] h-[300px] bg-gray-200/30 blur-[80px] top-1/3 left-1/2" delay={2} />

        {[...Array(25)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-0.5 h-0.5 bg-gray-300/40 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{ opacity: [0, 0.4, 0], scale: [0, 1, 0] }}
            transition={{
              duration: 2 + Math.random() * 3,
              repeat: Infinity,
              delay: Math.random() * 3,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pt-32 pb-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8 hero-content">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#4FD1C5]/10 border border-[#4FD1C5]/20 rounded-full">
              <span className="w-2 h-2 bg-[#4FD1C5] rounded-full animate-pulse" />
              <span className="text-xs text-[#0A2540] font-medium tracking-wider uppercase">
                AI Powered Healthcare Platform
              </span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] tracking-tight">
              <span className="text-gray-900">AI Powered Healthcare </span>
              <span className="text-gradient">For Modern Patients.</span>
            </h1>

            <p className="text-lg md:text-xl text-gray-500 leading-relaxed max-w-xl">
              Premium digital healthcare experiences designed for faster, smarter and more connected patient care.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="#appointment"
                className="group relative px-8 py-4 bg-[#0A2540] text-white font-semibold rounded-full overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-[#0A2540]/25"
              >
                <span className="relative z-10">Book Appointment</span>
                <div className="absolute inset-0 bg-gradient-to-r from-[#102A43] to-[#0A2540] opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
              <a
                href="#ai-assistant"
                className="group px-8 py-4 text-gray-700 font-medium rounded-full border border-gray-200 bg-white hover:bg-gray-50 transition-all duration-300 shadow-sm"
              >
                <span className="flex items-center gap-2">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M8 12H8.01M12 12H12.01M16 12H16.01M21 12C21 16.9706 16.9706 21 12 21C10.4602 21 8.99368 20.6565 7.68622 20.0311L3 21L4.13581 16.6342C3.4184 15.4509 3 14.0725 3 12.5C3 7.52944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  Talk To AI Assistant
                </span>
              </a>
            </div>

            <div className="flex items-center gap-6 pt-4">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className={`w-10 h-10 rounded-full border-2 border-white bg-gradient-to-br ${
                      ["from-[#4FD1C5] to-[#3bb8ad]", "from-[#0A2540] to-[#102A43]", "from-[#4FD1C5]/80 to-[#0A2540]", "from-[#102A43] to-[#0A2540]"
                      ][i - 1]
                    } flex items-center justify-center text-white text-xs font-bold overflow-hidden`}
                  >
                    <Image
                      src={`/doctor_${["sarah_mitchell", "james_chen", "emma_williams", "michael_torres"][i - 1]}_177891${[1115720, 1140449, 1179080, 1203718][i - 1]}.png`}
                      alt="Doctor"
                      width={40}
                      height={40}
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
              <div>
                <p className="text-gray-900 font-semibold text-sm">4,000+ <span className="text-gray-400 font-normal">Happy Patients</span></p>
                <div className="flex items-center gap-1 mt-0.5">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-3.5 h-3.5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                  <span className="text-gray-400 text-xs ml-1">4.9/5</span>
                </div>
              </div>
            </div>
          </div>

          <div className="relative hidden lg:block hero-image">
            <div className="relative w-full aspect-[4/5] max-w-lg mx-auto">
              <div className="absolute inset-0 rounded-[2.5rem] overflow-hidden border border-gray-200 shadow-2xl">
                <Image
                  src="/hero_healthcare_ai_1778911094760.png"
                  alt="Aurelia Care Premium Healthcare"
                  fill
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <div className="glass backdrop-blur-xl rounded-2xl p-6 border border-white/20">
                    <h3 className="text-white text-xl font-semibold mb-1">Aurelia AI Ecosystem</h3>
                    <p className="text-white/70 text-sm">Experience the future of medical technology.</p>
                  </div>
                </div>
              </div>

              <FloatingCard
                icon="📋"
                label="Next Available"
                value="Today, 2:30 PM"
                className="absolute -top-4 -right-8 z-20"
                delay={1.2}
              />
              <FloatingCard
                icon="🩺"
                label="AI Diagnosis"
                value="95% Accuracy"
                className="absolute bottom-24 -left-12 z-20"
                delay={1.4}
              />
              <FloatingCard
                icon="⭐"
                label="Patient Rating"
                value="4.9 / 5.0"
                className="absolute -bottom-4 right-0 z-20"
                delay={1.6}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

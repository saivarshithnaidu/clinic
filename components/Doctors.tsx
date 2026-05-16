"use client";

import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const doctors = [
  {
    name: "Dr. Sarah Mitchell",
    specialty: "Cardiology",
    experience: "15 years",
    rating: 4.9,
    patients: 2840,
    image: "/doctor_sarah_mitchell_1778911115720.png",
    initials: "SM",
    education: "Harvard Medical School",
  },
  {
    name: "Dr. James Chen",
    specialty: "Neurology",
    experience: "12 years",
    rating: 4.8,
    patients: 1930,
    image: "/doctor_james_chen_1778911140449.png",
    initials: "JC",
    education: "Stanford University",
  },
  {
    name: "Dr. Emma Williams",
    specialty: "Pediatrics",
    experience: "18 years",
    rating: 4.9,
    patients: 3210,
    image: "/doctor_emma_williams_1778911179080.png",
    initials: "EW",
    education: "Johns Hopkins University",
  },
  {
    name: "Dr. Michael Torres",
    specialty: "Dermatology",
    experience: "10 years",
    rating: 4.7,
    patients: 2150,
    image: "/doctor_michael_torres_1778911203718.png",
    initials: "MT",
    education: "UCSF School of Medicine",
  },
];

function DoctorCard({ doctor, index }: { doctor: typeof doctors[0]; index: number }) {
  return (
    <div className="doctor-card group opacity-0">
      <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm hover:shadow-xl hover:shadow-gray-200/50 transition-all duration-500 h-full flex flex-col">
        <div className="relative mb-6">
          <div className="w-full aspect-[4/5] rounded-2xl bg-gray-100 flex items-center justify-center overflow-hidden relative">
            <Image
              src={doctor.image}
              alt={doctor.name}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
          </div>
          <div className="absolute top-4 right-4 px-3 py-1.5 bg-white/90 backdrop-blur-md rounded-full border border-gray-100 shadow-sm">
            <div className="flex items-center gap-1">
              <svg className="w-3.5 h-3.5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              <span className="text-gray-700 text-xs font-medium">{doctor.rating}</span>
            </div>
          </div>
        </div>

        <div className="flex-1">
          <h3 className="text-xl font-semibold text-gray-900 mb-1 group-hover:text-[#0A2540] transition-colors">
            {doctor.name}
          </h3>
          <div className="flex items-center gap-2 mb-3">
            <span className="text-[#0A2540] text-sm font-medium">{doctor.specialty}</span>
            <span className="text-gray-300">·</span>
            <span className="text-gray-500 text-sm">{doctor.experience}</span>
          </div>
          <p className="text-gray-400 text-xs mb-5">
            {doctor.patients.toLocaleString()} successful consultations
          </p>
        </div>

        <button className="w-full py-3 bg-[#0A2540] text-white font-medium rounded-2xl hover:bg-[#102A43] transition-all duration-300 text-sm shadow-sm">
          Book Consultation
        </button>
      </div>
    </div>
  );
}

export default function Doctors() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(".doctor-card", {
        opacity: 1,
        y: 0,
        stagger: 0.2,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="doctors" ref={sectionRef} className="relative py-28 lg:py-36 overflow-hidden bg-white">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#4FD1C5]/3 blur-[150px] rounded-full" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[#4FD1C5] text-sm font-medium tracking-widest uppercase mb-4 block">
            Our Specialists
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            Meet Our{" "}
            <span className="text-gradient">Expert Doctors</span>
          </h2>
          <p className="text-lg text-gray-500 leading-relaxed">
            World-class specialists dedicated to providing you with the highest standard of care.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {doctors.map((doctor, index) => (
            <DoctorCard key={doctor.name} doctor={doctor} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

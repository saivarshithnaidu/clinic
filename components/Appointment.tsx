"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { useApp } from "@/context/AppContext";

const specialties = [
  "General Medicine", "Cardiology", "Dermatology", "Pediatrics",
  "Neurology", "Orthopedics", "Psychiatry", "Ophthalmology",
];

const doctors = [
  { name: "Dr. Sarah Mitchell", specialty: "Cardiology", rating: 4.9, patients: 2840, available: true },
  { name: "Dr. James Chen", specialty: "Neurology", rating: 4.8, patients: 1930, available: true },
  { name: "Dr. Emma Williams", specialty: "Pediatrics", rating: 4.9, patients: 3210, available: false },
  { name: "Dr. Michael Torres", specialty: "Dermatology", rating: 4.7, patients: 2150, available: true },
];

function TimeSlot({ time, available, selected, onClick }: { time: string; available: boolean; selected: boolean; onClick: () => void }) {
  return (
    <button
      disabled={!available}
      onClick={onClick}
      className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 ${
        selected
          ? "bg-[#0A2540] text-white shadow-lg shadow-[#0A2540]/20"
          : available
          ? "bg-gray-50 border border-gray-200 text-gray-700 hover:bg-[#4FD1C5]/10 hover:border-[#4FD1C5]/30 hover:text-[#0A2540]"
          : "bg-gray-50/50 border border-gray-100 text-gray-300 cursor-not-allowed line-through"
      }`}
    >
      {time}
    </button>
  );
}

export default function Appointment() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  const { user, bookAppointment } = useApp();
  
  const [selectedSpecialty, setSelectedSpecialty] = useState("Cardiology");
  const [selectedDoctor, setSelectedDoctor] = useState(doctors[0]);
  const [selectedTime, setSelectedTime] = useState("10:00 AM");
  const [isBooked, setIsBooked] = useState(false);

  const handleBooking = () => {
    if (!user) {
      alert("Please Sign In first to book an appointment.");
      return;
    }
    
    bookAppointment({
      doctorName: selectedDoctor.name,
      specialty: selectedSpecialty,
      date: "May 16, 2026",
      time: selectedTime,
      type: "In-Clinic",
    });
    
    setIsBooked(true);
    setTimeout(() => setIsBooked(false), 3000);
  };

  return (
    <section id="appointment" className="relative py-28 lg:py-36 overflow-hidden bg-white">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#4FD1C5]/4 blur-[120px] rounded-full" />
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
            Smart Appointment System
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            Book Your{" "}
            <span className="text-gradient">Consultation</span> in Seconds
          </h2>
          <p className="text-lg text-gray-500 leading-relaxed">
            AI-powered scheduling that matches you with the right specialist at your preferred time.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-3 space-y-6"
          >
            <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">Select Specialty</h3>
              <div className="flex flex-wrap gap-2">
                {specialties.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSelectedSpecialty(s)}
                    className={`px-4 py-2.5 text-sm rounded-full border transition-all duration-300 ${
                      selectedSpecialty === s
                        ? "bg-[#4FD1C5] border-[#4FD1C5] text-white"
                        : "border-gray-200 text-gray-600 hover:bg-[#4FD1C5]/10 hover:border-[#4FD1C5]/30 hover:text-[#0A2540]"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">Available Doctors</h3>
              <div className="space-y-3">
                {doctors.map((doc) => (
                  <div
                    key={doc.name}
                    onClick={() => doc.available && setSelectedDoctor(doc)}
                    className={`flex items-center justify-between p-4 rounded-2xl border transition-all duration-300 cursor-pointer group ${
                      selectedDoctor.name === doc.name
                        ? "bg-[#4FD1C5]/5 border-[#4FD1C5]/30"
                        : "bg-gray-50 border-gray-100 hover:border-[#4FD1C5]/20"
                    } ${!doc.available ? "opacity-50 cursor-not-allowed" : ""}`}
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#4FD1C5]/20 to-[#0A2540]/10 border border-gray-200 flex items-center justify-center text-gray-700 font-semibold text-sm">
                        {doc.name.split(" ")[1][0]}
                      </div>
                      <div>
                        <p className="text-gray-900 font-medium text-sm group-hover:text-[#0A2540] transition-colors">{doc.name}</p>
                        <p className="text-gray-400 text-xs">{doc.specialty} · {doc.patients.toLocaleString()} patients</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-1 text-yellow-400">
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                        <span className="text-gray-500 text-xs">{doc.rating}</span>
                      </div>
                      {doc.available ? (
                        <span className="w-2 h-2 bg-[#4FD1C5] rounded-full" />
                      ) : (
                        <span className="w-2 h-2 bg-gray-300 rounded-full" />
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-gray-900">Select Time</h3>
                <div className="flex items-center gap-2 text-gray-400 text-sm">
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
                  </svg>
                  May 16, 2026
                </div>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {["9:00 AM", "9:30 AM", "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM", "1:00 PM", "1:30 PM", "2:00 PM", "2:30 PM", "3:00 PM", "3:30 PM"].map(
                  (time) => (
                    <TimeSlot
                      key={time}
                      time={time}
                      available={!["10:30 AM", "1:30 PM", "11:00 AM"].includes(time)}
                      selected={selectedTime === time}
                      onClick={() => setSelectedTime(time)}
                    />
                  )
                )}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-2"
          >
            <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm sticky top-28">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">Appointment Summary</h3>
              <div className="space-y-4 mb-8">
                <div className="flex items-center justify-between py-3 border-b border-gray-100">
                  <span className="text-gray-400 text-sm">Specialty</span>
                  <span className="text-gray-900 text-sm font-medium">{selectedSpecialty}</span>
                </div>
                <div className="flex items-center justify-between py-3 border-b border-gray-100">
                  <span className="text-gray-400 text-sm">Doctor</span>
                  <span className="text-gray-900 text-sm font-medium">{selectedDoctor.name}</span>
                </div>
                <div className="flex items-center justify-between py-3 border-b border-gray-100">
                  <span className="text-gray-400 text-sm">Date</span>
                  <span className="text-gray-900 text-sm font-medium">May 16, 2026</span>
                </div>
                <div className="flex items-center justify-between py-3 border-b border-gray-100">
                  <span className="text-gray-400 text-sm">Time</span>
                  <span className="text-gray-900 text-sm font-medium">{selectedTime}</span>
                </div>
                <div className="flex items-center justify-between py-3">
                  <span className="text-gray-400 text-sm">Type</span>
                  <div className="flex gap-2">
                    <span className="px-3 py-1 text-xs bg-[#4FD1C5]/10 text-[#0A2540] rounded-full border border-[#4FD1C5]/20">In-Clinic</span>
                    <span className="px-3 py-1 text-xs bg-gray-50 text-gray-500 rounded-full border border-gray-200">Video</span>
                  </div>
                </div>
              </div>
              <button
                onClick={handleBooking}
                disabled={isBooked}
                className={`w-full py-4 font-semibold rounded-2xl transition-all duration-300 shadow-lg ${
                  isBooked
                    ? "bg-[#4FD1C5] text-white"
                    : "bg-[#0A2540] text-white hover:bg-[#102A43] shadow-[#0A2540]/20"
                }`}
              >
                {isBooked ? "Appointment Confirmed!" : "Confirm Booking"}
              </button>
              <p className="text-center text-gray-400 text-xs mt-4">
                Free cancellation up to 2 hours before appointment
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

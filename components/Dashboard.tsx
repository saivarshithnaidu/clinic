"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { useApp } from "@/context/AppContext";

export default function Dashboard() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  const { user, appointments, records, cancelAppointment, addRecord } = useApp();
  const [isUploading, setIsUploading] = useState(false);

  const isDoctor = user?.role === "doctor";

  const patientMetrics = [
    { value: appointments.length.toString(), label: "Upcoming Appointments", icon: "📅", change: "Real-time" },
    { value: "3", label: "Active Prescriptions", icon: "💊", change: "Demo data" },
    { value: records.length.toString(), label: "Medical Records", icon: "🔬", change: "Real-time" },
    { value: "95%", label: "Health Score", icon: "❤️", change: "Excellent" },
  ];

  const doctorMetrics = [
    { value: "12", label: "Patients Today", icon: "👥", change: "Busy day" },
    { value: appointments.length.toString(), label: "New Requests", icon: "📩", change: "Real-time" },
    { value: "4.9", label: "Avg Rating", icon: "⭐", change: "Top 1%" },
    { value: "158", label: "Total Consults", icon: "📈", change: "This month" },
  ];

  const metrics = isDoctor ? doctorMetrics : patientMetrics;

  const reminders = [
    { text: "Take Lisinopril 10mg", time: "8:00 AM", done: true },
    { text: "Blood pressure check", time: "9:00 AM", done: true },
    { text: "Take Metformin 500mg", time: "1:00 PM", done: false },
    { text: "Evening walk 30 min", time: "6:00 PM", done: false },
  ];

  const handleMockUpload = () => {
    setIsUploading(true);
    setTimeout(() => {
      addRecord({
        type: "Report",
        title: "Blood Analysis Result",
        date: new Date().toLocaleDateString(),
        doctor: "Dr. Sarah Mitchell",
        details: "All parameters within normal range. Vitamin D levels slightly low.",
      });
      setIsUploading(false);
    }, 2000);
  };

  if (!user) {
    return (
      <section id="dashboard" className="relative py-28 lg:py-36 overflow-hidden bg-gray-50/80">
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Patient Dashboard</h2>
          <p className="text-gray-500 mb-8 text-lg">Please Sign In to view your health records and appointments.</p>
          <a href="#header" className="px-8 py-4 bg-[#0A2540] text-white rounded-full font-semibold">Sign In Now</a>
        </div>
      </section>
    );
  }

  return (
    <section id="dashboard" className="relative py-28 lg:py-36 overflow-hidden bg-gray-50/80">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/3 w-[500px] h-[500px] bg-[#4FD1C5]/5 blur-[120px] rounded-full" />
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
            {isDoctor ? "Provider Portal" : "Patient Dashboard"}
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            Welcome back,{" "}
            <span className="text-gradient">{user.name}</span>
          </h2>
          <p className="text-lg text-gray-500 leading-relaxed">
            {isDoctor 
              ? "Manage your appointments, patient records, and clinic performance."
              : "Your personalized healthcare overview. All data is saved securely in your browser."}
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-4 gap-6 mb-8">
          {metrics.map((metric, i) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 * i }}
              className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-lg hover:shadow-gray-200/50 transition-all duration-500"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-2xl">{metric.icon}</span>
                <span className="text-xs text-gray-400">{metric.change}</span>
              </div>
              <p className="text-3xl font-bold text-gray-900 mb-1">{metric.value}</p>
              <p className="text-sm text-gray-500">{metric.label}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="space-y-6"
          >
            <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-gray-900">
                  {isDoctor ? "Today's Schedule" : "Upcoming Appointments"}
                </h3>
                <span className="text-xs text-gray-400">{appointments.length} active</span>
              </div>
              <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2 scrollbar-hide">
                {appointments.length > 0 ? (
                  appointments.map((apt) => (
                    <div key={apt.id} className="flex items-center justify-between p-4 rounded-2xl bg-gray-50 border border-gray-100">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#4FD1C5]/20 to-[#0A2540]/10 border border-gray-200 flex items-center justify-center text-gray-700 font-semibold text-xs">
                          {isDoctor ? "P" : apt.doctorName.split(" ")[1][0]}
                        </div>
                        <div>
                          <p className="text-gray-900 text-sm font-medium">{isDoctor ? "Patient John Doe" : apt.doctorName}</p>
                          <p className="text-gray-400 text-xs">{apt.specialty} · {apt.date} at {apt.time}</p>
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-2">
                        <span className="px-3 py-1 text-xs rounded-full bg-[#4FD1C5]/10 text-[#0A2540] border border-[#4FD1C5]/20">
                          {apt.status}
                        </span>
                        {!isDoctor && (
                          <button
                            onClick={() => cancelAppointment(apt.id)}
                            className="text-[10px] text-red-400 hover:text-red-600 transition-colors"
                          >
                            Cancel
                          </button>
                        )}
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="py-12 text-center">
                    <p className="text-gray-400 text-sm">No {isDoctor ? "scheduled" : "upcoming"} appointments.</p>
                    {!isDoctor && <a href="#appointment" className="text-[#4FD1C5] text-xs font-medium mt-2 inline-block">Book one now</a>}
                  </div>
                )}
              </div>
            </div>

            {!isDoctor && (
              <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-semibold text-gray-900">Medical Records</h3>
                  <button
                    onClick={handleMockUpload}
                    disabled={isUploading}
                    className="px-4 py-2 bg-[#4FD1C5]/10 text-[#0A2540] text-xs font-medium rounded-full border border-[#4FD1C5]/20 hover:bg-[#4FD1C5]/20 transition-all"
                  >
                    {isUploading ? "Uploading..." : "+ Upload Mock Report"}
                  </button>
                </div>
                <div className="space-y-3 max-h-[300px] overflow-y-auto pr-2 scrollbar-hide">
                  {records.length > 0 ? (
                    records.map((record) => (
                      <div key={record.id} className="flex items-center justify-between p-4 rounded-2xl bg-gray-50 border border-gray-100 group hover:border-[#4FD1C5]/30 transition-all">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-white border border-gray-100 flex items-center justify-center text-xl">
                            {record.type === "Report" ? "🔬" : "💊"}
                          </div>
                          <div>
                            <p className="text-gray-900 text-sm font-medium group-hover:text-[#0A2540]">{record.title}</p>
                            <p className="text-gray-400 text-xs">{record.doctor} · {record.date}</p>
                          </div>
                        </div>
                        <button className="p-2 rounded-lg hover:bg-white transition-all text-gray-400 hover:text-[#4FD1C5]">
                          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a2 2 0 002 2h12a2 2 0 002-2v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                          </svg>
                        </button>
                      </div>
                    ))
                  ) : (
                    <div className="py-12 text-center">
                      <p className="text-gray-400 text-sm">No records found.</p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm flex flex-col"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">
                {isDoctor ? "Clinical Tasks" : "Today's Reminders"}
              </h3>
              <span className="text-xs text-gray-400">{reminders.filter((r) => r.done).length}/{reminders.length} done</span>
            </div>
            <div className="space-y-3 mb-8">
              {reminders.map((r) => (
                <div key={r.text} className="flex items-center gap-4 p-3 rounded-2xl bg-gray-50 border border-gray-100">
                  <div
                    className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-all ${
                      r.done ? "bg-[#4FD1C5] border-[#4FD1C5]" : "border-gray-300"
                    }`}
                  >
                    {r.done && (
                      <svg className="w-3.5 h-3.5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                        <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    )}
                  </div>
                  <div className="flex-1">
                    <p className={`text-sm ${r.done ? "text-gray-400 line-through" : "text-gray-900"}`}>{r.text}</p>
                    <p className="text-xs text-gray-400">{r.time}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-auto pt-6 border-t border-gray-100">
              <h4 className="text-sm font-semibold text-gray-900 mb-4">
                {isDoctor ? "Practice Performance" : "Quick Health Tips"}
              </h4>
              <div className="bg-gradient-to-br from-[#4FD1C5]/5 to-[#0A2540]/5 p-4 rounded-2xl border border-[#4FD1C5]/10">
                <p className="text-xs text-gray-600 leading-relaxed">
                  {isDoctor 
                    ? "Your patient satisfaction is up 12% this month. You have 3 pending surgery reviews for next week."
                    : "Based on your recent reports, it is recommended to increase your Vitamin D intake and maintain a consistent sleep schedule."}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

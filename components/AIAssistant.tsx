"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";

const quickActions = [
  "Book an appointment",
  "Check symptoms",
  "Medicine reminders",
  "View my reports",
  "Talk to a doctor",
  "Prescription refill",
];

const initialMessages = [
  { role: "ai", text: "Hello! I'm Aurelia AI, your personal healthcare assistant. How can I help you today?" },
];

export default function AIAssistant() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  const [messages, setMessages] = useState(initialMessages);
  const [input, setInput] = useState("");

  // Load chat history from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("aurelia_chat_history");
    if (saved) {
      setMessages(JSON.parse(saved));
    }
  }, []);

  // Save chat history to localStorage
  useEffect(() => {
    if (messages.length > 1) {
      localStorage.setItem("aurelia_chat_history", JSON.stringify(messages));
    }
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;
    const newMessages = [...messages, { role: "user", text: input }];
    setMessages(newMessages);
    setInput("");
    
    // Simulate AI response
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          role: "ai",
          text: `I've received your request about "${input}". I'm analyzing your health data and will provide a personalized recommendation shortly. Would you like to book a consultation with a specialist in the meantime?`,
        },
      ]);
    }, 1500);
  };

  const clearChat = () => {
    setMessages(initialMessages);
    localStorage.removeItem("aurelia_chat_history");
  };

  return (
    <section id="ai-assistant" className="relative py-28 lg:py-36 overflow-hidden bg-gray-50/80">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/3 left-0 w-[400px] h-[400px] bg-[#4FD1C5]/5 blur-[120px] rounded-full" />
        <div className="absolute bottom-1/3 right-0 w-[300px] h-[300px] bg-[#4FD1C5]/3 blur-[100px] rounded-full" />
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
            AI Patient Assistant
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            Meet Your{" "}
            <span className="text-gradient">AI Healthcare Assistant</span>
          </h2>
          <p className="text-lg text-gray-500 leading-relaxed">
            Intelligent conversations, instant answers, and personalized healthcare guidance available 24/7.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto grid lg:grid-cols-5 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-2 space-y-4"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-gray-900 text-sm font-medium">Quick Actions</h3>
              <button onClick={clearChat} className="text-[10px] text-gray-400 hover:text-red-500 transition-colors">Clear History</button>
            </div>
            {quickActions.map((action) => (
              <button
                key={action}
                onClick={() => setInput(action)}
                className="w-full text-left px-5 py-3.5 rounded-2xl bg-white border border-gray-100 text-gray-600 hover:text-[#0A2540] hover:bg-[#4FD1C5]/5 hover:border-[#4FD1C5]/20 transition-all duration-300 text-sm shadow-sm"
              >
                {action}
              </button>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-3"
          >
            <div className="bg-white rounded-3xl overflow-hidden flex flex-col h-[500px] border border-gray-100 shadow-sm">
              <div className="px-6 py-4 border-b border-gray-100 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#4FD1C5] to-[#0A2540] flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
                  </svg>
                </div>
                <div>
                  <p className="text-gray-900 font-medium text-sm">Aurelia AI</p>
                  <p className="text-[#4FD1C5] text-xs flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-[#4FD1C5] rounded-full animate-pulse" />
                    Online
                  </p>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-4 scrollbar-hide">
                {messages.map((msg, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[85%] p-4 rounded-2xl text-sm leading-relaxed ${
                        msg.role === "user"
                          ? "bg-[#0A2540] text-white"
                          : "bg-gray-50 border border-gray-100 text-gray-700"
                      }`}
                    >
                      {msg.text}
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="px-6 py-4 border-t border-gray-100">
                <div className="flex gap-3">
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSend()}
                    placeholder="Type your message..."
                    className="flex-1 bg-gray-50 border border-gray-200 rounded-2xl px-5 py-3 text-gray-900 text-sm placeholder:text-gray-400 focus:outline-none focus:border-[#4FD1C5]/40 focus:bg-white transition-all"
                  />
                  <button
                    onClick={handleSend}
                    className="w-12 h-12 bg-[#0A2540] text-white rounded-2xl flex items-center justify-center hover:bg-[#102A43] transition-all shadow-lg shadow-[#0A2540]/20"
                  >
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

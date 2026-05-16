"use client";

const footerLinks = {
  Services: ["AI Diagnostics", "Online Consultations", "Digital Prescriptions", "Patient Dashboard", "Lab Reports", "Health Monitoring"],
  Doctors: ["Find a Doctor", "Specialties", "Book Appointment", "Video Consult", "Second Opinion", "Health Checkup"],
  "Quick Links": ["About Us", "Careers", "Blog", "Press Kit", "Privacy Policy", "Terms of Service"],
};

export default function Footer() {
  return (
    <footer id="contact" className="relative border-t border-gray-100 bg-gray-50/50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="py-20">
          <div className="grid lg:grid-cols-4 gap-12">
            <div className="lg:col-span-1">
              <a href="#" className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#4FD1C5] to-[#0A2540] flex items-center justify-center shadow-lg shadow-[#4FD1C5]/20">
                  <span className="text-white font-bold text-lg">A</span>
                </div>
                <div>
                  <span className="text-gray-900 font-semibold text-lg tracking-tight">AURELIA</span>
                  <span className="text-[#4FD1C5] font-light text-xs block -mt-1 tracking-widest uppercase">CARE</span>
                </div>
              </a>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                We build AI powered healthcare systems and digital clinic experiences for modern medical businesses.
              </p>
              <div className="flex gap-3">
                {["Twitter", "LinkedIn", "Instagram", "YouTube"].map((social) => (
                  <a
                    key={social}
                    href="#"
                    className="w-10 h-10 rounded-xl bg-white border border-gray-200 flex items-center justify-center text-gray-400 hover:text-[#0A2540] hover:bg-[#4FD1C5]/5 hover:border-[#4FD1C5]/20 transition-all duration-300 shadow-sm"
                    aria-label={social}
                  >
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2z" />
                    </svg>
                  </a>
                ))}
              </div>
            </div>

            {Object.entries(footerLinks).map(([title, links]) => (
              <div key={title}>
                <h4 className="text-gray-900 font-semibold text-sm mb-6 tracking-wide">{title}</h4>
                <ul className="space-y-3">
                  {links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="text-gray-400 text-sm hover:text-[#0A2540] transition-colors duration-300"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="py-8 border-t border-gray-100 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-400 text-sm">
            © 2026 AURELIA CARE. All rights reserved.
          </p>
          <div className="flex items-center gap-2 text-gray-400 text-sm">
            <span>clinics.growxlabs.tech</span>
            <span className="w-1 h-1 bg-gray-300 rounded-full" />
            <span>Premium Healthcare Platform</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

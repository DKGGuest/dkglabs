import React from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, MessageCircle, Building2, ExternalLink } from "lucide-react";

const ContactInfoSection = () => {
  return (
    <div className="w-full max-w-7xl mx-auto flex flex-col lg:flex-row justify-center items-stretch mt-12 px-4 gap-10 pb-14">
      <motion.div
        initial={{ opacity: 0, x: -60 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="lg:w-1/2 w-full flex flex-col rounded-xl border border-blue-500/30 shadow-[0_8px_24px_rgba(59,130,246,0.16)] hover:shadow-[0_14px_34px_rgba(59,130,246,0.28)] transition-all duration-300 overflow-hidden bg-gray-900/60"
      >
        <div className="flex-1 min-h-[320px]">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3504.264536016029!2d77.0644846754982!3d28.56181807570351!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d04c0827451cd%3A0xdd5c02a5efb3fcb8!2sDKG%20Labs%20Pvt.%20Ltd.!5e0!3m2!1sen!2sin!4v1749468044006!5m2!1sen!2sin"
            width="100%"
            height="100%"
            style={{ border: 0, minHeight: "320px" }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Google Maps - DKG Labs Pvt. Ltd."
          ></iframe>
        </div>
        <a
          href="https://www.google.com/maps/search/?api=1&query=DKG+Labs+Pvt.+Ltd.+D-21+Corporate+Park+New+Delhi+110077"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 py-3 px-4 bg-purple-600/20 hover:bg-purple-600/40 text-purple-200 font-medium transition"
        >
          <MapPin className="w-4 h-4 text-purple-400" />
          <span>Open Office Location in Google Maps</span>
          <ExternalLink className="w-4 h-4" />
        </a>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 60 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="lg:w-1/2 w-full space-y-6 bg-gray-900/50 border border-blue-500/30 shadow-[0_8px_24px_rgba(59,130,246,0.16)] hover:shadow-[0_14px_34px_rgba(59,130,246,0.28)] transition-all duration-300 rounded-xl p-6"
      >
        <h2 className="text-3xl font-bold text-center text-gradient">Contact Info</h2>

        <div className="space-y-4">
          <div className="flex items-start gap-3">
            <Building2 className="w-5 h-5 text-purple-400 mt-1 shrink-0" />
            <div>
              <p className="text-xs uppercase tracking-wider text-gray-400">Company</p>
              <p className="text-lg font-semibold text-white">DKG Labs Pvt. Ltd.</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <MapPin className="w-5 h-5 text-green-400 mt-1 shrink-0" />
            <div>
              <p className="text-xs uppercase tracking-wider text-gray-400">Office Address</p>
              <a
                href="https://www.google.com/maps/search/?api=1&query=DKG+Labs+Pvt.+Ltd.+D-21+Corporate+Park+New+Delhi+110077"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sky-400 hover:underline inline-flex items-center gap-1"
              >
                <span>201C/6, D–21 Corporate Park, New Delhi – 110077</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" />
              </a>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Phone className="w-5 h-5 text-sky-400 mt-1 shrink-0" />
            <div>
              <p className="text-xs uppercase tracking-wider text-gray-400">Call</p>
              <a href="tel:+919810124321" className="text-sky-400 hover:underline font-medium">
                +91 9810124321
              </a>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <MessageCircle className="w-5 h-5 text-emerald-400 mt-1 shrink-0" />
            <div>
              <p className="text-xs uppercase tracking-wider text-gray-400">WhatsApp</p>
              <a
                href="https://wa.me/919810124321"
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-400 hover:underline font-medium"
              >
                +91 9810124321 (Chat on WhatsApp)
              </a>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Mail className="w-5 h-5 text-pink-400 mt-1 shrink-0" />
            <div>
              <p className="text-xs uppercase tracking-wider text-gray-400">Email</p>
              <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=clp@dkglabs.com&su=Inquiry%20-%20DKG%20Labs%20CLP"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sky-400 hover:underline font-medium"
              >
                clp@dkglabs.com
              </a>
            </div>
          </div>
        </div>

        <hr className="border-gray-800" />

        <div className="grid sm:grid-cols-2 gap-4 text-sm">
          <div>
            <h3 className="text-base font-semibold text-green-400">UAE</h3>
            <p className="text-gray-300">DKG Labs Pvt. Ltd., ROS Global, Office No. 16G-01, Hamriya Free Zone, Sharjah, UAE PO Box: 52319</p>
          </div>
          <div>
            <h3 className="text-base font-semibold text-green-400">USA</h3>
            <p className="text-gray-300">DKG Labs LLC, 2538 Monroe Ave, Everett WA 98203</p>
            <p className="text-white mt-1">📞 <a href="tel:+14252443665" className="text-sky-400 hover:underline">+1 (425) 244-3665</a></p>
          </div>
        </div>

        <div className="space-y-1 text-sm pt-2">
          <p>💼 <strong>Sales:</strong> <a href="https://mail.google.com/mail/?view=cm&fs=1&to=sales@dkgrouplabs.com&su=Sales%20Inquiry%20-%20DKG%20Labs" target="_blank" rel="noopener noreferrer" className="text-sky-400 underline">sales@dkgrouplabs.com</a></p>
          <p>🔧 <strong>IOT:</strong> <a href="https://mail.google.com/mail/?view=cm&fs=1&to=iot@dkgrouplabs.com&su=IoT%20Inquiry%20-%20DKG%20Labs" target="_blank" rel="noopener noreferrer" className="text-sky-400 underline">iot@dkgrouplabs.com</a></p>
          <p>🧠 <strong>Resume:</strong> <a href="https://mail.google.com/mail/?view=cm&fs=1&to=talent@dkgrouplabs.com&su=Resume%20Submission%20-%20DKG%20Labs" target="_blank" rel="noopener noreferrer" className="text-sky-400 underline">talent@dkgrouplabs.com</a></p>
        </div>
      </motion.div>
    </div>
  );
};

export default ContactInfoSection;

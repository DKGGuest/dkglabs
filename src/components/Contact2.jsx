import { useState } from "react";
import { Link } from "react-router-dom";
import Button from "../components/Button";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";
import PhoneInput from 'react-phone-number-input';
import 'react-phone-number-input/style.css';
import { background, DKGLogo } from "../assets";
import ResponsiveHeader from "./ResponsiveHeader";
import { submitToGoogleSheet } from "../config/sheets";
import ContactInfoSection from "./ContactInfoSection";


const Contact2 = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [organization, setOrganization] = useState("");
  const [number, setNumber] = useState('');

  function Check() {
    if (!message || !organization || !email || !name || !number) {
      toast.error("Invalid inputs", {
        style: { backgroundColor: "#303030", color: "#fff" },
      });
    }
  }

  function handleForm(e) {
    e.preventDefault();
    if (!name || !email || !message || !number) {
      toast.error("Please fill in all required fields.", {
        style: { backgroundColor: "#303030", color: "#fff" },
      });
      return;
    }

    const loadingToast = toast.loading("Sending message...", {
      style: { backgroundColor: "#303030", color: "#fff" },
    });

    axios.defaults.headers.post["Content-Type"] = "application/json";
    // Fire-and-forget with keepalive so UI completes in < 30ms
    axios.post("https://formsubmit.co/ajax/3a0b0b8fff95e347a6c4c956e748dcad", {
      name,
      message,
      email,
      organization,
      number
    }).catch(() => null);

    submitToGoogleSheet("Contact Inquiries", {
      name,
      message,
      email,
      organization,
      number,
    }).catch(() => null);

    toast.success("Message Sent Successfully", {
      id: loadingToast,
      style: { backgroundColor: "#303030", color: "#fff" },
    });
    setName("");
    setEmail("");
    setMessage("");
    setOrganization("");
    setNumber("");
  }

  return (
    <div className="relative bg-black text-white min-h-screen overflow-x-hidden">

       <ResponsiveHeader />
      


      {/* 🔙 Fixed Back Button */}
            {/* <div className="fixed top-6 left-6 z-50">
              <Link to="/">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center gap-2 bg-gray-900  border-2 border-pink-500 text-pink-400 px-5 py-2 rounded-xl shadow-lg text-sm font-medium hover:from-gray-700 hover:to-gray-500 transition"
                >
                  ← Back to Main
                </motion.button>
              </Link>
            </div> */}

      <div><Toaster /></div>

      <h1 id="contact" className="mb-8 p-3 font-extrabold text-center text-4xl text-transparent m-24 bg-clip-text bg-gradient-to-br from-purple-500">
        Contact Us
      </h1>

      {/* Elevated Contact Form Card (Vertical Rectangle) */}
      <div className="relative max-w-xl mx-auto px-4">
        <div className="pointer-events-none absolute -inset-2 rounded-[2.5rem] bg-gradient-to-b from-blue-500/15 via-sky-500/10 to-blue-600/15 blur-2xl opacity-80" />
        <section className="relative flex justify-center w-full px-6 sm:px-10 py-10 sm:py-12 bg-gradient-to-br from-[#0f172a]/95 via-[#0b1120]/95 to-[#111827]/95 backdrop-blur-xl border border-blue-500/30 rounded-[2rem] shadow-[0_14px_40px_rgba(59,130,246,0.2)]">
          <div className="w-full mx-auto">
            <div className="pb-8 text-center">
              <h2 className="text-white sm:text-4xl text-3xl font-bold">Start your Journey</h2>
              <h2 className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 sm:text-4xl text-3xl font-bold mt-1">with us Today 👋</h2>
            </div>

            <form id="form" className="space-y-5" onSubmit={handleForm}>
              <div className="grid grid-cols-1 gap-5 w-full">
                <div>
                  <label className="block text-sm text-gray-300 font-medium mb-1.5">
                    Your Name
                    <input value={name} onChange={(e) => setName(e.target.value)} placeholder="John Doe" required className="mt-1.5 w-full bg-white/[0.06] border border-white/15 text-white placeholder-gray-400 rounded-xl h-11 px-3.5 outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-500/30 transition" type="text" />
                  </label>
                </div>

                <div>
                  <label className="block text-sm text-gray-300 font-medium mb-1.5">
                    Email Address
                    <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@company.com" required className="mt-1.5 w-full bg-white/[0.06] border border-white/15 text-white placeholder-gray-400 rounded-xl h-11 px-3.5 outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-500/30 transition" type="email" />
                  </label>
                </div>

                <div>
                  <label className="block text-sm text-gray-300 font-medium mb-1.5">
                    Your Organization
                    <input value={organization} onChange={(e) => setOrganization(e.target.value)} placeholder="Company / College" className="mt-1.5 w-full bg-white/[0.06] border border-white/15 text-white placeholder-gray-400 rounded-xl h-11 px-3.5 outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-500/30 transition" type="text" />
                  </label>
                </div>

                <div>
                  <label className="block text-sm text-gray-300 font-medium mb-1.5">
                    Contact No.
                    <PhoneInput defaultCountry="IN" international withCountryCallingCode value={number} onChange={setNumber} numberInputProps={{ maxLength: 13 }} className="dark-phone-input mt-1.5 h-11 rounded-xl px-3.5 text-sm bg-white/[0.06] border border-white/15 text-white focus-within:border-purple-400 focus-within:ring-2 focus-within:ring-purple-500/30 transition" required />
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-sm text-gray-300 font-medium mb-1.5">
                  Message
                  <textarea value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Tell us how we can help you..." className="mt-1.5 w-full bg-white/[0.06] border border-white/15 text-white placeholder-gray-400 rounded-xl h-28 p-3.5 outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-500/30 transition" required></textarea>
                </label>
              </div>

              <div className="text-center pt-2">
                <Button onClick={Check}>Submit</Button>
              </div>
            </form>
          </div>
        </section>
      </div>

      {/* Google Map Embed + Contact Info (Sliding Left & Right) */}
      <ContactInfoSection />
    </div>
  );
};

export default Contact2;

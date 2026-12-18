import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { background, DKGLogo } from "../assets";
import ResponsiveHeader from "../components/ResponsiveHeader";

export default function Product() {
  
  const products = [
  { id: 0, title: 'GPS Factory', text: 'Enterprise-grade GNSS/GPS hardware and cloud tracking suite for fleet, student, and asset visibility.' },
  { id: 1, title: 'Sensor Factory', text: 'Real-time multi-sensor IoT platform for industrial automation, environment, and predictive maintenance.' },
  { id: 2, title: 'Lora Wan Portfolio', text: 'Long-range, ultra-low-power LoRaWAN & ESP32 ORA series devices for smart cities and logistics.' },
  { id: 3, title: 'OBD', text: 'Plug-and-play OBD-II vehicle telematics for engine diagnostics, fuel efficiency, and driver behavior analytics.' },
  { id: 4, title: 'Car Tracker', text: 'Compact 4G/LTE & GPS vehicle security tracker with live routing, immobilizer, and tamper alerts.' },
  { id: 5, title: 'Mobile App SDK', text: 'Cross-platform iOS & Android IoT SDK for real-time telemetry, device provisioning, and push alerts.' },
  { id: 6, title: 'Device Management Console', text: 'Centralized cloud dashboard for OTA firmware updates, device health, role-based access, and alerts.' },
];

  const heroImages = [
    {
      title: 'Revolutionizing Technology',
      desc: 'Delivering products that power the future.',
      image: '/imagesdkg/bg10.png',
    },
    {
      title: 'Scalable & Smart Solutions',
      desc: 'From AI to IoT — engineered for performance.',
      image: '/imagesdkg/bg4.png',
    },
    {
      title: 'Powerful Developer Tools',
      desc: 'Designed to accelerate your digital journey.',
      image: '/imagesdkg/product_page.jpg',
    },
  ];

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % heroImages.length);
    }, 5000); // 5 seconds
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="text-white">
      <ResponsiveHeader />



      {/* 🔁 Hero Slideshow Section */}
      <div className="relative w-full h-screen overflow-hidden">
        <AnimatePresence>
          <motion.div
            key={heroImages[index].image}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${heroImages[index].image})` }}
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-black/50 flex flex-col justify-center items-center text-center px-4">
          <motion.h2
            key={heroImages[index].title}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-6xl font-extrabold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-green-200 to-lime-400"
          >
            {heroImages[index].title}
          </motion.h2>
          <motion.p
            key={heroImages[index].desc}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-2xl max-w-3xl text-white/90"
          >
            {heroImages[index].desc}
          </motion.p>
        </div>
      </div>

      

      {/* 🏷️ Heading + Product Grid Section */}
      <div className="relative min-h-screen bg-black px-6 py-14">
        {/* 🏷️ Heading */}
        <motion.h1
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-extrabold text-center text-transparent bg-clip-text bg-gradient-to-r from-green-400 via-lime-300 to-green-500 mb-14"
        >
          Our Products
        </motion.h1>

        {/* 🛍️ Product Cards */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="grid sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-6xl mx-auto"
        >
          {/* {products.map((title, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-gray-800 hover:bg-gray-700 rounded-2xl p-6 shadow-xl border border-white/10 transition-colors"
            >
              <h2 className="text-xl font-semibold text-green-300 mb-2">{title}</h2>
              <p className="text-white/80 text-sm">
                High-performance solution built for enterprise-grade scalability and user-friendliness.
              </p>
            </motion.div>
          ))} */}
        {products.map((product, i) => (
  <Link to={`/products/${product.id}`} key={product.id} className="flex">
    <motion.div
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.99 }}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: i * 0.08 }}
      className="flex flex-col justify-between w-full bg-[#111427] rounded-2xl p-6 border border-blue-500/30 shadow-[0_8px_24px_rgba(59,130,246,0.16)] hover:shadow-[0_14px_34px_rgba(59,130,246,0.28)] hover:border-blue-400/50 transition-all duration-300 cursor-pointer"
    >
      <div>
        <h2 className="text-xl font-semibold text-blue-300 mb-3">{product.title}</h2>
        <p className="text-gray-300 text-sm leading-relaxed mb-6">{product.text}</p>
      </div>
      <div>
        <span className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium text-blue-300 bg-blue-500/10 border border-blue-500/40 shadow-[0_6px_18px_rgba(59,130,246,0.18)] hover:shadow-[0_10px_26px_rgba(59,130,246,0.34)] hover:bg-blue-500/20 hover:text-white transition-all duration-300">
          View Details →
        </span>
      </div>
    </motion.div>
  </Link>
))}
        </motion.div>


        {/* 🧾 Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5 }}
          transition={{ delay: 1.5, duration: 0.8 }}
          className="mt-20 text-center text-gray-500 text-xs"
        >
          © {new Date().getFullYear()} DKG Labs Pvt. Ltd. All rights reserved.
        </motion.div>
      </div>
    </div>
  );
}



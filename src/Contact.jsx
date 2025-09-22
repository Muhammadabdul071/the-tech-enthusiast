import React from "react";
import { motion } from "framer-motion";

export default function Contact() {
  return (
    <section className="text-gray-600 body-font relative min-h-screen">
      {/* Map */}
      <div className="absolute inset-0">
        <iframe
          width="100%"
          height="100%"
          frameBorder={0}
          marginHeight={0}
          marginWidth={0}
          title="map"
          scrolling="no"
          src="https://maps.google.com/maps?width=100%&height=600&hl=en&q=Peshawar+(The%20Tech%20Enthusiast)&ie=UTF8&t=&z=14&iwloc=B&output=embed"
          style={{ filter: "grayscale(1) contrast(1.2) opacity(0.4)" }}
        />
      </div>

      {/* Form */}
      <motion.div
        className="container px-5 py-24 mx-auto flex"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
      >
        <div className="lg:w-1/3 md:w-1/2 bg-white rounded-lg p-8 flex flex-col md:ml-auto w-full mt-10 md:mt-0 relative z-10 shadow-md">
          <h2 className="text-gray-900 text-lg mb-1 font-medium title-font">
            Contact Us
          </h2>
          <p className="leading-relaxed mb-5 text-gray-600">
            Have questions or want to work together? Send us a message.
          </p>

          <input
            type="email"
            placeholder="you@example.com"
            className="w-full bg-white rounded border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 text-base outline-none text-gray-700 py-2 px-3 mb-4"
          />
          <textarea
            placeholder="Write your message here..."
            className="w-full bg-white rounded border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 h-32 text-base outline-none text-gray-700 py-2 px-3 mb-4 resize-none"
          />
          <button className="text-white bg-indigo-500 border-0 py-2 px-6 hover:bg-indigo-600 rounded text-lg">
            Send Message
          </button>
          <p className="text-xs text-gray-500 mt-3">📍 Peshawar, Pakistan</p>
        </div>
      </motion.div>
    </section>
  );
}

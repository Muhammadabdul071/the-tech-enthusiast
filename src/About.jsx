import React from "react";
import { motion } from "framer-motion";

export default function About() {
  return (
    <div className="min-h-screen flex flex-col bg-[#D3DAD9] text-[#37353E]">
      {/* Hero Section */}
      <section className="flex items-center justify-center bg-[#44444E] text-[#D3DAD9] text-center px-6 min-h-screen">
        <div>
          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl font-extrabold mb-4"
          >
            About Us
          </motion.h2>
          <p className="text-lg md:text-xl max-w-2xl mx-auto">
            Passionate about technology, driven by innovation, and committed to
            making tech simple and accessible.
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section
        id="mission"
        className="flex items-center justify-center bg-[#D3DAD9] text-center px-6 min-h-screen"
      >
        <div>
          <h3 className="text-3xl font-bold mb-4 text-[#44444E]">Our Mission</h3>
          <p className="text-[#37353E] max-w-3xl mx-auto">
            Our mission is to inspire and educate the next generation of tech
            enthusiasts. We believe that technology should empower people, spark
            creativity, and solve real-world problems. By sharing insights,
            tutorials, and resources, we aim to build a community where learning
            never stops.
          </p>
        </div>
      </section>
    </div>
  );
}

import React from "react";
import { motion } from "framer-motion";
import { Typewriter } from "react-simple-typewriter";
import { Wrench, Code2, Palette, CircleArrowUp } from "lucide-react";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero */}
      <section className="min-h-screen flex items-center justify-center bg-black text-white text-center px-6">
        <div>
          <motion.h2 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl font-extrabold mb-4 text-white"
          >
            Welcome to{" "}
            <span className="text-indigo-500">
              <Typewriter
                words={["The Tech Enthusiast", "Your Web Solutions Partner", "Innovating the Future"]}
                loop={true}
                cursor
                cursorStyle="|"
                typeSpeed={70}
                deleteSpeed={40}
                delaySpeed={2000}
              />
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-lg md:text-xl mb-6 max-w-2xl mx-auto"
          >
            Exploring innovations, sharing insights, and building the future with technology.
          </motion.p>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-16 bg-gray-50 min-h-screen flex items-center justify-center">
        <motion.div
          className="container mx-auto text-center px-6"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
        >
          <h3 className="text-3xl font-bold mb-4">About Us</h3>
          <h4 className="text-xl md:text-2xl text-gray-700 mb-4">
            <Typewriter
              words={[
                "We craft innovative web solutions that empower businesses to grow online.",
                "Our mission is to deliver modern, scalable, and user-friendly websites while making technology accessible for everyone."
              ]}
              loop={true}
              cursor
              cursorStyle="|"
              typeSpeed={50}
              deleteSpeed={20}
              delaySpeed={2000}
            />
          </h4>
        </motion.div>
      </section>

      {/* Services */}
      <section id="services" className="py-16 bg-white min-h-screen flex items-center justify-center">
        <div className="container mx-auto text-center px-6">
          <motion.h3
            className="text-3xl font-bold mb-12"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
          >
            Our Services
          </motion.h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <Wrench className="w-12 h-12 mx-auto text-indigo-600 mb-4" />,
                title: "Web Maintenance & Support",
                desc: "Keep your website secure, fast, and updated. ✔️ Performance optimization ✔️ Bug fixing & troubleshooting ✔️ Continuous improvements & updates"
              },
              {
                icon: <Code2 className="w-12 h-12 mx-auto text-indigo-600 mb-4" />,
                title: "Custom Web Development",
                desc: "Build modern, responsive, and user-friendly websites. ✔️ Clean code & scalable solutions ✔️ Mobile-first design ✔️ SEO-friendly structure"
              },
              {
                icon: <Palette className="w-12 h-12 mx-auto text-indigo-600 mb-4" />,
                title: "UI/UX & Frontend Design",
                desc: "Engaging designs that attract and retain users. ✔️ Pixel-perfect layouts ✔️ Smooth animations & interactions ✔️ Focus on usability & user experience"
              }
            ].map((service, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05 }}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6 + index * 0.2 }}
                className="bg-gray-100 p-6 rounded-2xl shadow-lg hover:shadow-2xl"
              >
                {service.icon}
                <h4 className="text-xl font-semibold mb-2">{service.title}</h4>
                <p className="text-gray-600 leading-relaxed">{service.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

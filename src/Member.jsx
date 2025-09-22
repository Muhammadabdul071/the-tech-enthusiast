import React from "react";
import { motion } from "framer-motion";

const team = [
  {
    name: "Muhammad Abdullah",
    role: "Senior Product Designer",
    img: "he.webp",
    desc: "Software tester ensuring flawless apps with sharp precision. Detects bugs, writes reports, and secures user trust.",
  },
  {
    name: "Romaisa",
    role: "UI Developer",
    img: "she.jpg",
    desc: "Frontend dev shaping modern web with React, Tailwind, and clean UI. Turns ideas into responsive code.",
  },
  {
    name: "Shahzain Ali",
    role: "UI/UX Designer",
    img: "he1.jpeg",
    desc: "UI/UX designer crafting clear and creative digital products. Focused on user flows, wireframes, and smooth design.",
  },
];

export default function Member() {
  return (
    <div className="bg-gray-100">
      <h2 className="text-3xl font-bold text-center py-8">👥 Our Team</h2>
      <section className="text-gray-600 body-font">
        <div className="container px-5 py-24 mx-auto">
          <div className="flex flex-wrap -m-4">
            {team.map((member, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05 }}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="lg:w-1/3 p-4"
              >
                <div className="h-full text-center hover:bg-gray-200 rounded-lg p-6 shadow-lg">
                  <img
                    alt={`Portrait of ${member.name}`}
                    className="w-20 h-20 mb-6 object-cover object-center rounded-full inline-block border-2 border-gray-200 bg-gray-100"
                    src={member.img}
                  />
                  <p className="leading-relaxed text-gray-700">{member.desc}</p>
                  <span className="inline-block h-1 w-10 rounded bg-pink-500 mt-6 mb-4" />
                  <h2 className="text-gray-900 font-medium title-font tracking-wider text-sm">
                    {member.name}
                  </h2>
                  <p className="text-gray-500">{member.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

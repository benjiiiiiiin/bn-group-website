"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Cpu, Zap, Heart } from "lucide-react";
import Image from "next/image";

const focusAreas = [
  {
    icon: Cpu,
    title: "Technology",
    description:
      "Pioneering digital transformation and cutting-edge technology solutions that drive efficiency and innovation across all our operations.",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80",
  },
  {
    icon: Zap,
    title: "Green Energy",
    description:
      "Leading the transition to sustainable energy through renewable projects, energy efficiency initiatives, and carbon-neutral operations.",
    image: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=800&q=80",
  },
  {
    icon: Heart,
    title: "Social Impact",
    description:
      "Creating meaningful change through community development programs, education initiatives, and partnerships that uplift society.",
    image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=800&q=80",
  },
];

export default function Innovation() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="relative bg-gradient-to-b from-zinc-900 via-black to-zinc-900 py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-white sm:text-5xl lg:text-6xl mb-4">
            Driving Innovation,
            <br />
            <span className="bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">
              Empowering the Future
            </span>
          </h2>
          <p className="text-xl text-zinc-400 max-w-2xl mx-auto">
            Our commitment to innovation and sustainability shapes everything we do
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <div className="grid grid-cols-2 gap-4">
            {focusAreas.map((area, index) => (
              <motion.div
                key={area.title}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="relative h-48 rounded-xl overflow-hidden group cursor-pointer"
              >
                <Image
                  src={area.image}
                  alt={area.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-black/40" />
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-lg font-semibold text-white">{area.title}</h3>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="space-y-8">
            {focusAreas.map((area, index) => {
              const Icon = area.icon;
              return (
                <motion.div
                  key={area.title}
                  initial={{ opacity: 0, x: 30 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.2 + index * 0.1, duration: 0.8 }}
                  className="group rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6 backdrop-blur-sm transition-all hover:border-blue-500/50 hover:shadow-xl hover:shadow-blue-500/10"
                >
                  <div className="mb-4 flex items-center gap-4">
                    <div className="rounded-xl bg-blue-500/10 p-3 border border-blue-500/20">
                      <Icon className="h-6 w-6 text-blue-500" />
                    </div>
                    <h3 className="text-xl font-semibold text-white">{area.title}</h3>
                  </div>
                  <p className="text-zinc-300 leading-relaxed">{area.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}


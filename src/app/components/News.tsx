"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, Calendar } from "lucide-react";
import Image from "next/image";

const newsItems = [
  {
    id: 1,
    title: "BN Group Announces Major Expansion in Technology Sector",
    description:
      "Strategic investment in AI and cloud infrastructure to drive digital transformation across portfolio companies.",
    date: "March 15, 2024",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 2,
    title: "New Sustainable Energy Initiative Launched",
    description:
      "Commitment to carbon neutrality by 2030 through renewable energy projects and green building practices.",
    date: "March 10, 2024",
    image: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 3,
    title: "Partnership with International Logistics Leader",
    description:
      "Expanding global reach through strategic alliance to enhance supply chain capabilities and market presence.",
    date: "March 5, 2024",
    image: "https://images.unsplash.com/photo-1601581875037-8c8e69c21405?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 4,
    title: "Award for Excellence in Corporate Governance",
    description:
      "Recognition for outstanding commitment to transparency, ethics, and sustainable business practices.",
    date: "February 28, 2024",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=80",
  },
];

export default function News() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="news"
      className="relative bg-gradient-to-b from-zinc-900 via-black to-zinc-900 py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-white sm:text-5xl lg:text-6xl mb-4">
            News & Updates
          </h2>
          <p className="text-xl text-zinc-400 max-w-2xl mx-auto">
            Stay informed about our latest developments, achievements, and initiatives
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {newsItems.map((item, index) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.1, duration: 0.8 }}
              className="group relative overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/50 backdrop-blur-sm transition-all hover:border-blue-500/50 hover:shadow-xl hover:shadow-blue-500/10"
            >
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
              </div>

              <div className="p-6 space-y-4">
                <div className="flex items-center gap-2 text-xs text-zinc-400">
                  <Calendar className="h-4 w-4" />
                  <span>{item.date}</span>
                </div>

                <h3 className="text-lg font-semibold text-white line-clamp-2 group-hover:text-blue-400 transition-colors">
                  {item.title}
                </h3>

                <p className="text-sm text-zinc-400 line-clamp-3 leading-relaxed">
                  {item.description}
                </p>

                <button className="group/btn flex items-center gap-2 text-sm font-medium text-blue-400 hover:text-blue-300 transition-colors">
                  Read More
                  <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}


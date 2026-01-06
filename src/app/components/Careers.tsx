"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import { Briefcase, Users, TrendingUp, Heart } from "lucide-react";

const benefits = [
  {
    icon: Briefcase,
    title: "Career Growth",
    description: "Opportunities for professional development and advancement across our diverse portfolio of companies.",
  },
  {
    icon: Users,
    title: "Collaborative Culture",
    description: "Work with talented professionals in a supportive, inclusive environment that values teamwork.",
  },
  {
    icon: TrendingUp,
    title: "Innovation Focus",
    description: "Be part of cutting-edge projects and initiatives that shape the future of multiple industries.",
  },
  {
    icon: Heart,
    title: "Work-Life Balance",
    description: "Comprehensive benefits package and flexible work arrangements to support your well-being.",
  },
];

export default function Careers() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="careers"
      ref={ref}
      className="relative bg-gradient-to-b from-zinc-900 via-black to-zinc-900 py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-white sm:text-5xl lg:text-6xl mb-4">
            Join BN Group
          </h2>
          <p className="text-xl text-zinc-400 max-w-2xl mx-auto">
            Build your career with a leading group of companies. Explore opportunities
            across construction, real estate, technology, logistics, investments, and sustainability.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: index * 0.1, duration: 0.8 }}
                className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6 backdrop-blur-sm transition-all hover:border-blue-500/50 hover:shadow-xl hover:shadow-blue-500/10"
              >
                <div className="mb-4 inline-flex rounded-xl bg-blue-500/10 p-3 border border-blue-500/20">
                  <Icon className="h-6 w-6 text-blue-500" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{benefit.title}</h3>
                <p className="text-sm text-zinc-400 leading-relaxed">{benefit.description}</p>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="text-center"
        >
          <Link
            href="/careers"
            className="group inline-flex items-center gap-2 rounded-full bg-blue-600 px-8 py-4 text-base font-semibold text-white transition-all hover:bg-blue-500 hover:shadow-lg hover:shadow-blue-500/50"
          >
            View Open Positions
            <svg className="h-5 w-5 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}


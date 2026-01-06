"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { ExternalLink, Building2, Home, Cpu, Truck, TrendingUp, Leaf } from "lucide-react";
import Image from "next/image";

const companies = [
  {
    id: "construction",
    name: "Home Appliances",
    icon: Building2,
    description:
      "Leading construction and infrastructure development company delivering world-class projects across residential, commercial, and industrial sectors. We combine engineering excellence with sustainable practices to build the foundations of tomorrow.",
    image: "/electronics.png",
    url: "https://electrobennjima.tn/",
  },
  {
    id: "real-estate",
    name: "Furniture & Equipment",
    icon: Home,
    description:
      "Premium real estate development and property management services. From luxury residential complexes to commercial spaces, we create exceptional living and working environments that enhance communities and drive value.",
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "technology",
    name: "Technology",
    icon: Cpu,
    description:
      "Cutting-edge technology solutions and digital transformation services. We develop innovative software, provide IT consulting, and deliver technology infrastructure that empowers businesses to thrive in the digital age.",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "logistics",
    name: "Logistics",
    icon: Truck,
    description:
      "Comprehensive logistics and supply chain management services. Our network ensures efficient transportation, warehousing, and distribution solutions that keep businesses moving and economies growing.",
    image: "https://images.unsplash.com/photo-1601581875037-8c8e69c21405?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "investments",
    name: "Investments",
    icon: TrendingUp,
    description:
      "Strategic investment management and financial advisory services. We identify and capitalize on opportunities across diverse sectors, providing capital and expertise to fuel growth and innovation.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "sustainability",
    name: "Sustainability",
    icon: Leaf,
    description:
      "Dedicated to environmental stewardship and sustainable business practices. We develop green energy solutions, implement eco-friendly initiatives, and champion corporate responsibility for a better future.",
    image: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=1200&q=80",
  },
];

export default function Companies() {
  const [activeTab, setActiveTab] = useState(companies[0].id);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const activeCompany = companies.find((c) => c.id === activeTab) || companies[0];
  const Icon = activeCompany.icon;

  return (
    <section
      id="companies"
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
            Our Companies
          </h2>
          <p className="text-xl text-zinc-400 max-w-2xl mx-auto">
            A diverse portfolio of industry-leading businesses driving innovation
            and excellence across multiple sectors
          </p>
        </motion.div>

        <div className="mb-12">
          <div className="flex flex-wrap justify-center gap-2 lg:gap-4 border-b border-zinc-800 overflow-x-auto">
            {companies.map((company) => {
              const CompanyIcon = company.icon;
              return (
                <button
                  key={company.id}
                  onClick={() => setActiveTab(company.id)}
                  className={`group relative px-6 py-4 text-sm font-medium transition-all ${
                    activeTab === company.id
                      ? "text-blue-500"
                      : "text-zinc-400 hover:text-white"
                  }`}
                >
                  <span className="flex items-center gap-2 whitespace-nowrap">
                    <CompanyIcon className="h-5 w-5" />
                    {company.name}
                  </span>
                  {activeTab === company.id && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-500"
                      initial={false}
                      transition={{ type: "spring", stiffness: 500, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center"
          >
            <div className="relative h-[300px] lg:h-[400px] rounded-2xl overflow-hidden bg-zinc-900">
              <Image
                src={activeCompany.image}
                alt={activeCompany.name}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                unoptimized={activeCompany.image.startsWith('/')}
              />
            </div>

            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-xl bg-blue-500/10 border border-blue-500/20">
                  <Icon className="h-8 w-8 text-blue-500" />
                </div>
                <h3 className="text-3xl font-bold text-white">{activeCompany.name}</h3>
              </div>

              <p className="text-lg text-zinc-300 leading-relaxed">
                {activeCompany.description}
              </p>

              {activeCompany.url ? (
                <a
                  href={activeCompany.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3 text-base font-semibold text-white transition-all hover:bg-blue-500 hover:shadow-lg hover:shadow-blue-500/50"
                >
                  Visit Site
                  <ExternalLink className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                </a>
              ) : (
                <button className="group inline-flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3 text-base font-semibold text-white transition-all hover:bg-blue-500 hover:shadow-lg hover:shadow-blue-500/50">
                  Visit Site
                  <ExternalLink className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                </button>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}


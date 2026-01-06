"use client";

import { motion } from "framer-motion";
import { useRef } from "react";
import { useInView } from "framer-motion";
import { Briefcase, MapPin, Clock, ArrowRight, Building2, Home, Cpu, Truck, TrendingUp, Leaf } from "lucide-react";
import Link from "next/link";
import Header from "../components/Header";
import Footer from "../components/Footer";

const companies = [
  { id: "construction", name: "Home Appliances", icon: Building2 },
  { id: "real-estate", name: "Furniture & Equipment", icon: Home },
  { id: "technology", name: "Technology", icon: Cpu },
  { id: "logistics", name: "Logistics", icon: Truck },
  { id: "investments", name: "Investments", icon: TrendingUp },
  { id: "sustainability", name: "Sustainability", icon: Leaf },
];

const jobOpenings = [
  {
    id: 1,
    title: "Sales Manager",
    company: "Home Appliances",
    companyId: "construction",
    location: "Sousse, Tunisia",
    type: "Full-time",
    department: "Sales",
    description: "Lead and manage the sales team, develop sales strategies, and build relationships with key clients in the home appliances sector.",
    requirements: ["5+ years sales experience", "Strong leadership skills", "Excellent communication"],
  },
  {
    id: 2,
    title: "Marketing Specialist",
    company: "Home Appliances",
    companyId: "construction",
    location: "Tunis, Tunisia",
    type: "Full-time",
    department: "Marketing",
    description: "Develop and execute marketing campaigns, manage digital presence, and analyze market trends for home appliances products.",
    requirements: ["3+ years marketing experience", "Digital marketing expertise", "Creative thinking"],
  },
  {
    id: 3,
    title: "Interior Designer",
    company: "Furniture & Equipment",
    companyId: "real-estate",
    location: "Sousse, Tunisia",
    type: "Full-time",
    department: "Design",
    description: "Create innovative interior design solutions, work with clients to understand their needs, and oversee design projects from concept to completion.",
    requirements: ["Bachelor's in Interior Design", "Portfolio of work", "3+ years experience"],
  },
  {
    id: 4,
    title: "Software Developer",
    company: "Technology",
    companyId: "technology",
    location: "Remote / Tunis, Tunisia",
    type: "Full-time",
    department: "Engineering",
    description: "Develop and maintain software applications, collaborate with cross-functional teams, and contribute to technical decision-making.",
    requirements: ["3+ years development experience", "Proficiency in modern frameworks", "Problem-solving skills"],
  },
  {
    id: 5,
    title: "Logistics Coordinator",
    company: "Logistics",
    companyId: "logistics",
    location: "Sousse, Tunisia",
    type: "Full-time",
    department: "Operations",
    description: "Coordinate logistics operations, manage supply chain activities, and ensure efficient delivery of goods and services.",
    requirements: ["2+ years logistics experience", "Strong organizational skills", "Attention to detail"],
  },
  {
    id: 6,
    title: "Financial Analyst",
    company: "Investments",
    companyId: "investments",
    location: "Tunis, Tunisia",
    type: "Full-time",
    department: "Finance",
    description: "Analyze financial data, prepare reports, and provide insights to support investment decisions and strategic planning.",
    requirements: ["Bachelor's in Finance", "Analytical skills", "2+ years experience"],
  },
  {
    id: 7,
    title: "Sustainability Consultant",
    company: "Sustainability",
    companyId: "sustainability",
    location: "Sousse, Tunisia",
    type: "Full-time",
    department: "Consulting",
    description: "Advise on sustainable business practices, develop environmental strategies, and help implement green initiatives across the group.",
    requirements: ["Environmental science background", "Consulting experience", "Passion for sustainability"],
  },
  {
    id: 8,
    title: "Customer Service Representative",
    company: "Home Appliances",
    companyId: "construction",
    location: "Sousse, Tunisia",
    type: "Full-time",
    department: "Customer Service",
    description: "Provide excellent customer support, handle inquiries and complaints, and ensure customer satisfaction across all touchpoints.",
    requirements: ["Excellent communication skills", "Customer-focused mindset", "Bilingual (Arabic/French)"],
  },
];

export default function CareersPage() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const getCompanyIcon = (companyId: string) => {
    const company = companies.find((c) => c.id === companyId);
    return company?.icon || Building2;
  };

  return (
    <main className="min-h-screen bg-black text-white">
      <Header />
      
      <section className="relative pt-32 pb-16 bg-gradient-to-b from-black via-zinc-900 to-black">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h1 className="text-5xl font-bold text-white sm:text-6xl lg:text-7xl mb-6">
              Open Positions
            </h1>
            <p className="text-xl text-zinc-400 max-w-3xl mx-auto">
              Join BN Group and be part of a dynamic team driving innovation across multiple
              industries. Explore exciting career opportunities across our portfolio companies.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {jobOpenings.map((job, index) => {
              const CompanyIcon = getCompanyIcon(job.companyId);
              return (
                <motion.div
                  key={job.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: index * 0.1, duration: 0.8 }}
                  className="group rounded-2xl border border-zinc-800 bg-zinc-900/50 p-8 backdrop-blur-sm transition-all hover:border-blue-500/50 hover:shadow-xl hover:shadow-blue-500/10"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-blue-500/10 border border-blue-500/20">
                        <CompanyIcon className="h-5 w-5 text-blue-500" />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-white mb-1">{job.title}</h3>
                        <p className="text-sm text-zinc-400">{job.company}</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-3 mb-4">
                    <div className="flex items-center gap-2 text-sm text-zinc-400">
                      <MapPin className="h-4 w-4" />
                      <span>{job.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-zinc-400">
                      <Clock className="h-4 w-4" />
                      <span>{job.type}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-zinc-400">
                      <Briefcase className="h-4 w-4" />
                      <span>{job.department}</span>
                    </div>
                  </div>

                  <p className="text-zinc-300 mb-4 leading-relaxed">{job.description}</p>

                  <div className="mb-6">
                    <p className="text-sm font-medium text-zinc-400 mb-2">Key Requirements:</p>
                    <ul className="space-y-1">
                      {job.requirements.map((req, idx) => (
                        <li key={idx} className="text-sm text-zinc-400 flex items-start gap-2">
                          <span className="text-blue-500 mt-1">•</span>
                          <span>{req}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button className="group/btn w-full flex items-center justify-center gap-2 rounded-full bg-blue-600 px-6 py-3 text-base font-semibold text-white transition-all hover:bg-blue-500 hover:shadow-lg hover:shadow-blue-500/50">
                    Apply Now
                    <ArrowRight className="h-5 w-5 transition-transform group-hover/btn:translate-x-1" />
                  </button>
                </motion.div>
              );
            })}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="mt-16 text-center"
          >
            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-8 backdrop-blur-sm">
              <h3 className="text-2xl font-semibold text-white mb-4">
                Don&apos;t see a position that fits?
              </h3>
              <p className="text-zinc-400 mb-6 max-w-2xl mx-auto">
                We&apos;re always looking for talented individuals. Send us your resume and
                we&apos;ll keep you in mind for future opportunities.
              </p>
              <Link
                href="/#contact"
                className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-8 py-4 text-base font-semibold text-white transition-all hover:bg-blue-500 hover:shadow-lg hover:shadow-blue-500/50"
              >
                Send Your Resume
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}


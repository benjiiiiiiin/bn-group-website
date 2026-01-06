"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { Award, Briefcase, Globe, Users } from "lucide-react";

const metrics = [
  {
    icon: Award,
    value: 25,
    suffix: "+",
    label: "Years of Excellence",
    color: "from-blue-400 to-blue-600",
  },
  {
    icon: Briefcase,
    value: 500,
    suffix: "+",
    label: "Projects Completed",
    color: "from-blue-400 to-blue-600",
  },
  {
    icon: Globe,
    value: 12,
    suffix: "+",
    label: "Countries",
    color: "from-green-400 to-green-600",
  },
  {
    icon: Users,
    value: 5000,
    suffix: "+",
    label: "Employees",
    color: "from-purple-400 to-purple-600",
  },
];

function CountUp({ end, duration = 2 }: { end: number; duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;

    let startTime: number;
    let animationFrame: number;

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / (duration * 1000), 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      } else {
        setCount(end);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [end, duration, isInView]);

  return <span ref={ref}>{count}</span>;
}

export default function Metrics() {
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
          className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4"
        >
          {metrics.map((metric, index) => {
            const Icon = metric.icon;
            return (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: index * 0.1, duration: 0.8 }}
                className="group relative overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/50 p-8 backdrop-blur-sm transition-all hover:border-zinc-700 hover:shadow-xl hover:shadow-blue-500/10"
              >
                <div className={`mb-4 inline-flex rounded-xl bg-gradient-to-br ${metric.color} p-3`}>
                  <Icon className="h-6 w-6 text-white" />
                </div>
                <div className="mb-2 text-4xl font-bold text-white lg:text-5xl">
                  <CountUp end={metric.value} />
                  {metric.suffix}
                </div>
                <p className="text-sm font-medium text-zinc-400 uppercase tracking-wider">
                  {metric.label}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}


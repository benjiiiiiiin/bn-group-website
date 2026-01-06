"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Quote } from "lucide-react";
import Image from "next/image";

export default function Leadership() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="relative bg-gradient-to-b from-zinc-900 via-black to-zinc-900 py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative h-[500px] rounded-2xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80"
                alt="Leadership"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="absolute bottom-8 left-8 right-8"
            >
              <Quote className="h-12 w-12 text-blue-500 mb-4" />
              <p className="text-xl font-medium text-white mb-2 italic">
                &quot;Our philosophy is built on the foundation of integrity,
                innovation, and unwavering commitment to excellence. We don&apos;t just
                build businesses—we build legacies that inspire and transform
                communities.&quot;
              </p>
              <p className="text-sm text-zinc-400">— BN Group Leadership</p>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            <h2 className="text-4xl font-bold text-white sm:text-5xl lg:text-6xl">
              Leadership & Philosophy
            </h2>

            <div className="space-y-4 text-lg text-zinc-300 leading-relaxed">
              <p>
                At BN Group, our leadership philosophy centers on visionary thinking,
                strategic execution, and ethical governance. We believe that true
                success comes from creating value that extends beyond financial
                returns—it encompasses social impact, environmental responsibility, and
                sustainable growth.
              </p>

              <p>
                Our leadership team brings together decades of combined experience
                across diverse industries, united by a shared commitment to excellence
                and innovation. We foster a culture of collaboration, empowerment, and
                continuous learning, where every team member is encouraged to contribute
                their unique perspectives and talents.
              </p>

              <p>
                Guided by principles of transparency, accountability, and long-term
                thinking, we make decisions that balance immediate opportunities with
                sustainable outcomes. Our philosophy is not just about leading in the
                present—it&apos;s about shaping a future where business success and
                societal progress go hand in hand.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}


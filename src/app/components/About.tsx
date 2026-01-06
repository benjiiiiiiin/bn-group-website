"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="about"
      ref={ref}
      className="relative bg-gradient-to-b from-black via-zinc-900 to-black py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative h-[400px] lg:h-[500px] rounded-2xl overflow-hidden"
          >
            <Image
              src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80"
              alt="BN Group Office"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            <h2 className="text-4xl font-bold text-white sm:text-5xl lg:text-6xl">
              About BN Group
            </h2>

            <div className="space-y-4 text-lg text-zinc-300 leading-relaxed">
              <p>
                BN Group stands as a premier holding company in Tunisia, orchestrating
                a diverse portfolio of businesses that span critical sectors of the
                economy. With a foundation built on integrity, innovation, and
                excellence, we have established ourselves as a trusted leader in
                construction, real estate development, technology solutions, logistics
                operations, strategic investments, and sustainable initiatives.
              </p>

              <p>
                Our mission is to drive sustainable growth and create lasting value for
                our stakeholders, communities, and the broader economy. Through strategic
                vision and operational excellence, we transform opportunities into
                successful enterprises that contribute meaningfully to Tunisia&apos;s
                development.
              </p>

              <p>
                Guided by core values of transparency, accountability, and social
                responsibility, BN Group continues to expand its footprint while
                maintaining the highest standards of corporate governance and ethical
                business practices. We believe in building not just businesses, but
                legacies that inspire future generations.
              </p>

              <p>
                Our commitment extends beyond profit—we are dedicated to fostering
                innovation, supporting local talent, and creating positive impact across
                all sectors where we operate. BN Group is more than a collection of
                companies; we are a catalyst for progress and prosperity.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}


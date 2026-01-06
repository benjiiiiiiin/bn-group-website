"use client";

import { useState, useEffect } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef } from "react";
import { Mail, Phone, CheckCircle2 } from "lucide-react";
import ContactForm from "./ContactForm";

export default function Contact() {
  const [showSuccess, setShowSuccess] = useState(false);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (showSuccess) {
      const timer = setTimeout(() => setShowSuccess(false), 5000);
      return () => clearTimeout(timer);
    }
  }, [showSuccess]);

  return (
    <section
      id="contact"
      ref={ref}
      className="relative bg-gradient-to-b from-zinc-900 via-black to-zinc-900 py-16 lg:py-20"
    >
      <div 
        className="absolute inset-0 opacity-20" 
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%239C92AC' fill-opacity='0.03'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }}
      />

      <div className="relative mx-auto max-w-4xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold text-white sm:text-5xl lg:text-6xl mb-4">
            Get in Touch with BN Group
          </h2>
          <p className="text-xl text-zinc-400 max-w-2xl mx-auto">
            We welcome partnerships, collaborations, and inquiries. Let&apos;s start a
            conversation about how we can work together.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="rounded-2xl border border-zinc-800 bg-zinc-900/50 backdrop-blur-sm p-8 lg:p-12"
        >
          <ContactForm onSuccess={() => setShowSuccess(true)} />

          <div className="mt-12 pt-8 border-t border-zinc-800">
            <div className="flex flex-col sm:flex-row items-center justify-center gap-8 text-zinc-400">
              <a
                href="mailto:hello@bncapital.com"
                className="flex items-center gap-3 hover:text-blue-400 transition-colors"
              >
                <Mail className="h-5 w-5" />
                <span>hello@bncapital.com</span>
              </a>
              <a
                href="tel:+216XXXXXXXXX"
                className="flex items-center gap-3 hover:text-blue-400 transition-colors"
              >
                <Phone className="h-5 w-5" />
                <span>+216 XX XXX XXX</span>
              </a>
            </div>
          </div>
        </motion.div>

        <AnimatePresence>
          {showSuccess && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="fixed bottom-8 right-8 z-50 rounded-xl bg-green-500 px-6 py-4 shadow-lg flex items-center gap-3"
            >
              <CheckCircle2 className="h-5 w-5 text-white" />
              <span className="text-white font-medium">Message sent successfully!</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}


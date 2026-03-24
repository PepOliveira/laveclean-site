"use client";

import { motion } from "framer-motion";
import { MessageCircle, MapPin } from "lucide-react";

export function Hero() {
  const scrollToMap = () => {
    document.getElementById("location")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative flex min-h-[90vh] items-center justify-center overflow-hidden bg-brand-light px-4 py-20">
      <div className="absolute inset-0 z-0 bg-white/40" />

      <div className="relative z-10 mx-auto w-full max-w-7xl grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center lg:text-left"
        >
          <h1 className="mb-6 text-4xl font-bold tracking-tight text-brand-dark sm:text-5xl md:text-6xl">
            Cuidamos das suas roupas como se fossem <span className="text-brand-medium">novas</span> ✨
          </h1>
          <p className="mb-10 text-lg text-gray-700 sm:text-xl md:text-2xl max-w-2xl mx-auto lg:mx-0">
            Lavagem profissional, rápida e com entrega segura para facilitar o seu dia a dia.
          </p>

          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row lg:justify-start">
            <motion.a
              href="https://wa.me/5515996606503"
              target="_blank"
              rel="noopener noreferrer"
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
              className="group flex w-full items-center justify-center gap-2 rounded-full bg-brand-medium px-8 py-4 font-semibold text-white shadow-lg shadow-brand-medium/40 transition-all hover:bg-brand-dark sm:w-auto text-lg"
            >
              <MessageCircle className="h-6 w-6" />
              Fale no WhatsApp
            </motion.a>

            <button
              onClick={scrollToMap}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-white px-8 py-4 font-semibold text-brand-dark shadow-md transition-all hover:bg-gray-50 sm:w-auto text-lg"
            >
              <MapPin className="h-6 w-6" />
              Ver localização
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative hidden lg:flex items-center justify-center p-8"
        >
          {/* Decorative background shadow */}
          <motion.div 
            className="absolute inset-0 bg-brand-medium/20 blur-3xl z-0"
            animate={{ 
              borderRadius: ["60% 40% 30% 70%/60% 30% 70% 40%", "30% 70% 70% 30%/30% 30% 70% 70%", "60% 40% 30% 70%/60% 30% 70% 40%"]
            }}
            transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
          />
          {/* Main Image */}
          <motion.img
            src="/laundry-interior.png" // User already updated this
            alt="Lavadora de roupas moderna"
            className="relative z-10 mx-auto w-full max-w-lg aspect-[4/3] object-cover shadow-2xl border-8 border-white"
            animate={{ 
              borderRadius: ["60% 40% 30% 70%/60% 30% 70% 40%", "30% 70% 70% 30%/30% 30% 70% 70%", "60% 40% 30% 70%/60% 30% 70% 40%"]
            }}
            transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
          />
        </motion.div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import { MessageSquare, Sparkles, PackageCheck } from "lucide-react";

const steps = [
  {
    icon: MessageSquare,
    title: "1. Você agenda",
    description: "Chame no WhatsApp, defina o serviço e nós combinamos a retirada.",
  },
  {
    icon: Sparkles,
    title: "2. Nós cuidamos",
    description: "Lavamos, secamos e passamos suas roupas com produtos premium e muito carinho.",
  },
  {
    icon: PackageCheck,
    title: "3. Pronto pra usar",
    description: "Entregamos tudo perfeitamente embalado, dobrado e super cheiroso.",
  },
];

export function HowItWorks() {
  return (
    <section id="como-funciona" className="bg-white px-4 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 text-center">
          <h2 className="text-3xl font-bold text-brand-dark sm:text-4xl">Como Funciona?</h2>
          <p className="mt-4 text-lg text-gray-600">Simples, prático e sem sair de casa.</p>
        </div>

        <div className="grid grid-cols-1 gap-12 md:grid-cols-3 relative">
          
          {/* Linha conectora visível apenas no desktop */}
          <div className="absolute top-12 left-1/6 right-1/6 h-0.5 border-t-2 border-dashed border-brand-light hidden md:block z-0" />

          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="relative z-10 flex flex-col items-center text-center"
            >
              <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-brand-light text-brand-medium shadow-md transition-transform hover:scale-110 border-4 border-white">
                <step.icon className="h-10 w-10" />
              </div>
              <h3 className="mb-3 text-2xl font-bold text-gray-900">{step.title}</h3>
              <p className="text-gray-600 leading-relaxed max-w-xs">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

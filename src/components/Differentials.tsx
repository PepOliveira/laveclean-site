"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

const differentials = [
  "Entrega rápida",
  "Roupas embaladas e protegidas",
  "Produtos de alta qualidade",
  "Atendimento personalizado",
];

export function Differentials() {
  return (
    <section id="diferenciais" className="bg-white px-4 py-24">
      <div className="mx-auto max-w-5xl">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="mb-6 text-3xl font-bold text-brand-dark sm:text-4xl">
              Por que escolher a nossa lavanderia?
            </h2>
            <p className="mb-8 text-xl text-brand-medium font-medium">
              “Mais do que lavar roupas, entregamos cuidado e praticidade.”
            </p>
            
            <ul className="space-y-4">
              {differentials.map((item, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.15 }}
                  className="flex items-center gap-4 text-lg text-gray-700"
                >
                  <CheckCircle2 className="h-6 w-6 text-brand-whatsapp flex-shrink-0" />
                  <span>{item}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative h-96 overflow-hidden rounded-3xl bg-brand-light shadow-xl"
          >
            {/* Using a solid color or subtle gradient as a placeholder for a clean clothes image */}
            <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-tr from-brand-medium to-brand-light text-white opacity-90 p-12 text-center text-2xl font-semibold">
              <span className="drop-shadow-md">A arte de cuidar das suas roupas</span>
            </div>
            {/* If there was an image, we would use Next.js Image component here */}
          </motion.div>

        </div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";

export function About() {
  return (
    <section id="sobre" className="bg-white px-4 py-24 text-center">
      <div className="mx-auto max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="mb-8 text-3xl font-bold text-brand-dark sm:text-4xl">
            Sobre Nós
          </h2>
          <p className="text-xl leading-relaxed text-gray-700">
            Somos uma lavanderia especializada em oferecer praticidade no seu dia a dia. 
            Trabalhamos com produtos de qualidade, garantindo limpeza, cuidado e 
            proteção para suas roupas.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

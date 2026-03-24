"use client";

import { motion } from "framer-motion";
import { Shirt, Sparkles, Bed, Wind, Droplet } from "lucide-react";

const services = [
  {
    title: "Lavagem do dia a dia",
    icon: Shirt,
    description: "Cuidado essencial para as roupas que você mais usa.",
  },
  {
    title: "Roupas delicadas",
    icon: Sparkles,
    description: "Lavagem suave para tecidos que exigem atenção especial.",
  },
  {
    title: "Edredons e cobertores",
    icon: Bed,
    description: "Higienização profunda para peças volumosas.",
  },
  {
    title: "Passadoria",
    icon: Wind,
    description: "Roupas passadas com perfeição e prontas para uso.",
  },
  {
    title: "Lavagem a seco",
    icon: Droplet,
    description: "Limpeza especializada para preservar peças estruturadas.",
  },
];

export function Services() {
  return (
    <section id="servicos" className="bg-brand-light px-4 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 text-center">
          <h2 className="text-3xl font-bold text-brand-dark sm:text-4xl">Nossos Serviços</h2>
          <p className="mt-4 text-lg text-gray-600">O cuidado ideal para cada tipo de peça</p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group rounded-2xl bg-white p-8 text-center shadow-sm transition-all hover:-translate-y-1 hover:shadow-md"
            >
              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-brand-light text-brand-medium transition-colors group-hover:bg-brand-medium group-hover:text-white">
                <service.icon className="h-8 w-8" />
              </div>
              <h3 className="mb-3 text-xl font-semibold text-brand-dark">{service.title}</h3>
              <p className="text-gray-600">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

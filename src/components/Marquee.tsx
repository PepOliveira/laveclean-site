"use client";
import { motion } from "framer-motion";
import { Shirt, Truck, Sparkles, Clock } from "lucide-react";

export function Marquee() {
  const items = [
    { text: "Roupas Hipoalergênicas", icon: Sparkles },
    { text: "Serviço Leva e Traz", icon: Truck },
    { text: "Cuidado Artesanal Especializado", icon: Shirt },
    { text: "Entrega Express", icon: Clock },
  ];

  // Duplicar os itens algumas vezes para criar o loop ininterrupto
  const loopItems = [...items, ...items, ...items, ...items];

  return (
    <div className="bg-brand-dark py-4 overflow-hidden flex items-center text-white border-y border-brand-medium">
      <motion.div
        className="flex space-x-12 px-6 whitespace-nowrap"
        animate={{ x: [0, -2000] }}
        transition={{
          repeat: Infinity,
          ease: "linear",
          duration: 30,
        }}
      >
        {loopItems.map((Item, i) => (
          <div key={i} className="flex items-center gap-2 font-semibold text-sm sm:text-base tracking-wide uppercase">
            <Item.icon className="h-4 w-4 sm:h-5 sm:w-5 text-brand-medium" />
            <span>{Item.text}</span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}

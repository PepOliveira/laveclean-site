"use client";

import { Phone, MessageCircle } from "lucide-react";
import { motion } from "framer-motion";

const InstagramSVG = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="32"
    height="32"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-8 w-8"
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

export function Contact() {
  const whatsappNumber = "5515996606503";
  const formattedNumber = "(15) 99660-6503";
  const fixNumber = "(15) 2104-1112";

  return (
    <section id="contato" className="bg-white px-4 py-24">
      <div className="mx-auto max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="mb-12 text-3xl font-bold text-brand-dark sm:text-4xl">
            Entre em Contato
          </h2>

          <div className="grid gap-8 sm:grid-cols-3">

            {/* WhatsApp */}
            <motion.a
              href={`https://wa.me/${whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
              className="group flex flex-col items-center gap-4 rounded-2xl bg-brand-light p-8 transition-all hover:bg-brand-whatsapp hover:text-white border-2 border-brand-whatsapp"
            >
              <div className="flex p-4 rounded-full bg-brand-whatsapp text-white group-hover:bg-white group-hover:text-brand-whatsapp transition-colors shadow-lg">
                <MessageCircle className="h-8 w-8" />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2 group-hover:text-white text-gray-900">WhatsApp</h3>
                <p className="text-gray-600 group-hover:text-white/90">{formattedNumber}</p>
              </div>
            </motion.a>

            {/* Instagram */}
            <a
              href="https://www.instagram.com/lavecleansorocaba/"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col items-center gap-4 rounded-2xl bg-brand-light/50 p-8 transition-all hover:bg-gradient-to-tr hover:from-yellow-400 hover:via-pink-500 hover:to-purple-500 hover:text-white"
            >
              <div className="flex p-4 rounded-full bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-500 text-white group-hover:bg-none group-hover:bg-white group-hover:text-pink-500 transition-colors">
                <InstagramSVG />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2 group-hover:text-white text-gray-900">Instagram</h3>
                <p className="text-gray-600 group-hover:text-white/90">@lavanderialavecleanSorocaba</p>
              </div>
            </a>

            {/* Telefone */}
            <a
              href={`tel:${whatsappNumber}`}
              className="group flex flex-col items-center gap-4 rounded-2xl bg-brand-light/50 p-8 transition-all hover:bg-brand-medium hover:text-white"
            >
              <div className="flex p-4 rounded-full bg-brand-medium text-white group-hover:bg-white group-hover:text-brand-medium transition-colors">
                <Phone className="h-8 w-8" />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2 group-hover:text-white text-gray-900">Telefone</h3>
                <p className="text-gray-600 group-hover:text-white/90">{fixNumber}</p>
              </div>
            </a>

          </div>
        </motion.div>
      </div>
    </section>
  );
}

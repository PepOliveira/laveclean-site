"use client";

import { motion } from "framer-motion";

export function Location() {
  const mapUrl = "https://www.google.com/maps?q=Av.+São+Paulo,+597+-+Além+da+Ponte,+Sorocaba+-+SP,+18013000&output=embed";

  return (
    <section id="location" className="bg-brand-light px-4 py-24">
      <div className="mx-auto max-w-5xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="mb-8 text-3xl font-bold text-brand-dark sm:text-4xl">
            Onde Estamos
          </h2>
          
          <div className="overflow-hidden rounded-2xl shadow-lg ring-1 ring-gray-900/5">
            <iframe
              src={mapUrl}
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Localização da Lavanderia"
            />
          </div>
          
          <p className="mt-6 text-lg text-gray-700">
            Av. São Paulo, 597 - Além da Ponte, Sorocaba - SP, 18013-000
          </p>
        </motion.div>
      </div>
    </section>
  );
}

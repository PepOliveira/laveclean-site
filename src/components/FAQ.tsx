"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "Vocês buscam as roupas em casa?",
    answer: "Sim! Trabalhamos com sistema de leva e traz para maior conveniência. O valor da entrega é combinado na hora do atendimento pelo WhatsApp, dependendo da sua localização."
  },
  {
    question: "Qual o prazo padrão de entrega?",
    answer: "A maioria das peças do dia a dia fica pronta e entregue em até 48 horas. Peças pesadas (como edredons) podem levar até 3 dias úteis para garantir a secagem perfeita."
  },
  {
    question: "Lavam tênis e peças delicadas?",
    answer: "Com certeza! Temos especialistas e maquinário adequado para limpar tênis e higienizar peças de tecidos muito delicados com total segurança."
  },
  {
    question: "Como funciona a higienização de manchas?",
    answer: "Ao recebermos suas roupas, fazemos uma triagem. Tratamos as manchas com produtos pontuais e específicos de alta tecnologia, aumentando muito as chances de remoção sem danificar o tecido."
  }
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="bg-brand-light/20 px-4 py-24">
      <div className="mx-auto max-w-3xl">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold text-brand-dark sm:text-4xl">Dúvidas Frequentes</h2>
          <p className="mt-4 text-lg text-gray-600">Tudo o que você precisa saber sobre nosso serviço.</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className="rounded-2xl border border-gray-200 bg-white overflow-hidden"
            >
              <button
                onClick={() => toggle(index)}
                className="flex w-full items-center justify-between px-6 py-5 text-left transition-colors hover:bg-gray-50 focus:outline-none"
              >
                <span className="font-semibold text-gray-900 text-lg">{faq.question}</span>
                <motion.div
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <ChevronDown className="h-5 w-5 text-gray-500" />
                </motion.div>
              </button>
              
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-6 pb-5 text-gray-600 leading-relaxed border-t border-gray-100 mt-2 pt-4">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

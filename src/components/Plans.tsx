"use client";
import { Check } from "lucide-react";

const plans = [
  {
    name: "Cesto Mensal P",
    desc: "Ideal para quem mora sozinho",
    price: "Consulte",
    features: ["Até 15kg por mês", "Leva e Traz grátis", "Entrega semanal"],
  },
  {
    name: "Cesto Mensal M",
    desc: "Perfeito para casais",
    price: "Consulte",
    features: ["Até 30kg por mês", "Leva e Traz grátis", "Entrega semanal", "Prioridade na passadoria"],
    popular: true,
  },
  {
    name: "Cesto Família",
    desc: "Para a família toda",
    price: "Consulte",
    features: ["Até 60kg por mês", "Leva e Traz grátis", "Entrega 2x na semana", "Cuidado especial para bebês"],
  }
];

export function Plans() {
  return (
    <section id="planos" className="bg-brand-light/30 px-4 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 text-center">
          <h2 className="text-3xl font-bold text-brand-dark sm:text-4xl">Planos Mensais</h2>
          <p className="mt-4 text-lg text-gray-600">Economize tempo e dinheiro com nossos planos recorrentes.</p>
        </div>
        
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3 lg:gap-12 items-center">
          {plans.map((plan, i) => (
            <div key={i} className={`relative flex flex-col p-8 rounded-[2.5rem] ${plan.popular ? 'bg-brand-dark text-white ring-4 ring-brand-medium/50 scale-100 md:scale-105 shadow-2xl z-10' : 'bg-white text-gray-900 shadow-xl shadow-gray-200/50'}`}>
              {plan.popular && (
                <div className="absolute top-0 right-8 -translate-y-1/2 bg-brand-medium text-white px-5 py-1.5 rounded-full text-xs font-bold tracking-widest shadow-md">
                  MAIS ESCOLHIDO
                </div>
              )}
              <h3 className="text-2xl font-bold">{plan.name}</h3>
              <p className={`mt-2 ${plan.popular ? 'text-brand-light' : 'text-gray-500'}`}>{plan.desc}</p>
              
              <div className="my-8 flex items-baseline text-5xl font-extrabold">
                <span className="text-2xl font-medium mr-2">R$</span>
                {plan.price}
              </div>
              
              <ul className="mb-10 space-y-4 flex-1">
                {plan.features.map((feat, j) => (
                   <li key={j} className="flex items-center gap-3">
                     <Check className={`h-6 w-6 flex-shrink-0 p-1 rounded-full ${plan.popular ? 'bg-brand-medium text-white' : 'bg-brand-light text-brand-dark'}`} />
                     <span className="font-medium">{feat}</span>
                   </li>
                ))}
              </ul>
              
              <a 
                href="https://wa.me/5515996606503?text=Olá, quero saber mais sobre os Planos Mensais!" 
                target="_blank" 
                rel="noreferrer"
                className={`w-full py-4 rounded-2xl text-center font-bold transition-all text-lg shadow-sm hover:shadow-md hover:-translate-y-1 ${
                  plan.popular ? 'bg-brand-medium text-white hover:bg-white hover:text-brand-dark' : 'bg-brand-light/50 text-brand-dark hover:bg-brand-medium hover:text-white'
                }`}
              >
                Fazer Cotação
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

import { MapPin, Phone, MessageCircle } from "lucide-react";

const InstagramSVG = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-5 w-5"
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

export function Footer() {
  return (
    <footer className="bg-brand-dark pt-16 pb-8 text-brand-light font-medium">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-4 lg:gap-8 mb-12 border-b border-brand-light/10 pb-12">
          
          <div className="md:col-span-1">
            <div className="text-3xl font-extrabold text-white mb-6">
              Lave<span className="text-brand-medium">Clean</span>
            </div>
            <p className="text-brand-light/80 leading-relaxed">
              Mais do que lavar roupas, entregamos cuidado, praticidade e mais tempo livre para o seu dia a dia.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-bold text-white mb-6">Links Rápidos</h3>
            <ul className="space-y-4">
              <li><a href="#sobre" className="hover:text-white transition-colors">Sobre Nós</a></li>
              <li><a href="#servicos" className="hover:text-white transition-colors">Serviços</a></li>
              <li><a href="#planos" className="hover:text-white transition-colors">Planos Mensais</a></li>
              <li><a href="#faq" className="hover:text-white transition-colors">Dúvidas (FAQ)</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold text-white mb-6">Horário de Funcionamento</h3>
            <ul className="space-y-4 text-brand-light/80">
              <li className="flex justify-between"><span>Seg - Sex:</span> <span className="text-white">08:00 - 18:00</span></li>
              <li className="flex justify-between"><span>Sábado:</span> <span className="text-white">08:00 - 13:00</span></li>
              <li className="flex justify-between items-center">
                <span>Domingo:</span> 
                <span className="bg-red-500/20 text-red-300 px-2 py-0.5 rounded text-xs font-bold uppercase tracking-wider">Fechado</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold text-white mb-6">Contato</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-4 hover:text-white transition-colors">
                <MapPin className="h-5 w-5 text-brand-medium flex-shrink-0 mt-1" />
                <a href="https://maps.google.com/?q=Av.+São+Paulo,+597+-+Além+da+Ponte,+Sorocaba+-+SP,+18013-000" target="_blank" rel="noreferrer">
                  Av. São Paulo, 597 - Além da Ponte, Sorocaba - SP
                </a>
              </li>
              <li className="flex items-center gap-4 hover:text-white transition-colors">
                <MessageCircle className="h-5 w-5 text-brand-whatsapp flex-shrink-0" />
                <a href="https://wa.me/5515996606503" target="_blank" rel="noreferrer">(15) 99660-6503</a>
              </li>
              <li className="flex items-center gap-4 hover:text-white transition-colors">
                <Phone className="h-5 w-5 text-brand-medium flex-shrink-0" />
                <a href="tel:1521041112">(15) 2104-1112</a>
              </li>
            </ul>
          </div>

        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left text-brand-light/60 text-sm">
          <p>© {new Date().getFullYear()} LaveClean Lavanderia. Todos os direitos reservados.</p>
          <div className="flex items-center gap-4">
            <a href="https://www.instagram.com/lavecleansorocaba/" target="_blank" rel="noreferrer" className="bg-brand-light/10 p-2 rounded-full hover:bg-brand-medium hover:text-white transition-all">
              <InstagramSVG />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

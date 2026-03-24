"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setMobileMenuOpen(false); // Close mobile menu when clicking
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  const navLinks = [
    { name: "Sobre", id: "sobre" },
    { name: "Passo a Passo", id: "como-funciona" },
    { name: "Serviços", id: "servicos" },
    { name: "Planos", id: "planos" },
    { name: "Diferenciais", id: "diferenciais" },
  ];

  return (
    <>
      <div className="relative bg-brand-dark px-4 py-2 text-center text-sm font-medium text-white z-50">
        🎉 Primeira lavagem? Ganhe 15% de desconto no primeiro cesto! <a href="https://wa.me/5515996606503" target="_blank" rel="noopener noreferrer" className="underline hover:text-brand-light transition-colors ml-1">Chame no WhatsApp.</a>
      </div>
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          scrolled ? "bg-white/90 shadow-md backdrop-blur-md py-3" : "bg-white/80 py-4 lg:py-6"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
            <img 
              src="/logo.jpg" 
              alt="Logo LaveClean" 
              className="h-10 w-10 sm:h-14 sm:w-14 rounded-full object-cover shadow-sm border-2 border-brand-light/50" 
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
            />
            <div className="text-xl sm:text-3xl font-extrabold text-brand-dark">
              Lave<span className="text-brand-medium">Clean</span>
            </div>
          </div>
          
          {/* Desktop Nav */}
          <nav className="hidden lg:block">
            <ul className="flex gap-8 font-medium text-gray-700 items-center">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a href={`#${link.id}`} onClick={(e) => scrollToSection(e, link.id)} className="hover:text-brand-medium transition-colors">
                    {link.name}
                  </a>
                </li>
              ))}
              <li><a href="#contato" onClick={(e) => scrollToSection(e, 'contato')} className="bg-brand-medium text-white px-6 py-2.5 rounded-full hover:bg-brand-dark transition-colors shadow-sm">Contato</a></li>
            </ul>
          </nav>

          {/* Mobile Menu Toggle */}
          <button 
            className="lg:hidden p-2 text-brand-dark" 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
          </button>
        </div>

        {/* Mobile Nav Overlay */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden absolute top-full left-0 w-full bg-white shadow-xl overflow-hidden"
            >
              <ul className="flex flex-col px-6 py-4 pb-8 space-y-4 font-medium text-gray-800 text-lg border-t border-gray-100">
                {navLinks.map((link) => (
                  <li key={link.id} className="border-b border-gray-50 pb-2">
                    <a href={`#${link.id}`} onClick={(e) => scrollToSection(e, link.id)} className="block hover:text-brand-medium transition-colors">
                      {link.name}
                    </a>
                  </li>
                ))}
                <li className="pt-2">
                  <a href="#contato" onClick={(e) => scrollToSection(e, 'contato')} className="block text-center w-full bg-brand-medium text-white px-5 py-3 rounded-full hover:bg-brand-dark transition-colors">
                    Entre em Contato
                  </a>
                </li>
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}

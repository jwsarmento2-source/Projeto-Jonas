import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Clock, ShieldCheck, Zap } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative h-screen min-h-[700px] flex items-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1580674285054-bed31e145f59?auto=format&fit=crop&q=80&w=1600" 
          alt="Delivery em alta velocidade"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-2xl text-white"
        >
          <div className="inline-flex items-center gap-2 bg-primary/20 backdrop-blur-md border border-primary/30 text-primary-light px-4 py-1.5 rounded-full text-sm font-semibold mb-6">
            <Zap size={16} />
            <span>Entrega Expressa 24 Horas</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold leading-[1.1] mb-6">
            Sua encomenda no lugar certo, <span className="text-primary">na hora certa.</span>
          </h1>
          
          <p className="text-lg md:text-xl text-gray-300 mb-8 leading-relaxed">
            Mais de 9 anos de excelência em entregas e coletas rápidas. Agilidade, segurança e profissionalismo para sua empresa em São Paulo e Grande SP.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <a 
              href="#contato" 
              className="bg-primary hover:bg-primary-dark text-white px-8 py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 transition-all hover:translate-y-[-2px] shadow-lg shadow-primary/20"
            >
              Solicitar Agora
              <ArrowRight size={20} />
            </a>
            <div className="flex items-center gap-6 px-4">
              <div className="flex items-center gap-2">
                <Clock className="text-primary" size={20} />
                <span className="text-sm font-medium">Atendimento 24h</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="text-primary" size={20} />
                <span className="text-sm font-medium">100% Seguro</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Floating element for visual flair */}
      <motion.div 
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-10 right-10 hidden lg:block"
      >
        <div className="dark-glass p-6 rounded-2xl max-w-[200px]">
          <div className="text-3xl font-bold text-primary mb-1">9+ Anos</div>
          <p className="text-xs text-gray-400 font-medium uppercase tracking-wider">De atuação impecável no mercado</p>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;

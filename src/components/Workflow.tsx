import React from 'react';
import { motion } from 'framer-motion';
import { PhoneCall, Package, Truck, CheckCircle } from 'lucide-react';

const steps = [
  {
    icon: <PhoneCall size={32} />,
    title: '1. Solicitação',
    description: 'Você entra em contato via telefone ou WhatsApp e informa os detalhes da coleta e entrega.'
  },
  {
    icon: <Package size={32} />,
    title: '2. Coleta Rápida',
    description: 'Nosso profissional mais próximo retira sua encomenda no local combinado em tempo recorde.'
  },
  {
    icon: <Truck size={32} />,
    title: '3. Rota Otimizada',
    description: 'Utilizamos rotas inteligentes para garantir o transporte mais rápido e seguro até o destino.'
  },
  {
    icon: <CheckCircle size={32} />,
    title: '4. Entrega Concluída',
    description: 'Sua encomenda chega ao destino final com protocolo de recebimento e total segurança.'
  }
];

const Workflow = () => {
  return (
    <section className="py-24 bg-gray-50 overflow-hidden relative">
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-primary font-bold tracking-wider uppercase text-sm mb-4"
          >
            Processo de Trabalho
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-extrabold text-secondary"
          >
            Como funciona a nossa <span className="text-primary">logística</span>
          </motion.h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
          {/* Connecting line for desktop */}
          <div className="hidden md:block absolute top-12 left-[10%] right-[10%] h-[2px] bg-gray-200 border-dashed border-t-2"></div>

          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className="relative flex flex-col items-center text-center"
            >
              <div className="w-24 h-24 rounded-full bg-white border-4 border-gray-50 shadow-xl flex items-center justify-center text-primary mb-6 relative z-10 transition-transform duration-300 hover:scale-110 hover:border-primary/20">
                {step.icon}
              </div>
              <h4 className="text-xl font-bold text-secondary mb-3">{step.title}</h4>
              <p className="text-gray-600 leading-relaxed text-sm">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Workflow;

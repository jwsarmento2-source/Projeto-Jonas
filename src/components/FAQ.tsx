import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: "Qual é a área de cobertura das entregas?",
    answer: "Nossa área de cobertura principal abrange toda a cidade de São Paulo e a região da Grande SP. Também realizamos serviços para o interior e litoral mediante agendamento e cotação prévia."
  },
  {
    question: "Qual é o horário de atendimento?",
    answer: "Trabalhamos 24 horas por dia, 7 dias por semana (de segunda a segunda). Estamos sempre prontos para atender suas demandas logísticas, inclusive de madrugada e aos finais de semana."
  },
  {
    question: "Quais tipos de encomendas vocês transportam?",
    answer: "Transportamos desde documentos e pequenos pacotes até médios volumes. Atendemos farmácias, pizzarias, restaurantes, autopeças, escritórios e cartórios. Há restrições apenas para materiais perigosos ou inflamáveis não autorizados."
  },
  {
    question: "Como funciona o serviço de 'Fora da Capital'?",
    answer: "Para entregas fora da capital paulista, oferecemos uma tabela de preços diferenciada baseada na quilometragem e no tipo de veículo (moto ou utilitário). Basta entrar em contato com nossa central para um orçamento rápido."
  }
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-primary font-bold tracking-wider uppercase text-sm mb-4"
          >
            Tire suas dúvidas
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-extrabold text-secondary"
          >
            Perguntas <span className="text-primary">Frequentes</span>
          </motion.h3>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
            >
              <button
                onClick={() => toggleFaq(index)}
                className="w-full px-6 py-5 text-left flex justify-between items-center bg-white focus:outline-none"
              >
                <span className="font-bold text-lg text-secondary pr-8">{faq.question}</span>
                <motion.div
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="text-primary flex-shrink-0 bg-primary/10 p-1 rounded-full"
                >
                  <ChevronDown size={20} />
                </motion.div>
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    <div className="px-6 pb-5 text-gray-600 bg-white leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;

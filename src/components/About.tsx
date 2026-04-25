import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

const About = () => {
  const benefits = [
    "Atendimento 24 horas (Segunda a Segunda)",
    "Equipe altamente treinada e especializada",
    "Agendamento com hora marcada",
    "Foco total em agilidade e segurança",
    "Cobertura em São Paulo e Grande SP"
  ];

  return (
    <section id="sobre" className="py-24 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="lg:w-1/2 relative"
          >
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-primary/10 rounded-full blur-2xl"></div>
            <div className="absolute -bottom-8 -right-8 w-40 h-40 bg-primary/5 rounded-full blur-3xl"></div>
            <img 
              src="https://images.unsplash.com/photo-1517400508447-f8dd518b86db?auto=format&fit=crop&q=80&w=800" 
              alt="Nossa Equipe" 
              className="rounded-3xl shadow-2xl relative z-10 w-full object-cover aspect-[4/3]"
              loading="lazy"
            />
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2"
          >
            <h2 className="text-primary font-bold tracking-wider uppercase text-sm mb-4">Quem Somos</h2>
            <h3 className="text-4xl md:text-5xl font-extrabold text-secondary mb-8 leading-tight">
              Excelência em Logística há mais de <span className="text-primary text-outline">Nove Anos</span>
            </h3>
            
            <div className="space-y-6 text-gray-600 leading-relaxed mb-10 text-lg">
              <p>
                A <strong>Coopstar Express</strong> é uma empresa especializada no serviço de entregas e coletas que atua com destaque no mercado de São Paulo.
              </p>
              <p>
                Desempenhamos uma função vital para nossos parceiros: agilizar os processos logísticos, permitindo que sua empresa foque no que realmente importa enquanto nós garantimos que suas encomendas cheguem ao destino com segurança.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start gap-3 bg-white p-4 rounded-xl border border-gray-100 shadow-sm transition-hover hover:border-primary/20">
                  <CheckCircle2 className="text-primary shrink-0" size={20} />
                  <span className="text-sm font-semibold text-secondary">{benefit}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;

import React from 'react';
import { motion } from 'framer-motion';
import { Bike, Truck, Box, ArrowUpRight } from 'lucide-react';

const services = [
  {
    title: "Moto Frete",
    description: "Entregas rápidas de documentos e pequenos volumes, serviços bancários, cartórios e despachos em aeroportos.",
    icon: <Bike size={32} />,
    image: "https://images.unsplash.com/photo-1610419356673-9a3c9454f762?auto=format&fit=crop&q=80&w=800",
    color: "bg-red-500"
  },
  {
    title: "Delivery",
    description: "Serviço dedicado para farmácias, pizzarias, restaurantes e autopeças com o melhor custo-benefício do mercado.",
    icon: <Box size={32} />,
    image: "https://images.unsplash.com/photo-1586864387967-d02ef85d93e8?auto=format&fit=crop&q=80&w=800",
    color: "bg-black"
  },
  {
    title: "Fora da Capital",
    description: "Logística especializada para entregas e coletas fora de São Paulo. Consulte nossa tabela de preços diferenciada.",
    icon: <Truck size={32} />,
    image: "https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&q=80&w=800",
    color: "bg-red-700"
  }
];

const Services = () => {
  return (
    <section id="servicos" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-primary font-bold tracking-wider uppercase text-sm mb-4"
          >
            Nossos Serviços
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-extrabold text-secondary"
          >
            Soluções completas em <span className="text-primary">logística expressa</span>
          </motion.h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="group relative bg-gray-50 rounded-3xl overflow-hidden border border-gray-100 shadow-xl transition-all hover:shadow-2xl hover:border-primary/20"
            >
              <div className="h-64 overflow-hidden relative">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className={`absolute top-6 left-6 p-3 rounded-2xl text-white shadow-lg ${service.color}`}>
                  {service.icon}
                </div>
              </div>
              
              <div className="p-8">
                <h4 className="text-2xl font-bold text-secondary mb-4 flex items-center justify-between">
                  {service.title}
                  <ArrowUpRight className="text-gray-300 group-hover:text-primary transition-colors" />
                </h4>
                <p className="text-gray-600 leading-relaxed">
                  {service.description}
                </p>
                <button className="mt-8 text-primary font-bold flex items-center gap-2 group/btn">
                  Saiba mais 
                  <span className="w-8 h-[2px] bg-primary scale-x-0 group-hover/btn:scale-x-100 transition-transform origin-left"></span>
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;

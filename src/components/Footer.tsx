import React from 'react';
import { motion } from 'framer-motion';

const Footer = () => {
  return (
    <footer className="bg-secondary text-white py-12 border-t border-gray-800">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-2 mb-6 md:mb-0"
          >
            {/* Logo Vermelho */}
            <div className="bg-red-600 p-2 rounded-lg">
              <span className="text-white font-bold text-xl tracking-tighter">CS</span>
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-xl leading-tight text-white">
                COOPSTAR
              </span>
              <span className="text-[10px] tracking-[0.2em] font-medium -mt-1 text-red-500">
                EXPRESS
              </span>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-center md:text-right"
          >
            <p className="text-gray-400 text-sm">
              &copy; {new Date().getFullYear()} Coopstar Express. Todos os direitos reservados.
            </p>
            <p className="text-gray-500 text-xs mt-2">
              Desenvolvido com foco em alta performance e modernidade.
            </p>
          </motion.div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

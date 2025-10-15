import React from 'react';
import { motion } from 'framer-motion';
import { MetalPrice } from '../data/metalPrices';

interface MetalCardProps {
  metal: MetalPrice;
  index: number;
}

const MetalCard: React.FC<MetalCardProps> = ({ metal, index }) => {
  const isPositive = metal.change >= 0;
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 50, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ 
        duration: 0.6, 
        delay: index * 0.1,
        ease: "easeOut"
      }}
      whileHover={{ 
        scale: 1.05, 
        rotateY: 5,
        boxShadow: "0 20px 40px rgba(0,0,0,0.15)"
      }}
      className="bg-gradient-to-br from-white via-gray-50 to-blue-50 rounded-2xl p-6 shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-300 overflow-hidden relative group"
    >
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-yellow-200/20 to-transparent rounded-full -mr-16 -mt-16 group-hover:scale-110 transition-transform duration-500"></div>
      
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className={`w-12 h-12 rounded-full flex items-center justify-center shadow-lg ${
              metal.name === 'Or' ? 'bg-gradient-to-br from-yellow-400 to-yellow-600' :
              metal.name === 'Argent' ? 'bg-gradient-to-br from-gray-300 to-gray-500' :
              metal.name === 'Platine' ? 'bg-gradient-to-br from-gray-400 to-gray-600' :
              metal.name === 'Palladium' ? 'bg-gradient-to-br from-orange-400 to-orange-600' :
              'bg-gradient-to-br from-orange-600 to-red-600'
            }`}>
              <span className="text-white font-bold text-lg">{metal.symbol.charAt(0)}</span>
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-800">{metal.name}</h3>
              <p className="text-sm text-gray-500">{metal.symbol}</p>
            </div>
          </div>
          
          <motion.div
            className={`px-3 py-1 rounded-full text-sm font-semibold ${
              isPositive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
            }`}
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            {isPositive ? '↗' : '↘'} {metal.changePercent.toFixed(2)}%
          </motion.div>
        </div>

        <div className="space-y-3">
          <div>
            <motion.p 
              className="text-3xl font-bold text-gray-900"
              animate={{ scale: [1, 1.02, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              {metal.price.toLocaleString('fr-FR', { minimumFractionDigits: 2 })}
            </motion.p>
            <p className="text-sm text-gray-500">{metal.unit}</p>
          </div>

          <div className={`flex items-center space-x-2 ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
            <span className="font-semibold">
              {isPositive ? '+' : ''}{metal.change.toFixed(2)} ({metal.changePercent.toFixed(2)}%)
            </span>
            <motion.div
              animate={{ x: [0, 3, 0] }}
              transition={{ duration: 1, repeat: Infinity }}
            >
              {isPositive ? '📈' : '📉'}
            </motion.div>
          </div>

          <div className="grid grid-cols-2 gap-4 mt-4">
            <div className="bg-gray-50 rounded-lg p-3">
              <p className="text-xs text-gray-500 uppercase tracking-wide">Haut</p>
              <p className="text-sm font-semibold text-gray-900">{metal.high.toFixed(2)}</p>
            </div>
            <div className="bg-gray-50 rounded-lg p-3">
              <p className="text-xs text-gray-500 uppercase tracking-wide">Bas</p>
              <p className="text-sm font-semibold text-gray-900">{metal.low.toFixed(2)}</p>
            </div>
          </div>

          <div className="flex justify-between items-center text-xs text-gray-500 mt-3">
            <span>Volume: {metal.volume}</span>
            <span>Temps réel</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default MetalCard;

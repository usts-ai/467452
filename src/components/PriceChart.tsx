import React from 'react';
import { motion } from 'framer-motion';
import { PriceHistory } from '../data/metalPrices';

interface PriceChartProps {
  data: PriceHistory[];
  title: string;
}

const PriceChart: React.FC<PriceChartProps> = ({ data, title }) => {
  const maxPrice = Math.max(...data.map(d => d.price));
  const minPrice = Math.min(...data.map(d => d.price));
  const priceRange = maxPrice - minPrice;

  const pathData = data.map((point, index) => {
    const x = (index / (data.length - 1)) * 100;
    const y = 100 - ((point.price - minPrice) / priceRange) * 100;
    return `${index === 0 ? 'M' : 'L'} ${x} ${y}`;
  }).join(' ');

  const currentPrice = data[data.length - 1]?.price || 0;
  const previousPrice = data[data.length - 2]?.price || 0;
  const priceChange = currentPrice - previousPrice;
  const isPositive = priceChange >= 0;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, delay: 0.3 }}
      className="bg-gradient-to-br from-white via-blue-50 to-indigo-100 rounded-2xl p-6 shadow-xl border border-blue-100 h-full"
    >
      <div className="flex justify-between items-start mb-6">
        <div>
          <h3 className="text-xl font-bold text-gray-800 mb-2">{title}</h3>
          <div className="flex items-center space-x-3">
            <span className="text-2xl font-bold text-gray-900">
              ${currentPrice.toLocaleString('fr-FR', { minimumFractionDigits: 2 })}
            </span>
            <span className={`flex items-center space-x-1 text-sm font-semibold ${
              isPositive ? 'text-green-600' : 'text-red-600'
            }`}>
              <span>{isPositive ? '↗' : '↘'}</span>
              <span>{isPositive ? '+' : ''}{priceChange.toFixed(2)}</span>
            </span>
          </div>
        </div>
        
        <div className="flex space-x-2">
          {['1J', '7J', '1M', '3M', '1A'].map((period) => (
            <motion.button
              key={period}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className={`px-3 py-1 rounded-lg text-xs font-medium transition-all duration-200 ${
                period === '1M' ? 'bg-blue-600 text-white shadow-lg' : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
              }`}
            >
              {period}
            </motion.button>
          ))}
        </div>
      </div>

      <div className="relative h-48 mb-4">
        <svg 
          viewBox="0 0 100 100" 
          className="w-full h-full"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="chartGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.3"/>
              <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.05"/>
            </linearGradient>
          </defs>
          
          <motion.path
            d={`${pathData} L 100 100 L 0 100 Z`}
            fill="url(#chartGradient)"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2, ease: "easeInOut" }}
          />
          
          <motion.path
            d={pathData}
            fill="none"
            stroke="#3B82F6"
            strokeWidth="0.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2, ease: "easeInOut" }}
          />

          {data.map((point, index) => {
            const x = (index / (data.length - 1)) * 100;
            const y = 100 - ((point.price - minPrice) / priceRange) * 100;
            return (
              <motion.circle
                key={index}
                cx={x}
                cy={y}
                r="0.8"
                fill="#3B82F6"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: index * 0.1, duration: 0.3 }}
                className="hover:r-2 transition-all duration-200"
              />
            );
          })}
        </svg>
      </div>

      <div className="grid grid-cols-3 gap-4 text-center">
        <div className="bg-white/50 rounded-lg p-3">
          <p className="text-xs text-gray-500 uppercase tracking-wide">Max</p>
          <p className="text-sm font-bold text-gray-800">${maxPrice.toFixed(2)}</p>
        </div>
        <div className="bg-white/50 rounded-lg p-3">
          <p className="text-xs text-gray-500 uppercase tracking-wide">Min</p>
          <p className="text-sm font-bold text-gray-800">${minPrice.toFixed(2)}</p>
        </div>
        <div className="bg-white/50 rounded-lg p-3">
          <p className="text-xs text-gray-500 uppercase tracking-wide">Variation</p>
          <p className={`text-sm font-bold ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
            {((priceChange / previousPrice) * 100).toFixed(2)}%
          </p>
        </div>
      </div>
    </motion.div>
  );
};

export default PriceChart;

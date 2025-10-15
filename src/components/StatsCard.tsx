import React from 'react';
import { motion } from 'framer-motion';

interface StatsCardProps {
  title: string;
  value: string;
  subtitle: string;
  icon: string;
  trend?: 'up' | 'down' | 'neutral';
  index: number;
}

const StatsCard: React.FC<StatsCardProps> = ({ title, value, subtitle, icon, trend = 'neutral', index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30, rotateX: -15 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{ 
        duration: 0.6, 
        delay: index * 0.15,
        ease: "easeOut"
      }}
      whileHover={{ 
        scale: 1.05,
        rotateY: 5,
        boxShadow: "0 25px 50px rgba(0,0,0,0.15)"
      }}
      className="bg-gradient-to-br from-white via-gray-50 to-blue-50 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 group relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-blue-200/30 to-transparent rounded-full -mr-10 -mt-10 group-hover:scale-125 transition-transform duration-500"></div>
      
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <motion.div
              className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-md"
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-2xl">{icon}</span>
            </motion.div>
            <div>
              <h3 className="text-sm font-medium text-gray-600 uppercase tracking-wide">{title}</h3>
            </div>
          </div>

          {trend !== 'neutral' && (
            <motion.div
              className={`p-2 rounded-full ${
                trend === 'up' ? 'bg-green-100' : 'bg-red-100'
              }`}
              animate={{ y: [0, -2, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <svg 
                className={`w-4 h-4 ${trend === 'up' ? 'text-green-600' : 'text-red-600'}`}
                fill="currentColor" 
                viewBox="0 0 24 24"
              >
                {trend === 'up' ? (
                  <path d="M7 14l5-5 5 5z"/>
                ) : (
                  <path d="M7 10l5 5 5-5z"/>
                )}
              </svg>
            </motion.div>
          )}
        </div>

        <div className="mb-3">
          <motion.p 
            className="text-3xl font-bold text-gray-900 mb-1"
            animate={{ scale: [1, 1.02, 1] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            {value}
          </motion.p>
          <p className="text-sm text-gray-500">{subtitle}</p>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className={`w-2 h-2 rounded-full animate-pulse ${
              trend === 'up' ? 'bg-green-400' : 
              trend === 'down' ? 'bg-red-400' : 'bg-blue-400'
            }`}></div>
            <span className="text-xs text-gray-500">Temps réel</span>
          </div>

          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="text-blue-600 hover:text-blue-800 transition-colors duration-200"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default StatsCard;

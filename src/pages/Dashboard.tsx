import React from 'react';
import { motion } from 'framer-motion';
import { metalPricesData, goldPriceHistory, marketStats } from '../data/metalPrices';
import MetalCard from '../components/MetalCard';
import PriceChart from '../components/PriceChart';
import StatsCard from '../components/StatsCard';

const Dashboard: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1
    }
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-100"
    >
      {/* Hero Section avec Image de fond */}
      <motion.section
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
        className="relative py-16 mb-12 overflow-hidden"
      >
        <div 
          className="absolute inset-0 bg-gradient-to-r from-[#002D62]/90 via-[#003875]/80 to-[#002D62]/90"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        ></div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ y: -30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-4xl md:text-6xl font-bold text-white mb-6"
          >
            Tableau de Bord
            <span className="block text-yellow-300 text-2xl md:text-3xl mt-2">
              Cours des Métaux Précieux
            </span>
          </motion.h1>
          
          <motion.p
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-xl text-blue-100 max-w-3xl mx-auto mb-8"
          >
            Surveillez en temps réel les fluctuations des cours de l'or, argent, platine et autres métaux précieux avec notre interface WordPress premium.
          </motion.p>
          
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="flex flex-wrap justify-center gap-4"
          >
            <div className="bg-white/20 backdrop-blur-md rounded-full px-6 py-3 text-white font-semibold">
              📊 Données en Temps Réel
            </div>
            <div className="bg-white/20 backdrop-blur-md rounded-full px-6 py-3 text-white font-semibold">
              📱 Interface Responsive
            </div>
            <div className="bg-white/20 backdrop-blur-md rounded-full px-6 py-3 text-white font-semibold">
              ⚙️ Configuration Facile
            </div>
          </motion.div>
        </div>
      </motion.section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        {/* Statistiques du Marché */}
        <motion.section variants={itemVariants} className="mb-12">
          <motion.h2
            className="text-2xl font-bold text-gray-800 mb-8 text-center"
            animate={{ scale: [1, 1.02, 1] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            📈 Aperçu du Marché
          </motion.h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            <StatsCard
              title="Valeur Totale"
              value={marketStats.totalValue}
              subtitle="Portefeuille global"
              icon="💰"
              trend="up"
              index={0}
            />
            <StatsCard
              title="Volume Quotidien"
              value={marketStats.dailyVolume}
              subtitle="Dernières 24h"
              icon="📊"
              trend="up"
              index={1}
            />
            <StatsCard
              title="Investisseurs Actifs"
              value={marketStats.activeInvestors.toString()}
              subtitle="Utilisateurs connectés"
              icon="👥"
              trend="neutral"
              index={2}
            />
            <StatsCard
              title="Statut du Marché"
              value={marketStats.marketStatus}
              subtitle={marketStats.topGainer}
              icon="🟢"
              trend="up"
              index={3}
            />
          </div>
        </motion.section>

        {/* Graphique Principal */}
        <motion.section variants={itemVariants} className="mb-12">
          <motion.h2
            className="text-2xl font-bold text-gray-800 mb-8 text-center"
            animate={{ scale: [1, 1.02, 1] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            📈 Évolution de l'Or (15 derniers jours)
          </motion.h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <PriceChart data={goldPriceHistory} title="Cours de l'Or (USD/oz)" />
            </div>
            
            <div className="space-y-4">
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-6 border border-green-200"
              >
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold">📈</span>
                  </div>
                  <h3 className="font-bold text-gray-800">Tendance Haussière</h3>
                </div>
                <p className="text-sm text-gray-600">
                  L'or montre une tendance positive avec une hausse de +0.57% aujourd'hui.
                </p>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.02 }}
                className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-6 border border-blue-200"
              >
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold">🔔</span>
                  </div>
                  <h3 className="font-bold text-gray-800">Alerte de Prix</h3>
                </div>
                <p className="text-sm text-gray-600">
                  Configurez des alertes personnalisées pour ne manquer aucune opportunité.
                </p>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.02 }}
                className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl p-6 border border-purple-200"
              >
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-10 h-10 bg-purple-500 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold">⚙️</span>
                  </div>
                  <h3 className="font-bold text-gray-800">Paramètres</h3>
                </div>
                <p className="text-sm text-gray-600">
                  Personnalisez l'affichage selon vos besoins depuis l'admin WordPress.
                </p>
              </motion.div>
            </div>
          </div>
        </motion.section>

        {/* Cours des Métaux */}
        <motion.section variants={itemVariants}>
          <motion.h2
            className="text-2xl font-bold text-gray-800 mb-8 text-center"
            animate={{ scale: [1, 1.02, 1] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            💎 Cours des Métaux Précieux
          </motion.h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {metalPricesData.map((metal, index) => (
              <MetalCard key={metal.symbol} metal={metal} index={index} />
            ))}
          </div>
        </motion.section>

        {/* Section Fonctionnalités WordPress */}
        <motion.section
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="mt-20"
        >
          <div className="bg-gradient-to-r from-[#002D62] to-[#2E7D32] rounded-3xl p-8 md:p-12 text-white relative overflow-hidden">
            <div 
              className="absolute inset-0 opacity-10"
              style={{
                backgroundImage: `url('https://images.unsplash.com/photo-1559526324-4b87b5e36e44?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')`,
                backgroundSize: 'cover',
                backgroundPosition: 'center'
              }}
            ></div>
            
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                <motion.h2
                  className="text-3xl md:text-4xl font-bold mb-6"
                  animate={{ scale: [1, 1.02, 1] }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  🚀 Fonctionnalités Premium
                </motion.h2>
                <p className="text-lg text-blue-100 mb-8">
                  Intégrez facilement ce dashboard sur votre site WordPress avec notre plugin avancé.
                </p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { icon: '⚡', title: 'Installation Rapide', desc: 'Configuration en 2 minutes' },
                    { icon: '📱', title: 'Responsive Design', desc: 'Parfait sur tous les appareils' },
                    { icon: '🎨', title: 'Personnalisable', desc: 'Couleurs et styles modifiables' },
                    { icon: '🔄', title: 'Mise à jour Auto', desc: 'Données toujours actualisées' }
                  ].map((feature, index) => (
                    <motion.div
                      key={feature.title}
                      whileHover={{ scale: 1.05 }}
                      className="bg-white/10 backdrop-blur-md rounded-lg p-4"
                    >
                      <div className="flex items-center space-x-3">
                        <span className="text-2xl">{feature.icon}</span>
                        <div>
                          <h4 className="font-semibold">{feature.title}</h4>
                          <p className="text-sm text-blue-200">{feature.desc}</p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              <motion.div
                className="text-center"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 inline-block">
                  <div className="text-6xl mb-4">💻</div>
                  <h3 className="text-xl font-bold mb-4">Interface d'Administration</h3>
                  <p className="text-blue-100 mb-6">
                    Gérez tous les paramètres depuis votre tableau de bord WordPress
                  </p>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-yellow-400 text-gray-900 px-6 py-3 rounded-full font-semibold hover:bg-yellow-300 transition-all duration-300 shadow-lg"
                  >
                    Voir la Documentation
                  </motion.button>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.section>
      </div>
    </motion.div>
  );
};

export default Dashboard;

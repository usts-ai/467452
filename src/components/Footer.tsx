import React from 'react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  const socialLinks = [
    { name: 'LinkedIn', icon: '💼', url: '#' },
    { name: 'Twitter', icon: '🐦', url: '#' },
    { name: 'Facebook', icon: '📘', url: '#' },
    { name: 'Instagram', icon: '📷', url: '#' }
  ];

  const footerLinks = [
    { section: 'Produit', links: ['Fonctionnalités', 'Tarifs', 'API', 'Documentation'] },
    { section: 'Support', links: ['Centre d\'aide', 'Contact', 'Formation', 'Communauté'] },
    { section: 'Entreprise', links: ['À propos', 'Carrières', 'Partenaires', 'Presse'] }
  ];

  return (
    <motion.footer
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.5 }}
      className="bg-gradient-to-t from-[#002D62] via-[#003875] to-[#002D62] text-white mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="col-span-1 lg:col-span-1"
          >
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 via-yellow-500 to-yellow-600 rounded-xl flex items-center justify-center shadow-lg">
                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-bold">GoldTracker Pro</h3>
                <p className="text-blue-200 text-sm">Plugin WordPress</p>
              </div>
            </div>
            <p className="text-blue-100 mb-6 leading-relaxed">
              La solution complète pour afficher et suivre les cours des métaux précieux sur votre site WordPress avec style et précision.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.name}
                  href={social.url}
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-10 h-10 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center hover:bg-white/20 transition-all duration-300"
                  title={social.name}
                >
                  <span className="text-lg">{social.icon}</span>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {footerLinks.map((section, index) => (
            <motion.div
              key={section.section}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
            >
              <h4 className="text-lg font-semibold mb-4 text-yellow-300">{section.section}</h4>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link}>
                    <motion.a
                      href="#"
                      className="text-blue-100 hover:text-white transition-colors duration-300 text-sm"
                      whileHover={{ x: 5 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      {link}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="border-t border-blue-400/20 pt-8"
        >
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex items-center space-x-6 text-sm text-blue-100">
              <motion.span
                whileHover={{ scale: 1.05 }}
                className="flex items-center space-x-2"
              >
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span>Données en temps réel</span>
              </motion.span>
              <span>•</span>
              <span>API sécurisée</span>
              <span>•</span>
              <span>Support 24/7</span>
            </div>

            <div className="text-sm text-blue-100">
              <p>&copy; 2024 GoldTracker Pro. Tous droits réservés.</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row justify-between items-center mt-6 pt-6 border-t border-blue-400/10 text-xs text-blue-200 space-y-2 sm:space-y-0">
            <div className="flex space-x-6">
              {['Politique de confidentialité', 'Conditions d\'utilisation', 'Cookies', 'Mentions légales'].map((item) => (
                <motion.a
                  key={item}
                  href="#"
                  className="hover:text-white transition-colors duration-300"
                  whileHover={{ y: -1 }}
                >
                  {item}
                </motion.a>
              ))}
            </div>
            <motion.p
              animate={{ opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-yellow-300"
            >
              ⚡ Powered by WordPress & React
            </motion.p>
          </div>
        </motion.div>
      </div>
    </motion.footer>
  );
};

export default Footer;

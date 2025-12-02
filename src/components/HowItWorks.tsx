import React from 'react';
import { motion } from 'framer-motion';

const HowItWorks: React.FC = () => {
  const steps = [
    {
      number: '01',
      title: 'Inscription et vérification',
      description:
        'Créez votre compte et vérifiez votre identité en quelques minutes avec nos outils sécurisés.',
      icon: '👤',
    },
    {
      number: '02',
      title: 'Recherche de gardien',
      description:
        'Trouvez le gardien idéal près de chez vous grâce à notre système de géolocalisation.',
      icon: '🔍',
    },
    {
      number: '03',
      title: 'Dépôt d\'objet',
      description:
        'Prenez des photos, signez le contrat numérique et déposez votre objet en toute sécurité.',
      icon: '📦',
    },
    {
      number: '04',
      title: 'Garde et suivi',
      description:
        'Suivez votre objet en temps réel et recevez des notifications à chaque étape importante.',
      icon: '🛡️',
    },
    {
      number: '05',
      title: 'Restitution',
      description:
        'Récupérez votre objet facilement et laissez un avis pour aider la communauté.',
      icon: '✅',
    },
  ];

  return (
    <section
      id="comment-ca-marche"
      className="py-20 bg-white"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Comment ça
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#E60023] to-[#FF6F00]">
              marche ?
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Un processus simple et sécurisé en 5 étapes
          </p>
        </motion.div>

        <div className="relative">
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-[#E60023] to-[#FF6F00] transform -translate-x-1/2" />

          <div className="space-y-12 lg:space-y-20">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`flex flex-col lg:flex-row items-center gap-8 ${
                  index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                }`}
              >
                <div className="flex-1">
                  <div className="bg-gradient-to-br from-[#E60023] to-[#FF6F00] rounded-2xl p-8 shadow-xl">
                    <div className="text-6xl mb-4">{step.icon}</div>
                    <div className="text-white/20 text-8xl font-bold absolute -top-4 -right-4">
                      {step.number}
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-4 relative z-10">
                      {step.title}
                    </h3>
                    <p className="text-white/90 leading-relaxed relative z-10">
                      {step.description}
                    </p>
                  </div>
                </div>

                <div className="lg:w-20 lg:h-20 w-16 h-16 rounded-full bg-gradient-to-br from-[#E60023] to-[#FF6F00] flex items-center justify-center text-white font-bold text-xl lg:text-2xl shadow-lg relative z-10">
                  {step.number}
                </div>

                <div className="flex-1 hidden lg:block" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;

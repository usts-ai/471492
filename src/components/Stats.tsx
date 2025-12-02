import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const AnimatedNumber: React.FC<{ value: number; suffix?: string }> = ({
  value,
  suffix = '',
}) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <span ref={ref}>
      {isInView ? (
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          {value}
          {suffix}
        </motion.span>
      ) : (
        '0' + suffix
      )}
    </span>
  );
};

const Stats: React.FC = () => {
  const stats = [
    { label: 'Objets gardés', value: 10000, suffix: '+' },
    { label: 'Gardiens actifs', value: 5000, suffix: '+' },
    { label: 'Taux de satisfaction', value: 98, suffix: '%' },
    { label: 'Villes couvertes', value: 150, suffix: '+' },
  ];

  return (
    <section className="py-20 bg-gradient-to-r from-[#E60023] to-[#FF6F00]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center"
            >
              <div className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-2">
                <AnimatedNumber value={stat.value} suffix={stat.suffix} />
              </div>
              <div className="text-white/90 text-sm sm:text-base font-medium">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;

import React from 'react';
import { motion } from 'motion/react';
import { Users, Home, Key, MapPin } from 'lucide-react';

const stats = [
  { value: '150+', label: 'Families Helped', icon: Users },
  { value: '$75M+', label: 'In Sales Volume', icon: Home },
  { value: '500+', label: 'Properties Sold', icon: Key },
  { value: '20+', label: 'Communities Served', icon: MapPin },
];

export default function Stats() {
  return (
    <section className="py-12 px-6 lg:px-12 w-full bg-[#f9f7f1]">
      <div className="max-w-[1400px] mx-auto bg-[#0a041a] rounded-2xl py-12 px-8 lg:px-16 flex flex-col md:flex-row items-center justify-between gap-10 md:gap-4 shadow-xl">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div 
              key={index}
              className="flex items-center gap-5 w-full md:w-auto justify-center md:justify-start"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Icon size={40} className="text-primary stroke-[1.5]" />
              <div className="flex flex-col">
                <h3 className="text-4xl md:text-5xl font-serif text-white">{stat.value}</h3>
                <p className="text-sm text-text-muted mt-1 font-medium">{stat.label}</p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

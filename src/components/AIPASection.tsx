import React from 'react';
import { motion } from 'motion/react';
import AIPACore from './AIPACore';
import { Bot, MapPin, DollarSign, Calendar, TrendingUp, Key, ArrowRight, ShieldCheck, Zap, LineChart, Sparkles } from 'lucide-react';

export default function AIPASection() {
  const orbitItems = [
    { icon: 'DollarSign', label: 'Budget' },
    { icon: 'MapPin', label: 'Location' },
    { icon: 'Key', label: 'Property Match' },
    { icon: 'Calendar', label: 'Schedule Viewing' },
  ];

  return (
    <section className="relative py-24 px-6 lg:px-12 mx-auto overflow-hidden bg-[#0a041a]" id="aipa">
      {/* Background embellishments */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8 items-start relative z-10">
        
        {/* LEFT: Intro */}
        <div className="flex flex-col gap-6 order-1">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-2 text-[#9f85ff] font-medium tracking-wider text-xs uppercase mb-3">
              <span>MEET YOUR</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-serif text-white mb-6 leading-tight flex items-center gap-3">
              AI Property Advisor <Sparkles className="text-primary" size={32} />
            </h2>
            <p className="text-text-muted text-base leading-relaxed mb-8 max-w-sm">
              Not just a chatbot. Your 24/7 AI advisor that understands your goals and helps you make smarter real estate decisions.
            </p>

            <div className="flex flex-col gap-5">
              {[
                { icon: ShieldCheck, text: 'Personalized property recommendations' },
                { icon: TrendingUp, text: 'Market insights & home value analysis' },
                { icon: DollarSign, text: 'Mortgage guidance & affordability help' },
                { icon: Calendar, text: 'Schedule showings & consultations' }
              ].map((feature, i) => (
                <motion.div 
                  key={i}
                  className="flex items-center gap-4"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                >
                  <div className="text-[#9f85ff]">
                    <feature.icon size={24} strokeWidth={1.5} />
                  </div>
                  <span className="text-sm font-medium text-white">{feature.text}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* CENTER: Chat Starter */}
        <div className="order-2 flex justify-center">
          <motion.div 
            className="bg-[#130b29] rounded-2xl p-8 w-full shadow-2xl relative border border-white/5"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="text-2xl">👋</div>
              <h3 className="font-semibold text-lg text-white">Hi, I'm Tonji's AI Property Advisor</h3>
            </div>

            <p className="text-sm text-text-muted mb-6">
              How can I help you today?
            </p>

            <div className="flex flex-col gap-3">
              {[
                'Buy my first home',
                'Sell my property',
                'Investment property',
                'Schedule a consultation'
              ].map((action, i) => (
                <button 
                  key={i}
                  className={`flex items-center justify-between w-full px-4 py-3.5 rounded-xl border transition-all duration-300 text-sm font-medium text-left ${i === 0 ? 'bg-[#5b36c4] border-[#5b36c4] text-white' : 'bg-transparent border-white/10 hover:border-white/30 text-text-muted hover:text-white'}`}
                >
                  <span className="flex items-center gap-3">
                    {i === 0 && <Bot size={16} />}
                    {i === 1 && <MapPin size={16} />}
                    {i === 2 && <TrendingUp size={16} />}
                    {i === 3 && <Calendar size={16} />}
                    {action}
                  </span>
                </button>
              ))}
            </div>

            <div className="mt-8 flex items-center justify-center gap-2">
               <Zap size={14} className="text-primary/70" />
               <span className="text-xs text-text-muted tracking-wide">Powered by Nanoware AI</span>
            </div>
          </motion.div>
        </div>

        {/* RIGHT: Form & Small Orb */}
        <div className="order-3 flex flex-col relative h-full w-full">
           <motion.div
             className="absolute top-0 right-0 z-0 opacity-50 pointer-events-none"
             initial={{ opacity: 0 }}
             whileInView={{ opacity: 0.5 }}
             viewport={{ once: true }}
             transition={{ duration: 1 }}
           >
             <AIPACore size={200} orbitItems={orbitItems} />
           </motion.div>

          <motion.div 
            className="w-full relative z-10 pt-4"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <h3 className="font-semibold text-lg text-white mb-2">Let's get to know you better!</h3>
            <p className="text-sm text-white mb-6">What's your primary goal?</p>
            
            {/* Progress dots */}
            <div className="flex items-center justify-between mb-8 relative">
              <div className="absolute left-0 right-0 h-[1px] bg-white/20 top-1/2 -translate-y-1/2 z-0" />
              {[0,1,2,3,4].map((step) => (
                <div key={step} className={`w-3 h-3 rounded-full relative z-10 ${step === 0 ? 'bg-primary' : 'bg-[#2a1c4d]'}`} />
              ))}
            </div>

            <div className="flex flex-col gap-4">
              <div>
                <label className="text-xs text-text-muted mb-2 block">What's your budget range?</label>
                <select className="w-full bg-[#130b29] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-primary appearance-none">
                  <option>Select budget range</option>
                </select>
              </div>

              <div>
                <label className="text-xs text-text-muted mb-2 block">Preferred location</label>
                <div className="relative">
                  <input type="text" value="Richmond, VA" readOnly className="w-full bg-[#130b29] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-primary" />
                  <MapPin size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-text-muted" />
                </div>
              </div>

              <div>
                <label className="text-xs text-text-muted mb-2 block">How many bedrooms?</label>
                <select className="w-full bg-[#130b29] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-primary appearance-none">
                  <option>Any</option>
                </select>
              </div>

              <button className="w-full bg-[#5b36c4] hover:bg-[#4a2ba3] text-white px-4 py-3.5 rounded-xl text-sm font-medium transition-colors mt-2 flex items-center justify-center gap-2">
                Find My Perfect Home <ArrowRight size={16} />
              </button>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}

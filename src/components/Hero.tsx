import React from 'react';
import { motion } from 'motion/react';
import { Calendar, Home } from 'lucide-react';
import heroBg from '../assets/Hero_BG.png';

export default function Hero() {
  return (
    <section className="relative h-[850px] w-full flex items-center overflow-hidden">
      {/* Background Image Container */}
      <div className="absolute inset-0 z-0">
        <motion.div 
          className="w-full h-full"
          initial={{ scale: 1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0 }}
          style={{
            backgroundImage: `url(${heroBg})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
          }}
        />
        {/* Dark Gradient Overlay */}
        <div 
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(90deg, rgba(6,6,10,0.92) 0%, rgba(6,6,10,0.80) 28%, rgba(6,6,10,0.45) 60%, rgba(6,6,10,0.10) 100%)'
          }}
        />
      </div>

      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 w-full relative z-10 flex flex-col lg:flex-row justify-between items-start lg:items-end h-full pb-12 pt-32">
        
        {/* Left Content */}
        <div className="w-full lg:w-[55%] flex flex-col justify-center h-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <span className="text-primary font-medium tracking-widest uppercase text-xs sm:text-sm mb-4 block">
              RICHMOND, VA PREMIUM REALTOR
            </span>
            
            <h1 className="text-5xl sm:text-6xl md:text-[72px] lg:text-[88px] font-serif text-white leading-[1.1] mb-6">
              Guiding You <span className="text-primary">Home.</span><br />
              Building Your <span className="text-primary">Future.</span>
            </h1>
            
            <p className="text-lg md:text-xl text-text-muted mb-10 max-w-[540px] font-light leading-relaxed text-left">
              Helping first-time homebuyers, families and investors find the perfect property with confidence.
            </p>

            <motion.div 
              className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-12"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            >
              <button className="w-full sm:w-auto bg-primary hover:bg-primary-dark text-bg-base px-8 py-4 rounded-xl font-medium transition-colors duration-300 flex items-center justify-center gap-2">
                <Home size={20} />
                Find Your Home
              </button>
              <button className="w-full sm:w-auto bg-transparent border border-white/30 hover:bg-white/10 px-8 py-4 rounded-xl font-medium transition-colors duration-300 flex items-center justify-center gap-2 text-white">
                <Calendar size={20} />
                Book a Consultation
              </button>
            </motion.div>

            <motion.div 
              className="flex items-center gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            >
              <div className="flex -space-x-3">
                <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=60" className="w-12 h-12 rounded-full border-2 border-[#07070A] object-cover relative z-30" alt="Client" />
                <img src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&auto=format&fit=crop&q=60" className="w-12 h-12 rounded-full border-2 border-[#07070A] object-cover relative z-20" alt="Client" />
                <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=60" className="w-12 h-12 rounded-full border-2 border-[#07070A] object-cover relative z-10" alt="Client" />
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-2">
                  <div className="flex text-primary">
                    {'★★★★★'.split('').map((star, i) => <span key={i} className="text-[14px]">{star}</span>)}
                  </div>
                  <span className="text-white font-medium text-sm">5.0 <span className="text-text-muted font-normal">(120+ Reviews)</span></span>
                </div>
                <span className="text-sm text-text-muted mt-1">Trusted by families across Richmond</span>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Right Side - Subtle signature card */}
        <motion.div 
          className="w-full lg:w-[45%] mt-12 lg:mt-0 flex lg:justify-end pb-0 lg:pb-8"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.6, ease: "easeOut" }}
        >
          <div className="glass-strong p-6 md:p-8 rounded-2xl max-w-sm opacity-90 lg:opacity-85 hover:opacity-100 transition-opacity duration-500 w-full lg:w-auto border border-white/10 shadow-2xl">
            <h3 className="font-serif italic text-3xl text-primary mb-3">Tonji Cooke</h3>
            <p className="text-white font-medium text-sm tracking-wide mb-2">Realtor • Investor • Mentor</p>
            <p className="text-text-muted text-sm">Your Real Estate Partner For Life.</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

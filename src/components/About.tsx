import React from 'react';
import { motion } from 'motion/react';
import { Check, Phone, Mail, MapPin, Instagram, Facebook, Linkedin, Youtube, ArrowRight, ExternalLink } from 'lucide-react';
import tonjiAbout from '../assets/Tonji.png';

export default function About() {
  return (
    <section className="py-24 px-6 lg:px-12 w-full bg-[#f9f7f1]" id="about">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-8 items-start">
        
        {/* Left Column: Why Choose Tonji */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col"
        >
          <span className="text-gray-500 font-medium tracking-widest text-xs uppercase mb-2 block">
            WHY CHOOSE TONJI?
          </span>
          <h2 className="text-4xl font-serif text-gray-900 mb-6 leading-tight">Experience. Passion. Results.</h2>
          <p className="text-gray-700 mb-8 leading-relaxed text-sm">
            With years of experience in the Richmond market, Tonji Cooke provides expert guidance, personalized service, and a commitment to your success.
          </p>

          <div className="flex flex-col gap-3 mb-10">
            {[
              'First-Time Homebuyer Specialist',
              'Investor & Wealth Building Expert',
              'Accredited Buyers Representative',
              'Top Negotiator & Market Expert'
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3">
                <Check size={18} className="text-gray-900 stroke-[2.5]" />
                <span className="text-sm font-medium text-gray-800">{item}</span>
              </div>
            ))}
          </div>

          <button className="bg-[#cca354] hover:bg-[#b8914b] text-white px-8 py-3.5 rounded-lg font-medium transition-colors w-fit flex items-center gap-2">
            More About Tonji <ArrowRight size={16} />
          </button>
        </motion.div>

        {/* Center Column: Image */}
        <motion.div 
          className="relative h-[550px] rounded-2xl overflow-hidden w-full max-w-md mx-auto lg:mx-0 shadow-lg"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <img 
            src={tonjiAbout} 
            alt="Tonji Cooke" 
            className="w-full h-full object-cover object-center"
            referrerPolicy="no-referrer"
          />
        </motion.div>

        {/* Right Column: Contact */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col lg:pl-8"
        >
          <span className="text-gray-500 font-medium tracking-widest text-xs uppercase mb-2 block">
            LET'S CONNECT
          </span>
          <h2 className="text-4xl font-serif text-gray-900 mb-6 leading-tight">Ready to Take the Next Step?</h2>
          <p className="text-gray-700 mb-8 leading-relaxed text-sm">
            Book a free consultation and let's make your real estate goals a reality.
          </p>

          <div className="flex flex-col gap-4 mb-8">
            <div className="flex items-center gap-4 text-gray-800 text-sm">
              <Phone size={18} />
              <span>(804) 123-4567</span>
            </div>
            <div className="flex items-center gap-4 text-gray-800 text-sm">
              <Mail size={18} />
              <span>hello@tonjicookerealtor.com</span>
            </div>
            <div className="flex items-center gap-4 text-gray-800 text-sm">
              <MapPin size={18} />
              <span>Richmond, Virginia</span>
            </div>
          </div>

          <div className="flex gap-3 mb-10">
            {[Instagram, Facebook, Linkedin, Youtube].map((Icon, i) => (
              <a key={i} href="#" className="w-10 h-10 rounded-full bg-gray-900 hover:bg-gray-800 flex items-center justify-center text-white transition-colors">
                <Icon size={18} fill="currentColor" strokeWidth={0} className={Icon === Youtube ? "fill-white" : ""} />
              </a>
            ))}
          </div>

          <button className="bg-[#130b29] hover:bg-[#0a041a] text-white px-8 py-3.5 rounded-lg font-medium transition-colors w-fit flex items-center gap-2">
            <ExternalLink size={16} /> Book a Consultation
          </button>
        </motion.div>

      </div>
    </section>
  );
}

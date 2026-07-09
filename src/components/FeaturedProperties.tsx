import React from 'react';
import { motion } from 'motion/react';
import { Bed, Bath, Square, ArrowRight, Heart } from 'lucide-react';
import { Property } from '../types';

const properties: Property[] = [
  {
    id: '1',
    price: '$425,000',
    address: '303 Webster St',
    city: 'Richmond, VA 23220',
    beds: 3,
    baths: 2.5,
    sqft: '1,850',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2070&auto=format&fit=crop'
  },
  {
    id: '2',
    price: '$515,000',
    address: '410 N Thompson St',
    city: 'Richmond, VA 23221',
    beds: 4,
    baths: 3,
    sqft: '2,350',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2075&auto=format&fit=crop'
  },
  {
    id: '3',
    price: '$365,000',
    address: '2103 North Ave',
    city: 'Richmond, VA 23222',
    beds: 3,
    baths: 2,
    sqft: '1,650',
    image: 'https://images.unsplash.com/photo-1600607687931-cebf004f5b5f?q=80&w=2070&auto=format&fit=crop'
  },
  {
    id: '4',
    price: '$625,000',
    address: '1205 Westover Hills Blvd',
    city: 'Richmond, VA 23225',
    beds: 3,
    baths: 3.5,
    sqft: '2,800',
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?q=80&w=2070&auto=format&fit=crop'
  }
];

export default function FeaturedProperties() {
  return (
    <section className="py-24 px-6 lg:px-12 w-full bg-[#f9f7f1]" id="properties">
      <div className="max-w-[1400px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div>
            <span className="text-gray-500 font-medium tracking-widest text-xs uppercase mb-2 block">
              FEATURED PROPERTIES
            </span>
            <h2 className="text-4xl font-serif text-gray-900">Homes You'll Love</h2>
          </div>
          <button className="bg-white border border-gray-200 hover:bg-gray-50 text-gray-800 px-6 py-2.5 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 self-start md:self-auto shadow-sm">
            View All Listings
            <ArrowRight size={16} />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {properties.map((prop, index) => (
            <motion.div 
              key={prop.id}
              className="group relative rounded-xl overflow-hidden bg-white shadow-sm hover:shadow-md transition-shadow flex flex-col cursor-pointer border border-gray-100"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className="relative h-56 overflow-hidden">
                <img 
                  src={prop.image} 
                  alt={prop.address} 
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                  referrerPolicy="no-referrer"
                />
                <button className="absolute top-4 right-4 z-20 bg-white/90 hover:bg-white p-2 rounded-full text-gray-600 transition-colors shadow-sm">
                  <Heart size={18} />
                </button>
              </div>
              
              <div className="p-5 flex-1 flex flex-col">
                <h3 className="text-xl font-bold text-gray-900 mb-1">{prop.price}</h3>
                <p className="text-gray-800 font-medium text-sm mb-1">{prop.address}</p>
                <p className="text-gray-500 text-xs mb-4">{prop.city}</p>
                
                <div className="flex items-center gap-4 text-gray-500 text-xs mt-auto pt-4 border-t border-gray-100">
                  <div className="flex items-center gap-1.5">
                    <Bed size={14} /> <span>{prop.beds} Beds</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Bath size={14} /> <span>{prop.baths} Baths</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Square size={14} /> <span>{prop.sqft} Sq Ft</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

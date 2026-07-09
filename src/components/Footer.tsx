import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-[#f9f7f1] border-t border-gray-200 py-12 px-6 lg:px-12 text-center md:text-left">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
        <div>
          <span className="font-serif text-xl font-bold tracking-wide text-gray-900">TONJI <span className="text-[#cca354] font-normal italic">COOKE</span></span>
          <p className="text-xs text-gray-500 mt-2">© {new Date().getFullYear()} Tonji Cooke Realtor. All rights reserved.</p>
        </div>
        
        <div className="flex justify-center gap-6 text-sm text-gray-600">
          <a href="#" className="hover:text-gray-900 transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-gray-900 transition-colors">Terms of Service</a>
        </div>
        
        <div className="text-xs text-gray-500 md:text-right">
          Richmond, Virginia
        </div>
      </div>
    </footer>
  );
}

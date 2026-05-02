import React from 'react';

export const BrandsSection = () => {
  const brands = ['TECHFLOW', 'AURORA', 'LUMINA', 'NEXUS', 'ZENITH'];
  
  return (
    <div className="py-20 bg-black">
      <div className="max-w-7xl mx-auto px-12 text-center">
        <h2 className="text-4xl font-extrabold text-white mb-12 tracking-tighter">Trusted by Global Visionaries</h2>
        <div className="flex flex-wrap justify-center gap-16 opacity-40 hover:opacity-100 transition-opacity">
          {brands.map(brand => (
            <span key={brand} className="text-2xl font-black tracking-widest text-white">{brand}</span>
          ))}
        </div>
      </div>
    </div>
  );
};

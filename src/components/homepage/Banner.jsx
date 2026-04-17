import React from 'react';
import { Plus } from 'lucide-react';

const Banner = () => {
  const stats = [
    { label: 'Total Friends', value: '12' },
    { label: 'On Track', value: '4' },
    { label: 'Need Attention', value: '8' },
    { label: 'Interactions This Month', value: '7' },
  ];

  return (
    <section className="py-16 px-6 flex flex-col items-center">
   <div className="text-center max-w-2xl mb-8">
        <h1 className="text-4xl font-extrabold text-[#1a2b3b] mb-4">
          Friends to keep close in your life
        </h1>
        <p className="text-gray-500 text-sm leading-relaxed">
          Your personal shelf of meaningful connections. Browse, tend, and nurture the 
          relationships that matter most.
        </p>
      </div>

           <button className="flex items-center gap-2 bg-[#1a4332] text-white px-6 py-2.5 rounded-md font-medium transition-all mb-4">
        <Plus size={18} />
        Add a Friend
      </button>

   

   
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full max-w-6xl">
        {stats.map((stat, index) => (
          <div 
            key={index} 
            className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center justify-center text-center transition-transform hover:scale-105"
          >
            <span className="text-3xl font-bold text-[#1a4332] mb-2">
              {stat.value}
            </span>
            <span className="text-gray-500 text-sm font-medium">
              {stat.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Banner;
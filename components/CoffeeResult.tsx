import React from 'react';
import { CoffeeRecommendation } from '../types';

interface CoffeeResultProps {
  data: CoffeeRecommendation;
  onReset: () => void;
}

const CoffeeResult: React.FC<CoffeeResultProps> = ({ data, onReset }) => {
  return (
    <div className="w-full max-w-2xl mx-auto animate-in fade-in zoom-in-95 duration-700">
      
      <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-coffee-200">
        
        {/* Header / Banner */}
        <div className="bg-coffee-800 p-8 text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
          <p className="text-coffee-200 text-sm tracking-widest uppercase mb-2 font-medium relative z-10">Today's Pick</p>
          <h1 className="text-3xl md:text-4xl font-serif text-white font-bold relative z-10 leading-tight">
            {data.country}<br />
            <span className="text-coffee-300 text-2xl md:text-3xl font-light">{data.region}</span>
          </h1>
          <div className="mt-4 inline-block px-4 py-1 rounded-full bg-coffee-700 text-coffee-100 text-sm font-medium border border-coffee-600 relative z-10">
            {data.beanName}
          </div>
        </div>

        {/* Content */}
        <div className="p-6 md:p-8 space-y-8">
          
          {/* Description */}
          <div className="text-center">
            <p className="text-lg text-coffee-800 leading-relaxed font-serif italic">
              "{data.description}"
            </p>
          </div>

          {/* Flavor Profile */}
          <div>
            <h3 className="text-xs font-bold text-coffee-400 uppercase tracking-widest mb-3">Tasting Notes</h3>
            <div className="flex flex-wrap justify-center gap-2">
              {data.tastingNotes.map((note, idx) => (
                <span key={idx} className="px-3 py-1 bg-amber-50 text-amber-900 border border-amber-200 rounded-lg text-sm font-medium">
                  {note}
                </span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Roast Level */}
            <div className="bg-stone-50 p-4 rounded-xl border border-stone-100">
              <h3 className="text-xs font-bold text-coffee-400 uppercase tracking-widest mb-2">Roast Level</h3>
              <div className="flex items-center gap-2">
                 <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div 
                      className={`h-full bg-coffee-800 rounded-full transition-all duration-1000`} 
                      style={{ width: data.roastLevel === 'Light' ? '33%' : data.roastLevel === 'Medium' ? '66%' : '100%' }}
                    ></div>
                 </div>
                 <span className="text-sm font-bold text-coffee-800">{data.roastLevel}</span>
              </div>
            </div>

             {/* Food Pairing */}
             <div className="bg-stone-50 p-4 rounded-xl border border-stone-100">
              <h3 className="text-xs font-bold text-coffee-400 uppercase tracking-widest mb-2">Best With</h3>
              <p className="text-coffee-800 font-medium">{data.foodPairing}</p>
            </div>
          </div>

          {/* Brewing Tip */}
          <div className="bg-coffee-50 p-5 rounded-xl border border-coffee-100 flex items-start gap-4">
             <div className="p-2 bg-white rounded-full text-coffee-600 shadow-sm mt-1">
               <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1 2.96-3.08 3 3 0 0 1 .34 5.5"/><path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96.44 2.5 2.5 0 0 0-2.96-3.08 3 3 0 0 0-.34 5.5"/></svg>
             </div>
             <div>
               <h3 className="font-bold text-coffee-800 mb-1">Barista's Tip</h3>
               <p className="text-sm text-coffee-700 leading-relaxed">{data.brewingTip}</p>
             </div>
          </div>

        </div>

        {/* Action Button */}
        <div className="p-6 bg-stone-50 border-t border-stone-100 text-center">
          <button 
            onClick={onReset}
            className="inline-flex items-center justify-center px-8 py-3 bg-white border-2 border-coffee-200 text-coffee-800 rounded-full hover:bg-coffee-800 hover:text-white hover:border-coffee-800 transition-all duration-300 font-medium group"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2 group-hover:-rotate-180 transition-transform duration-500"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/></svg>
            다시 추천받기
          </button>
        </div>

      </div>
    </div>
  );
};

export default CoffeeResult;
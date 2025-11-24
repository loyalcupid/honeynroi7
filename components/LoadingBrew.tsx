import React from 'react';

const LoadingBrew: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center animate-in fade-in duration-500">
      <div className="relative w-24 h-24 mb-6">
        {/* Cup */}
        <div className="absolute bottom-0 left-0 w-full h-16 bg-coffee-800 rounded-b-3xl rounded-t-sm shadow-xl z-10"></div>
        <div className="absolute bottom-0 left-0 w-full h-16 bg-coffee-600 rounded-b-3xl rounded-t-sm z-10 animate-pulse"></div>
        {/* Handle */}
        <div className="absolute right-[-10px] top-10 w-8 h-8 border-4 border-coffee-800 rounded-full z-0"></div>
        
        {/* Steam */}
        <div className="absolute -top-4 left-6 w-2 h-8 bg-coffee-300 rounded-full opacity-0 animate-[steam_2s_infinite_ease-out]"></div>
        <div className="absolute -top-8 left-10 w-2 h-8 bg-coffee-300 rounded-full opacity-0 animate-[steam_2s_infinite_ease-out_0.5s]"></div>
        <div className="absolute -top-2 left-14 w-2 h-8 bg-coffee-300 rounded-full opacity-0 animate-[steam_2s_infinite_ease-out_1s]"></div>
      </div>
      
      <h2 className="text-2xl font-serif text-coffee-900 mb-2">커피를 내리고 있습니다...</h2>
      <p className="text-coffee-600">당신의 하루에 딱 맞는 원두를 고르는 중이에요.</p>

      <style>{`
        @keyframes steam {
          0% { transform: translateY(0) scaleX(1); opacity: 0; }
          15% { opacity: 0.6; }
          50% { transform: translateY(-20px) scaleX(1.2); opacity: 0; }
          100% { transform: translateY(-40px) scaleX(1.5); opacity: 0; }
        }
      `}</style>
    </div>
  );
};

export default LoadingBrew;
import React, { useState, useEffect } from 'react';
import { UserInputs, AppState, CoffeeRecommendation } from './types';
import { MOODS, WEATHERS, TASKS } from './constants';
import InputSection from './components/InputSection';
import LoadingBrew from './components/LoadingBrew';
import CoffeeResult from './components/CoffeeResult';
import { getCoffeeRecommendation } from './services/geminiService';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.INPUT);
  const [inputs, setInputs] = useState<UserInputs>({
    mood: '',
    weather: '',
    task: ''
  });
  const [recommendation, setRecommendation] = useState<CoffeeRecommendation | null>(null);

  const handleSelect = (category: keyof UserInputs, value: string) => {
    setInputs(prev => ({ ...prev, [category]: value }));
  };

  const isFormComplete = inputs.mood && inputs.weather && inputs.task;

  const handleSubmit = async () => {
    if (!isFormComplete) return;

    setAppState(AppState.LOADING);
    
    // Simulate a minimum loading time for the animation to be enjoyed (and feel more "processing")
    const minLoadTime = new Promise(resolve => setTimeout(resolve, 2000));
    
    try {
      const [data] = await Promise.all([
        getCoffeeRecommendation(inputs),
        minLoadTime
      ]);
      setRecommendation(data);
      setAppState(AppState.RESULT);
    } catch (error) {
      console.error(error);
      setAppState(AppState.ERROR);
    }
  };

  const handleReset = () => {
    setInputs({ mood: '', weather: '', task: '' });
    setRecommendation(null);
    setAppState(AppState.INPUT);
  };

  return (
    <div className="min-h-screen bg-coffee-50 font-sans selection:bg-coffee-200 selection:text-coffee-900">
      <header className="py-8 px-6 text-center">
        <div className="flex items-center justify-center gap-2 mb-2">
           <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-coffee-800"><path d="M10.89 2.15c-1.63 1.16-1.67 4.14 0 5.48l1.43 1.15a6 6 0 0 1 0 7.42l-1.43 1.15c-1.67 1.34-1.63 4.32 0 5.48"/><path d="M14.15 2.15c1.63 1.16 1.67 4.14 0 5.48l-1.43 1.15a6 6 0 0 0 0 7.42l1.43 1.15c1.67 1.34 1.63 4.32 0 5.48"/></svg>
        </div>
        <h1 className="text-3xl md:text-4xl font-serif font-bold text-coffee-900 tracking-tight">Daily Brew</h1>
        <p className="text-coffee-600 mt-2 font-medium">오늘의 나를 위한 완벽한 커피 한 잔</p>
      </header>

      <main className="container mx-auto px-4 pb-20 max-w-3xl">
        
        {appState === AppState.INPUT && (
          <div className="space-y-10">
            
            <div className="bg-white/50 backdrop-blur-sm p-6 md:p-8 rounded-3xl shadow-sm border border-white">
              <InputSection 
                title="지금 기분이 어떠신가요?"
                options={MOODS}
                selectedId={inputs.mood}
                onSelect={(val) => handleSelect('mood', val)}
              />
              
              <InputSection 
                title="오늘 날씨는 어떤가요?"
                options={WEATHERS}
                selectedId={inputs.weather}
                onSelect={(val) => handleSelect('weather', val)}
              />
              
              <InputSection 
                title="오늘 주요 일정은 무엇인가요?"
                options={TASKS}
                selectedId={inputs.task}
                onSelect={(val) => handleSelect('task', val)}
              />
            </div>

            <div className="flex justify-center pt-4">
              <button
                onClick={handleSubmit}
                disabled={!isFormComplete}
                className={`
                  px-12 py-4 rounded-full text-lg font-bold shadow-lg transition-all duration-300 transform
                  ${isFormComplete 
                    ? 'bg-coffee-800 text-white hover:bg-coffee-900 hover:scale-105 hover:shadow-xl cursor-pointer' 
                    : 'bg-coffee-200 text-coffee-400 cursor-not-allowed'
                  }
                `}
              >
                커피 추출하기
              </button>
            </div>
          </div>
        )}

        {appState === AppState.LOADING && (
          <LoadingBrew />
        )}

        {appState === AppState.RESULT && recommendation && (
          <CoffeeResult data={recommendation} onReset={handleReset} />
        )}

        {appState === AppState.ERROR && (
           <div className="text-center py-20">
             <div className="text-red-500 mb-4 text-4xl">⚠️</div>
             <h3 className="text-xl font-bold text-gray-800 mb-2">오류가 발생했습니다</h3>
             <p className="text-gray-600 mb-6">커피 추천을 가져오는데 실패했습니다. API 키를 확인해주세요.</p>
             <button onClick={handleReset} className="text-coffee-600 underline hover:text-coffee-800">처음으로 돌아가기</button>
           </div>
        )}

      </main>

      <footer className="fixed bottom-0 w-full py-4 text-center text-xs text-coffee-400 bg-coffee-50/90 backdrop-blur border-t border-coffee-100">
        <p>Powered by Gemini 2.5 • Designed for Coffee Lovers</p>
      </footer>
    </div>
  );
};

export default App;
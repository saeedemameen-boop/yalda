import React, { useState } from 'react';
import { FortuneForm } from './components/FortuneForm';
import { FortuneCard } from './components/FortuneCard';
import { UserData, FortuneResult, LoadingState } from './types';
import { generateFortune } from './services/geminiService';
import { PomegranateDecoration } from './components/PomegranateDecoration';

const LoadingScreen: React.FC<{ message: string }> = ({ message }) => (
  <div className="flex flex-col items-center justify-center space-y-4 text-center p-8 animate-pulse">
    <div className="relative">
      <PomegranateDecoration className="w-24 h-24 text-amber-400 animate-spin-slow" />
    </div>
    <p className="text-xl md:text-2xl font-bold text-white drop-shadow-md">
      {message}
    </p>
  </div>
);

const App: React.FC = () => {
  const [fortune, setFortune] = useState<FortuneResult | null>(null);
  const [loading, setLoading] = useState<LoadingState>({ isLoading: false, message: '' });
  const [error, setError] = useState<string | null>(null);

  const loadingMessages = [
    "ننه داره هندونه‌ها رو سوا می‌کنه...",
    "داره فال حافظ رو باز می‌کنه...",
    "داره چای نبات هم می‌زنه...",
    "داره با ارواح اجداد مشورت می‌کنه...",
    "داره نرخ طلا رو چک می‌کنه...",
  ];

  const handleFormSubmit = async (userData: UserData) => {
    setLoading({ 
      isLoading: true, 
      message: loadingMessages[Math.floor(Math.random() * loadingMessages.length)] 
    });
    setError(null);
    
    try {
      const result = await generateFortune(userData);
      setFortune(result);
    } catch (err: any) {
      setError(err.message || "یه مشکلی پیش اومد، دوباره امتحان کن");
    } finally {
      setLoading({ isLoading: false, message: '' });
    }
  };

  const handleReset = () => {
    setFortune(null);
    setError(null);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Background Decor */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-0 w-64 h-64 bg-pomegranate-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-yalda-green rounded-full mix-blend-multiply filter blur-3xl opacity-20 translate-x-1/3 translate-y-1/3"></div>
      </div>

      {/* Header */}
      <header className="mb-8 text-center relative z-10">
        <div className="inline-flex items-center justify-center gap-3 mb-2 bg-black/20 backdrop-blur-sm px-6 py-2 rounded-full border border-white/10 shadow-lg">
          <PomegranateDecoration className="w-8 h-8 text-pomegranate-500" />
          <h1 className="text-3xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-amber-200 to-amber-500 drop-shadow-sm">
            فال یلدای ننه سرما
          </h1>
          <PomegranateDecoration className="w-8 h-8 text-pomegranate-500" />
        </div>
        <p className="text-white/80 text-sm md:text-base font-bold mt-2">
          طنز تلخ و شیرین روزگار با طعم انار!
        </p>
      </header>

      {/* Main Content Area */}
      <main className="w-full max-w-2xl flex flex-col items-center relative z-10 min-h-[400px] justify-center">
        {error && (
          <div className="w-full bg-red-100 border-2 border-red-400 text-red-700 px-4 py-3 rounded-xl mb-6 text-center font-bold shadow-lg animate-bounce">
            {error}
            <button 
              onClick={() => setError(null)} 
              className="block mx-auto mt-2 text-sm underline hover:text-red-900"
            >
              باشه ننه، فهمیدم
            </button>
          </div>
        )}

        {loading.isLoading ? (
          <LoadingScreen message={loading.message} />
        ) : fortune ? (
          <FortuneCard fortune={fortune} onReset={handleReset} />
        ) : (
          <FortuneForm onSubmit={handleFormSubmit} isLoading={loading.isLoading} />
        )}
      </main>

      {/* Footer */}
      <footer className="mt-12 text-center text-white/40 text-xs relative z-10 pb-4">
        <p>ساخته شده با عشق، انار و هوش مصنوعی</p>
        <p className="mt-1">© {new Date().getFullYear()} Nane Sarma AI</p>
      </footer>
    </div>
  );
};

export default App;
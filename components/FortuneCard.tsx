import React from 'react';
import { FortuneResult } from '../types';
import { PomegranateDecoration } from './PomegranateDecoration';

interface FortuneCardProps {
  fortune: FortuneResult;
  onReset: () => void;
}

export const FortuneCard: React.FC<FortuneCardProps> = ({ fortune, onReset }) => {
  return (
    <div className="max-w-xl w-full perspective-1000 animate-fade-in-up">
      <div className="bg-white rounded-2xl shadow-2xl overflow-hidden relative">
        {/* Header */}
        <div className="bg-pomegranate-700 p-6 text-center relative overflow-hidden">
           <div className="absolute inset-0 opacity-10 pattern-bg bg-white"></div>
           
           {/* Image or Icon */}
           <div className="flex justify-center mb-4">
             {fortune.imageUrl ? (
               <div className="relative">
                 <div className="absolute inset-0 bg-amber-400 rounded-full blur opacity-50 animate-pulse"></div>
                 <img 
                   src={fortune.imageUrl} 
                   alt="Nane Sarma" 
                   className="w-40 h-40 object-cover rounded-full border-4 border-amber-300 shadow-lg relative z-10"
                 />
               </div>
             ) : (
               <PomegranateDecoration className="w-16 h-16 text-amber-400 animate-bounce-slow" />
             )}
           </div>

           <h2 className="text-2xl md:text-3xl font-black text-amber-300 drop-shadow-sm">
             {fortune.title}
           </h2>
        </div>

        {/* Content */}
        <div className="p-6 md:p-8 space-y-6 text-gray-800">
          
          {/* Poem Section (Moved to top as it is the source of the fortune) */}
          <div className="bg-amber-50 border-2 border-dashed border-amber-300 rounded-xl p-6 text-center relative mt-2">
            <span className="absolute -top-3 right-4 bg-amber-100 text-amber-800 px-3 py-1 rounded-full text-xs font-bold shadow-sm">
              📜 حکم بخت و اقبال
            </span>
            <p className="font-bold text-xl md:text-2xl text-pomegranate-900 whitespace-pre-line leading-loose font-serif">
              {fortune.poem}
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="text-pomegranate-700 font-bold text-lg border-b-2 border-pomegranate-100 pb-1 inline-block">
              🔮 تفسیر ننه (با طعم ازدواج):
            </h3>
            <p className="text-lg leading-relaxed text-gray-700 font-medium bg-gray-50 p-4 rounded-lg border-r-4 border-pomegranate-300">
              {fortune.prediction}
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="text-green-700 font-bold text-lg border-b-2 border-green-100 pb-1 inline-block">
              💡 نصیحت یلدایی:
            </h3>
            <p className="text-lg leading-relaxed text-gray-700 font-medium">
              {fortune.advice}
            </p>
          </div>

        </div>

        {/* Footer / Actions */}
        <div className="bg-gray-100 p-4 flex flex-col sm:flex-row gap-3 justify-center items-center border-t border-gray-200">
          <button
            onClick={onReset}
            className="w-full sm:w-auto px-6 py-3 bg-pomegranate-600 hover:bg-pomegranate-500 text-white rounded-lg font-bold transition-colors shadow-md"
          >
            یه نیت دیگه بکن
          </button>
        </div>
      </div>
    </div>
  );
};
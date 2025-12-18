import React, { useState } from 'react';
import { UserData, RelationshipStatus, Intention } from '../types';
import { PomegranateDecoration } from './PomegranateDecoration';

interface FortuneFormProps {
  onSubmit: (data: UserData) => void;
  isLoading: boolean;
}

export const FortuneForm: React.FC<FortuneFormProps> = ({ onSubmit, isLoading }) => {
  const [name, setName] = useState('');
  const [status, setStatus] = useState<RelationshipStatus>(RelationshipStatus.SINGLE);
  const [niyat, setNiyat] = useState<Intention>(Intention.URGENT_MARRIAGE);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      onSubmit({ name, status, niyat });
    }
  };

  return (
    <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 md:p-8 max-w-md w-full shadow-2xl relative overflow-hidden">
      <div className="absolute -top-10 -right-10 opacity-20 rotate-12">
        <PomegranateDecoration className="w-40 h-40 text-pomegranate-500" />
      </div>

      <h2 className="text-2xl md:text-3xl font-bold text-center mb-6 text-amber-300 drop-shadow-md">
        نیت کن بچه جان!
      </h2>
      
      <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
        <div>
          <label className="block text-sm font-bold text-gray-100 mb-2">اسمت چیه ننه؟</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-4 py-3 rounded-xl bg-white/90 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-4 focus:ring-pomegranate-500 transition-all text-center font-bold"
            placeholder="مثلا: کامبیز، آزاده..."
            required
            maxLength={30}
          />
        </div>

        <div>
          <label className="block text-sm font-bold text-gray-100 mb-2">وضعیت تاهل؟</label>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value as RelationshipStatus)}
            className="w-full px-4 py-3 rounded-xl bg-white/90 text-gray-800 focus:outline-none focus:ring-4 focus:ring-pomegranate-500 transition-all cursor-pointer text-center dir-rtl"
          >
            {Object.values(RelationshipStatus).map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-bold text-gray-100 mb-2">نیّتت چیه؟</label>
          <div className="grid grid-cols-2 gap-2">
            {Object.values(Intention).map((i) => (
              <button
                key={i}
                type="button"
                onClick={() => setNiyat(i)}
                className={`p-2 rounded-lg text-xs md:text-sm font-bold transition-all border-2 ${
                  niyat === i 
                    ? 'bg-amber-400 border-amber-400 text-pomegranate-900 shadow-lg scale-105' 
                    : 'bg-transparent border-white/30 text-white hover:bg-white/10'
                }`}
              >
                {i}
              </button>
            ))}
          </div>
        </div>

        <button
          type="submit"
          disabled={isLoading || !name.trim()}
          className="w-full bg-gradient-to-r from-green-600 to-green-500 hover:from-green-500 hover:to-green-400 text-white font-black py-4 rounded-xl shadow-lg transform transition-all hover:scale-[1.02] active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed border-b-4 border-green-800 active:border-b-0 active:translate-y-1"
        >
          {isLoading ? 'ننه داره فکر میکنه...' : 'بگیر فالمو ننه!'}
        </button>
      </form>
    </div>
  );
};
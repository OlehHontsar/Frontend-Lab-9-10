import { useState } from 'react';

export default function BookingForm({ onSubmit, selectedCount }) {
  const [formData, setFormData] = useState({ name: '', phone: '', email: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (selectedCount === 0) return;
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5 p-2">
      {/* Поле: Ім'я */}
      <div className="group relative">
        <div className="absolute inset-0 bg-blue-500/5 rounded-2xl blur-xl opacity-0 group-focus-within:opacity-100 transition-opacity duration-500"></div>
        <div className="relative">
          <span className="absolute left-5 top-1/2 -translate-y-1/2 text-xl opacity-30 group-focus-within:opacity-100 group-focus-within:text-blue-400 transition-all">
            👤
          </span>
          <input 
            required 
            type="text" 
            placeholder="Ім'я пасажира"
            className="w-full pl-14 pr-6 py-5 bg-white/[0.03] backdrop-blur-md border border-white/10 rounded-2xl outline-none focus:border-blue-500/50 focus:bg-white/[0.07] transition-all text-white placeholder:text-slate-600 font-medium"
            onChange={e => setFormData({...formData, name: e.target.value})}
          />
        </div>
      </div>
      
      {/* Поле: Телефон */}
      <div className="group relative">
        <div className="absolute inset-0 bg-blue-500/5 rounded-2xl blur-xl opacity-0 group-focus-within:opacity-100 transition-opacity duration-500"></div>
        <div className="relative">
          <span className="absolute left-5 top-1/2 -translate-y-1/2 text-xl opacity-30 group-focus-within:opacity-100 group-focus-within:text-blue-400 transition-all">
            📞
          </span>
          <input 
            required 
            type="tel" 
            placeholder="+380 (__) ___ __ __"
            className="w-full pl-14 pr-6 py-5 bg-white/[0.03] backdrop-blur-md border border-white/10 rounded-2xl outline-none focus:border-blue-500/50 focus:bg-white/[0.07] transition-all text-white placeholder:text-slate-600 font-medium"
            onChange={e => setFormData({...formData, phone: e.target.value})}
          />
        </div>
      </div>

      {/* Поле: Email (Додано) */}
      <div className="group relative">
        <div className="absolute inset-0 bg-blue-500/5 rounded-2xl blur-xl opacity-0 group-focus-within:opacity-100 transition-opacity duration-500"></div>
        <div className="relative">
          <span className="absolute left-5 top-1/2 -translate-y-1/2 text-xl opacity-30 group-focus-within:opacity-100 group-focus-within:text-blue-400 transition-all">
            ✉️
          </span>
          <input 
            required 
            type="email" 
            placeholder="Електронна пошта"
            className="w-full pl-14 pr-6 py-5 bg-white/[0.03] backdrop-blur-md border border-white/10 rounded-2xl outline-none focus:border-blue-500/50 focus:bg-white/[0.07] transition-all text-white placeholder:text-slate-600 font-medium"
            onChange={e => setFormData({...formData, email: e.target.value})}
          />
        </div>
      </div>

      {/* Кнопка підтвердження */}
      <div className="pt-4">
        <button 
          disabled={selectedCount === 0}
          className={`
            relative w-full py-6 font-black rounded-[2rem] uppercase tracking-[0.2em] text-[11px] transition-all duration-500 overflow-hidden
            ${selectedCount > 0 
              ? 'bg-blue-600 text-white shadow-[0_20px_40px_rgba(37,99,235,0.3)] hover:bg-blue-500 hover:-translate-y-1 active:scale-95 cursor-pointer' 
              : 'bg-white/5 text-slate-600 border border-white/5 cursor-not-allowed opacity-50'}
          `}
        >
          <span className="relative z-10 flex items-center justify-center gap-3">
            {selectedCount > 0 ? `Забронювати (${selectedCount})` : 'Оберіть місця'} 
            <span className="text-lg">→</span>
          </span>
          {/* Ефект відблиску при наведенні */}
          {selectedCount > 0 && (
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full hover:animate-[shimmer_2s_infinite]"></div>
          )}
        </button>
      </div>
      
      <p className="text-[9px] text-center text-slate-600 font-bold uppercase tracking-widest px-4">
        Натискаючи кнопку, ви погоджуєтесь з правилами перевезення пасажирів
      </p>
    </form>
  );
}

import { Link } from 'react-router-dom';

export default function TrainCard({ train }) {
  return (
    <div className="group relative">
      {/* Ефект світіння фону при наведенні */}
      <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-[2.5rem] opacity-0 group-hover:opacity-20 blur transition duration-500"></div>
      
      <div className="relative bg-[#0f172a]/80 backdrop-blur-2xl border border-white/5 rounded-[2.5rem] p-8 h-full flex flex-col transition-all duration-500 group-hover:border-white/20 group-hover:-translate-y-2">
        
        {/* Верхня панель */}
        <div className="flex justify-between items-center mb-8">
          <div className="bg-blue-500/10 text-blue-400 px-4 py-1 rounded-full text-[10px] font-black tracking-[0.2em] border border-blue-500/20">
            {train.id}
          </div>
          <div className="text-slate-500 text-xs font-medium flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse"></span>
            {train.duration}
          </div>
        </div>

        {/* Маршрут з великим шрифтом */}
        <h3 className="text-3xl font-black mb-8 leading-tight tracking-tighter">
          {train.route.split(' — ').map((city, i) => (
            <span key={city} className={i === 1 ? "text-slate-500" : "text-white"}>
              {city} {i === 0 && <span className="text-blue-500">→</span>} <br/>
            </span>
          ))}
        </h3>

        {/* Деталі рейсу (Grid) */}
        <div className="grid grid-cols-2 gap-3 mb-8 mt-auto">
          <div className="bg-white/[0.03] rounded-2xl p-4 border border-white/5">
            <span className="block text-[10px] text-slate-500 font-bold uppercase tracking-widest mb-1 text-center">Дата</span>
            <span className="block text-sm font-bold text-center italic">
               {new Date(train.departure).toLocaleDateString('uk-UA', { day: 'numeric', month: 'short' })}
            </span>
          </div>
          <div className="bg-white/[0.03] rounded-2xl p-4 border border-white/5">
            <span className="block text-[10px] text-slate-500 font-bold uppercase tracking-widest mb-1 text-center">Виїзд</span>
            <span className="block text-sm font-black text-blue-400 text-center">
              {new Date(train.departure).toLocaleTimeString('uk-UA', { hour: '2-digit', minute: '2-digit' })}
            </span>
          </div>
        </div>

        {/* Кнопка з внутрішнім сяйвом */}
        <Link 
          to={`/booking/${train.id}`}
          className="relative overflow-hidden group/btn w-full bg-blue-600 text-white font-black py-5 rounded-[1.5rem] transition-all duration-300 hover:bg-blue-500 active:scale-95 shadow-[0_10px_20px_rgba(37,99,235,0.2)] flex items-center justify-center gap-2"
        >
          <span className="relative z-10 uppercase tracking-widest text-xs">Забронювати</span>
          <span className="relative z-10 text-xl">→</span>
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover/btn:animate-[shimmer_1.5s_infinite]"></div>
        </Link>
      </div>
    </div>
  );
}

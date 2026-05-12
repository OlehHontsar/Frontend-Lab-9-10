// src/components/SeatMap.jsx
export default function SeatMap({ selectedSeats, onToggleSeat, alreadyBooked }) {
  const seats = Array.from({ length: 32 }, (_, i) => i + 1);

  return (
    <div className="relative p-1 bg-gradient-to-br from-white/10 to-transparent rounded-[3rem]">
      <div className="grid grid-cols-4 md:grid-cols-8 gap-4 bg-[#0f172a] p-10 rounded-[2.8rem] border border-white/5">
        {seats.map(seat => {
          const isBooked = alreadyBooked.includes(seat);
          const isSelected = selectedSeats.includes(seat);

          return (
            <button
              key={seat}
              disabled={isBooked}
              onClick={() => onToggleSeat(seat)}
              className={`
                relative h-14 rounded-2xl font-black text-sm transition-all duration-300 active:scale-90
                ${isBooked 
                  ? 'bg-slate-800/50 text-slate-700 border border-transparent cursor-not-allowed opacity-40' 
                  : isSelected 
                    ? 'bg-blue-600 text-white border-blue-400 shadow-[0_0_25px_rgba(59,130,246,0.6)] z-10 scale-105' 
                    : 'bg-white/5 text-slate-400 border border-white/5 hover:border-blue-500/50 hover:bg-blue-500/10'}
              `}
            >
              {seat}
              {isSelected && (
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-white rounded-full border-2 border-blue-600 animate-pulse"></span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

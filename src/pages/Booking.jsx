import { useParams, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { trains } from '../data/trains';
import { BookingService } from '../services/BookingService';
import SeatMap from '../components/SeatMap';
import BookingForm from '../components/BookingForm';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export default function Booking() {
  const { trainId } = useParams();
  const navigate = useNavigate();
  const train = trains.find(t => t.id === trainId);
  
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [alreadyBooked, setAlreadyBooked] = useState([]);

  const refreshBookedSeats = () => {
    setAlreadyBooked(BookingService.getBookedSeats(trainId));
  };

  useEffect(() => {
    window.scrollTo(0, 0);
    refreshBookedSeats();
  }, [trainId]);

  const handleToggleSeat = (seat) => {
    setSelectedSeats(prev => 
      prev.includes(seat) ? prev.filter(s => s !== seat) : [...prev, seat]
    );
  };

  const handleBooking = (clientData) => {
    if (selectedSeats.length === 0) {
      toast.warning("Оберіть місця перед бронюванням");
      return;
    }
    const finalData = { ...clientData, trainId, seats: selectedSeats };
    BookingService.saveBooking(finalData);
    toast.success("Квитки успішно заброньовано! 🚂");
    // Після бронювання перенаправляємо на сторінку "Мої квитки" через 2 сек
    setTimeout(() => navigate('/my-tickets'), 2000);
  };

  const handleCancelAll = () => {
    if (window.confirm("Ви дійсно хочете видалити ВСІ заброньовані квитки на цей рейс?")) {
      BookingService.clearTrainBookings(trainId);
      refreshBookedSeats();
      toast.info("Всі бронювання скасовано");
    }
  };

  if (!train) return <div className="text-white text-center py-20 font-black">Потяг не знайдено</div>;

  return (
    <div className="min-h-screen bg-[#020617] text-white p-6 md:p-12 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-purple-600/10 rounded-full blur-[100px] pointer-events-none"></div>

      <ToastContainer theme="dark" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex justify-between items-center mb-12">
          <div className="flex gap-4">
            <button 
              onClick={() => navigate('/')} 
              className="group inline-flex items-center gap-2 text-slate-500 hover:text-white transition-all font-black text-[10px] uppercase tracking-[0.3em]"
            >
              <span className="group-hover:-translate-x-1 transition-transform">←</span> Рейси
            </button>
            
            {/* Кнопка "Мої замовлення" */}
            <button 
              onClick={() => navigate('/my-tickets')} 
              className="group inline-flex items-center gap-2 text-blue-500/60 hover:text-blue-400 transition-all font-black text-[10px] uppercase tracking-[0.3em] border-l border-white/10 pl-4"
            >
              Мої замовлення 🎫
            </button>
          </div>

          <button 
            onClick={handleCancelAll}
            className="text-red-500/30 hover:text-red-500 transition-all font-black text-[9px] uppercase tracking-widest border border-red-500/10 px-4 py-2 rounded-full hover:bg-red-500/5"
          >
            Скинути броні рейсу
          </button>
        </div>

        <div className="grid lg:grid-cols-3 gap-16">
          <div className="lg:col-span-2">
            <header className="mb-12">
              <h1 className="text-6xl md:text-7xl font-black tracking-tighter mb-4 italic leading-none">
                ОБЕРІТЬ <span className="text-blue-500">МІСЦЯ</span>
              </h1>
              <div className="flex items-center gap-4">
                <div className="h-px flex-1 bg-gradient-to-r from-blue-500/50 to-transparent"></div>
                <p className="text-slate-400 font-bold uppercase tracking-widest text-[11px] whitespace-nowrap">
                  {train.route} <span className="text-blue-500 mx-2">|</span> Потяг {train.id}
                </p>
              </div>
            </header>

            <div className="flex gap-8 mb-10 px-4 justify-center md:justify-start">
                <div className="flex items-center gap-2 text-[10px] font-black text-slate-500 uppercase tracking-widest">
                    <div className="w-3 h-3 bg-white/5 border border-white/10 rounded-sm"></div> Вільні
                </div>
                <div className="flex items-center gap-2 text-[10px] font-black text-blue-500 uppercase tracking-widest">
                    <div className="w-3 h-3 bg-blue-600 rounded-sm shadow-[0_0_8px_rgba(59,130,246,0.6)]"></div> Обрані
                </div>
                <div className="flex items-center gap-2 text-[10px] font-black text-red-500/40 uppercase tracking-widest">
                    <div className="w-3 h-3 bg-red-500/20 border border-red-500/10 rounded-sm"></div> Зайняті
                </div>
            </div>
            
            <div className="relative group">
               <div className="absolute -inset-4 bg-blue-500/5 rounded-[4rem] blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>
               <SeatMap 
                selectedSeats={selectedSeats} 
                onToggleSeat={handleToggleSeat} 
                alreadyBooked={alreadyBooked} 
              />
            </div>
          </div>

          <aside className="space-y-8">
            <div className="bg-white/[0.03] backdrop-blur-3xl border border-white/5 p-10 rounded-[3rem] shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/10 rounded-full blur-3xl"></div>
              <h3 className="text-[10px] font-black tracking-[0.3em] uppercase text-blue-500 mb-8">Ваш Квиток</h3>
              <div className="space-y-6">
                <div>
                  <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest mb-1">Обрані місця</p>
                  <p className="text-2xl font-black tracking-tighter">
                    {selectedSeats.length > 0 ? selectedSeats.sort((a,b)=>a-b).join(', ') : '—'}
                  </p>
                </div>
                <div className="pt-6 border-t border-white/5">
                  <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest mb-1">До сплати</p>
                  <div className="flex items-baseline gap-1">
                    <span className="text-5xl font-black tracking-tighter text-blue-500">{selectedSeats.length * 450}</span>
                    <span className="text-xl font-bold italic text-slate-400">ГРН</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-white/[0.01] border border-white/5 p-2 rounded-[3rem]">
                <BookingForm onSubmit={handleBooking} selectedCount={selectedSeats.length} />
            </div>
          </aside>
        </div>
      </div>

      <footer className="mt-20 text-center opacity-20 text-[10px] font-black uppercase tracking-[0.5em]">
        Secure Checkout System 2026
      </footer>
    </div>
  );
}

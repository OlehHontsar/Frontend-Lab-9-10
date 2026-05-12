import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookingService } from '../services/BookingService';
import { trains } from '../data/trains';
import { toast, ToastContainer } from 'react-toastify'; // Додано для сповіщень

export default function MyTickets() {
    const navigate = useNavigate();
    const [bookings, setBookings] = useState([]);

    // Стейт для редагування
    const [editingId, setEditingId] = useState(null);
    const [tempName, setTempName] = useState("");

    const loadData = () => {
        setBookings(BookingService.getAllBookings());
    };

    useEffect(() => {
        window.scrollTo(0, 0);
        loadData();
    }, []);

    const handleDelete = (date) => {
        if (window.confirm("Ви дійсно хочете скасувати це бронювання?")) {
            BookingService.deleteBooking(date);
            loadData();
            toast.info("Бронювання видалено");
        }
    };

    // ФУНКЦІЇ РЕДАГУВАННЯ
    const startEditing = (booking) => {
        setEditingId(booking.date);
        setTempName(booking.name);
    };

    const saveEdit = (date) => {
        // Автоматичне виправлення регістру: "іван" -> "Іван"
        const formattedName = tempName
            .trim()
            .split(/\s+/)
            .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
            .join(' ');

        // 1. Перевірка на порожнє поле
        if (formattedName === "") {
            toast.error("Ім'я не може бути порожнім");
            return;
        }

        // 2. Рахуємо кількість слів
        const wordsCount = formattedName.split(/\s+/).length;

        if (wordsCount === 1) {
            toast.warning("Збережено, але радимо вказати Прізвище та Ім'я");
        } else {
            toast.success("Дані пасажира оновлено ✨");
        }

        // Зберігаємо дані
        BookingService.updatePassengerName(date, formattedName);
        setEditingId(null);
        loadData();
    };

    const getTrainRoute = (id) => trains.find(t => t.id === id)?.route || "Маршрут не знайдено";

    return (
        <div className="min-h-screen bg-[#020617] text-white p-6 md:p-12 relative overflow-hidden">
            <ToastContainer theme="dark" />
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none"></div>

            <div className="max-w-4xl mx-auto relative z-10">
                <motion.button 
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    onClick={() => navigate('/')} 
                    className="group mb-12 inline-flex items-center gap-2 text-slate-500 hover:text-white transition-all font-black text-[10px] uppercase tracking-[0.3em]"
                >
                    <span className="group-hover:-translate-x-1 transition-transform">←</span> На головну
                </motion.button>

                <motion.h1 
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-5xl md:text-7xl font-black tracking-tighter mb-16 italic uppercase leading-none"
                >
                    ВАШІ <span className="text-blue-500">КВИТКИ</span>
                </motion.h1>

                <div className="grid gap-8">
                    <AnimatePresence mode="popLayout">
                        {[...bookings].reverse().map((b, index) => (
                            <motion.div 
                                key={b.date}
                                layout
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="relative group"
                            >
                                <div className="absolute -inset-1 bg-gradient-to-r from-blue-600/20 to-purple-600/20 rounded-[2rem] blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                                
                                <div className="relative flex flex-col md:flex-row bg-[#0b1120] border border-white/10 rounded-[2rem] overflow-hidden shadow-2xl">
                                    <button onClick={() => handleDelete(b.date)} className="absolute top-4 right-4 z-20 w-8 h-8 flex items-center justify-center bg-red-500/10 hover:bg-red-500 text-red-500 hover:text-white rounded-full transition-all border border-red-500/20">✕</button>

                                    <div className="flex-1 p-8 md:p-10 border-b md:border-b-0 md:border-r border-white/5 border-dashed">
                                        <div className="flex justify-between items-start mb-8 pr-8">
                                            <div>
                                                <p className="text-blue-500 font-black text-[10px] uppercase tracking-[0.3em] mb-1">Рейс №{b.trainId}</p>
                                                <h3 className="text-3xl font-black tracking-tighter uppercase italic">{getTrainRoute(b.trainId)}</h3>
                                            </div>
                                            <div className="text-right">
                                                <p className="text-slate-500 font-bold text-[9px] uppercase tracking-widest">Дата</p>
                                                <p className="text-lg font-black">{new Date(b.date).toLocaleDateString()}</p>
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
                                            <div className="relative">
                                                <p className="text-slate-500 font-bold text-[9px] uppercase tracking-widest mb-1">Пасажир</p>
                                                {editingId === b.date ? (
                                                    <input
                                                        autoFocus
                                                        className="bg-white/10 border border-blue-500/50 rounded px-2 py-1 text-sm font-black w-full outline-none focus:bg-white/20"
                                                        value={tempName}
                                                        onChange={(e) => setTempName(e.target.value)}
                                                        onBlur={() => saveEdit(b.date)}
                                                        onKeyDown={(e) => e.key === 'Enter' && saveEdit(b.date)}
                                                    />
                                                ) : (
                                                    <p onClick={() => startEditing(b)} className="font-black text-sm uppercase tracking-tight cursor-pointer hover:text-blue-400 transition-colors flex items-center gap-2 group/text">
                                                        {b.name}
                                                        <span className="text-[10px] opacity-0 group-hover/text:opacity-100 transition-opacity">✏️</span>
                                                    </p>
                                                )}
                                            </div>
                                            <div>
                                                <p className="text-slate-500 font-bold text-[9px] uppercase tracking-widest mb-1">Статус</p>
                                                <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-green-500/10 border border-green-500/20 rounded-full text-[9px] font-black text-green-400 uppercase">OK</span>
                                            </div>
                                            <div className="col-span-2 md:col-span-1">
                                                <p className="text-slate-500 font-bold text-[9px] uppercase tracking-widest mb-1">Ціна</p>
                                                <p className="text-xl font-black text-blue-500">450 ГРН</p>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="w-full md:w-64 bg-white/[0.02] p-8 md:p-10 flex flex-col justify-center items-center">
                                        <p className="text-slate-500 font-bold text-[9px] uppercase tracking-widest mb-2">Місця</p>
                                        <div className="flex flex-wrap justify-center gap-2">
                                            {b.seats.map(seat => (
                                                <span key={seat} className="px-4 py-2 bg-blue-600 text-white font-black text-lg rounded-xl shadow-lg">{seat}</span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
}

import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { trains } from '../data/trains';
import TrainList from '../components/TrainList';

// 1. Компонент анімованого лічильника цифр
const AnimatedCounter = ({ targetValue }) => {
    const [displayValue, setDisplayValue] = useState(0);
    useEffect(() => {
        let start = 0;
        const end = targetValue;
        const duration = 800;
        const increment = end / (duration / 16);
        const timer = setInterval(() => {
            start += increment;
            if (start >= end) {
                setDisplayValue(end);
                clearInterval(timer);
            } else {
                setDisplayValue(Math.floor(start));
            }
        }, 16);
        return () => clearInterval(timer);
    }, [targetValue]);
    return <span>{displayValue}</span>;
};

export default function Home() {
    const [query, setQuery] = useState('');
    const [sortBy, setSortBy] = useState('departure');
    const [visibleCount, setVisibleCount] = useState(9);
    const [isLoading, setIsLoading] = useState(false);
    const [showSuggestions, setShowSuggestions] = useState(false);

    const nextBatchRef = useRef(null);
    const navigate = useNavigate();

    // Логіка підказок
    const suggestions = query.length >= 1
        ? [...new Set(trains.flatMap(t => [t.route, t.id]))]
            .filter(item => item.toLowerCase().includes(query.toLowerCase())).slice(0, 10)
        : [];

    const filtered = trains.filter(t =>
        t.route.toLowerCase().includes(query.toLowerCase()) ||
        t.id.toLowerCase().includes(query.toLowerCase())
    );

    const sortedTrains = [...filtered].sort((a, b) => {
        if (sortBy === 'departure') return new Date(a.departure) - new Date(b.departure);
        if (sortBy === 'duration') {
            const getMinutes = (str) => {
                const h = parseInt(str.match(/(\d+)г/) || 0);
                const m = parseInt(str.match(/(\d+)хв/) || 0);
                return h * 60 + m;
            };
            return getMinutes(a.duration) - getMinutes(b.duration);
        }
        return 0;
    });

    const loadMore = () => {
        setIsLoading(true);
        setTimeout(() => {
            setVisibleCount(prev => prev + 9);
            setIsLoading(false);
            setTimeout(() => {
                nextBatchRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }, 100);
        }, 600);
    };

    return (
        <div className="min-h-screen bg-[#0f172a] bg-gradient-to-b from-[#1e293b] to-[#0f172a] text-slate-200 selection:bg-blue-500/30 overflow-x-hidden font-sans">
            <div className="max-w-7xl mx-auto px-6 md:px-8 py-10 relative">

                {/* М'яке фонове світло */}
                <div className="absolute top-[-5%] left-1/4 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-[130px] pointer-events-none"></div>

                {/* Навігація */}
                <div className="flex justify-end mb-12 relative z-50">
                    <button onClick={() => navigate('/my-tickets')} className="group flex items-center gap-3 px-6 py-3 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 hover:border-blue-500/50 transition-all backdrop-blur-md">
                        <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 group-hover:text-white">Мої замовлення</span>
                        <span className="text-xl group-hover:scale-110 transition-transform">🎫</span>
                    </button>
                </div>

                {/* Header: Анімація подорожі */}
                <header className="text-center mb-28 relative z-50">
                    <div className="relative inline-block w-full max-w-5xl bg-white/[0.02] backdrop-blur-3xl border border-white/5 rounded-[4rem] p-10 md:p-24 shadow-2xl overflow-hidden">

                        <div className="relative z-10">
                            {/* ТЕКСТ З ЕФЕКТОМ РУХУ */}
                            <h1 className="relative flex flex-col items-center text-6xl md:text-[9rem] font-black leading-none tracking-tighter mb-16 uppercase italic group">

                                {/* Перший рядок: КУДИ */}
                                <div className="relative">
                                    <span className="absolute inset-0 text-blue-500/20 translate-x-4 translate-y-2 blur-[2px] animate-speed-blur select-none" aria-hidden="true">
                                        КУДИ
                                    </span>
                                    <span className="relative block text-white animate-float">КУДИ</span>
                                </div>

                                {/* Другий рядок: ЇДЕМО? */}
                                <div className="relative">
                                    <span className="absolute inset-0 text-blue-500/20 translate-x-4 translate-y-2 blur-[2px] animate-speed-blur select-none" aria-hidden="true">
                                        ЇДЕМО?
                                    </span>
                                    <span className="relative block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-sky-300 to-blue-600">
                                        ЇДЕМО?
                                    </span>
                                </div>

                                {/* Лінії вітру — тепер вони будуть прив'язані до всього блоку */}
                                <div className="absolute -left-12 top-1/2 w-8 h-[2px] bg-blue-500/40 animate-wind-1"></div>
                                <div className="absolute -left-20 top-1/3 w-12 h-[1px] bg-indigo-500/30 animate-wind-2"></div>
                            </h1>


                            <div className="relative max-w-2xl mx-auto">
                                <div className="relative group/input">
                                    <input
                                        type="text"
                                        value={query}
                                        placeholder="Введіть місто або номер..."
                                        className="w-full px-10 py-7 bg-slate-950/40 border border-white/10 rounded-[2.5rem] text-white text-xl outline-none focus:border-blue-500/50 transition-all placeholder:text-slate-600"
                                        onFocus={() => setShowSuggestions(true)}
                                        onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
                                        onChange={(e) => { setQuery(e.target.value); setVisibleCount(9); setShowSuggestions(true); }}
                                    />
                                    <div className="absolute right-4 top-1/2 -translate-y-1/2 w-14 h-14 bg-blue-600 rounded-full flex items-center justify-center shadow-lg cursor-pointer hover:scale-105 transition-transform">🔍</div>

                                    {/* Підказки з капсульною формою та скролом */}
                                    {showSuggestions && suggestions.length > 0 && (
                                        <div className="absolute top-[115%] left-0 right-0 bg-[#1e293b]/95 backdrop-blur-3xl border border-white/10 rounded-[2.5rem] shadow-[0_25px_60px_rgba(0,0,0,0.6)] z-50 overflow-hidden animate-in fade-in slide-in-from-top-4 duration-300">
                                            <div className="max-h-[280px] overflow-y-auto custom-scrollbar p-3 text-left">
                                                {suggestions.map((item, idx) => (
                                                    <button key={idx} className="w-full px-8 py-5 text-left hover:bg-blue-600/20 text-slate-300 hover:text-white transition-all flex items-center gap-4 group rounded-[2rem]"
                                                        onClick={() => { setQuery(item); setShowSuggestions(false); }}>
                                                        <span className="text-blue-500 opacity-40 group-hover:opacity-100 group-hover:translate-x-1 transition-all text-xs">↳</span>
                                                        <span className="font-medium tracking-wide">{item}</span>
                                                    </button>
                                                ))}
                                            </div>
                                            <div className="absolute bottom-0 left-0 right-0 h-10 bg-gradient-to-t from-[#1e293b] to-transparent pointer-events-none opacity-80"></div>
                                        </div>
                                    )}
                                </div>
                                <div className="flex justify-center gap-3 mt-8">
                                    {['departure', 'duration'].map(type => (
                                        <button key={type} onClick={() => setSortBy(type)} className={`px-8 py-3 rounded-xl text-[10px] font-bold uppercase tracking-widest border transition-all ${sortBy === type ? 'bg-blue-600 border-blue-400 shadow-lg text-white' : 'bg-white/5 border-white/10 text-slate-500 hover:bg-white/10'}`}>
                                            ● {type === 'departure' ? 'За часом' : 'Найшвидші'}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </header>

                {/* Секція результатів */}
                <section className="relative mb-32">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-16 px-2">
                        <div className="relative group">
                            <h2 className="text-4xl md:text-5xl font-black tracking-tighter uppercase italic text-white animate-in fade-in slide-in-from-left-8 duration-700">
                                Доступні <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-200">Рейси</span>
                            </h2>
                            <div className="relative mt-3 h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                                <div className="absolute top-0 left-0 h-full w-32 bg-blue-600 rounded-full animate-line-flow shadow-[0_0_15px_rgba(37,99,235,0.5)]"></div>
                            </div>
                        </div>

                        <div className="bg-white/5 border border-white/10 px-8 py-4 rounded-[1.5rem] backdrop-blur-xl shadow-lg hover:border-blue-500/30 transition-colors duration-500">
                            <p className="text-slate-500 font-bold uppercase tracking-[0.2em] text-[10px] mb-1">Знайдено</p>
                            <div className="flex items-baseline gap-2">
                                <span className="text-white text-4xl font-black tracking-tighter leading-none min-w-[1ch]">
                                    <AnimatedCounter targetValue={sortedTrains.length} />
                                </span>
                                <span className="text-blue-500 text-xs font-black uppercase italic tracking-widest">рейсів</span>
                            </div>
                        </div>
                    </div>

                    <TrainList trains={sortedTrains.slice(0, 9)} />

                    {sortedTrains.length > 9 && (
                        <div className="mt-16 space-y-16" ref={nextBatchRef}>
                            <div className="flex items-center justify-center opacity-40">
                                <div className="h-px bg-white/20 flex-1"></div>
                                <span className="px-6 text-[9px] font-bold uppercase tracking-[0.4em] text-blue-400 text-center">Додаткові результати</span>
                                <div className="h-px bg-white/20 flex-1"></div>
                            </div>
                            <div className="animate-in fade-in slide-in-from-bottom-10 duration-700">
                                <TrainList trains={sortedTrains.slice(9, visibleCount)} />
                            </div>
                        </div>
                    )}

                    {isLoading && (
                        <div className="flex justify-center py-20 animate-pulse">
                            <div className="w-10 h-10 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                        </div>
                    )}

                    {!isLoading && visibleCount < sortedTrains.length && (
                        <div className="mt-20 flex justify-center pb-20">
                            <button onClick={loadMore} className="px-12 py-5 bg-white/5 border border-white/10 rounded-2xl text-[11px] font-black uppercase tracking-widest hover:bg-blue-600 hover:border-blue-400 transition-all shadow-xl active:scale-95 text-white">
                                Завантажити ще рейси
                            </button>
                        </div>
                    )}
                </section>

                {/* ПРЕМІАЛЬНИЙ ФУТЕР */}
                <footer className="relative mt-40 pt-20 pb-10 overflow-hidden border-t border-white/5">
                    <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-12 mb-20 px-4">
                        {/* Лого та опис */}
                        <div className="space-y-4">
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center font-black text-xs">UA</div>
                                <span className="text-xs font-black uppercase tracking-[0.3em]">Railways</span>
                            </div>
                            <p className="text-[10px] text-slate-500 font-medium uppercase tracking-wider max-w-[200px]">
                                Цифрова екосистема для швидких та комфортних подорожей.
                            </p>
                        </div>

                        {/* Соціальні мережі */}
                        <div className="flex flex-col items-center md:items-start gap-4">
                            <span className="text-[9px] font-black uppercase tracking-[0.5em] text-blue-400">Слідкуйте за нами</span>
                            <div className="flex gap-4">
                                {['FB', 'IG', 'TG'].map((s) => (
                                    <button key={s} className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-[10px] font-black hover:bg-blue-600 hover:shadow-[0_0_20px_rgba(37,99,235,0.3)] transition-all">{s}</button>
                                ))}
                            </div>
                        </div>

                        {/* Контакти — тепер як декоративні елементи */}
                        <div className="flex flex-col md:items-end gap-2 text-right">
                            <span className="text-[9px] font-black uppercase tracking-[0.5em] text-slate-500">Підтримка 24/7</span>
                            {/* Номер телефону без посилання */}
                            <span className="text-lg font-black tracking-tighter text-white cursor-default select-none">
                                0 800 503 111
                            </span>
                            {/* Пошта без посилання */}
                            <span className="text-[9px] font-black text-slate-600 uppercase tracking-widest cursor-default select-none">
                                callcenter@uz.gov.ua
                            </span>
                        </div>
                    </div>

                    {/* Копірайт */}
                    <div className="flex justify-center opacity-40">
                        <p className="text-[9px] font-black uppercase tracking-[0.5em]">© 2026 UKRAINIAN RAILWAYS • DIGITAL FUTURE</p>
                    </div>
                </footer>

            </div>

            {/* ВСІ АНІМАЦІЇ В ОДНОМУ МІСЦІ */}
            <style dangerouslySetInnerHTML={{
                __html: `
                @keyframes lineFlow { 0% { transform: translateX(-100%); } 100% { transform: translateX(0%); } }
                @keyframes speed-blur { 0%, 100% { transform: translate(10px, 5px); opacity: 0.2; } 50% { transform: translate(-5px, -2px); opacity: 0.5; } }
                @keyframes float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }
                @keyframes wind-1 { 0% { transform: translateX(-100px); opacity: 0; } 50% { opacity: 1; } 100% { transform: translateX(200px); opacity: 0; } }
                @keyframes wind-2 { 0% { transform: translateX(-150px); opacity: 0; } 50% { opacity: 0.8; } 100% { transform: translateX(250px); opacity: 0; } }
                
                .animate-line-flow { animation: lineFlow 1.2s cubic-bezier(0.2, 0.8, 0.2, 1) forwards; }
                .animate-speed-blur { animation: speed-blur 3s infinite alternate ease-in-out; }
                .animate-float { animation: float 4s infinite ease-in-out; }
                .animate-wind-1 { animation: wind-1 2s infinite linear; }
                .animate-wind-2 { animation: wind-2 2.5s infinite linear; }
                
                .custom-scrollbar::-webkit-scrollbar { width: 6px; }
                .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
                .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(59, 130, 246, 0.3); border-radius: 10px; }
            `}} />
        </div>
    );
}

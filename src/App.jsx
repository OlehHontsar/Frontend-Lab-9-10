import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Booking from './pages/Booking'; // Імпортуємо реальну сторінку, яку ми створили
import MyTickets from './pages/MyTickets'; // Не забудьте імпортувати

function App() {
  return (
    <Router>
      <Routes>
        {/* Головна сторінка зі списком потягів */}
        <Route path="/" element={<Home />} />
        
        {/* Тепер тут не заглушка, а повноцінна сторінка Booking */}
        <Route path="/booking/:trainId" element={<Booking />} />
        <Route path="/my-tickets" element={<MyTickets />} />
      </Routes>
    </Router>
  );
}

export default App;

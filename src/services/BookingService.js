export const BookingService = {
  saveBooking: (bookingData) => {
    const existing = JSON.parse(localStorage.getItem('bookings') || '[]');
    existing.push({ ...bookingData, date: new Date().toISOString() });
    localStorage.setItem('bookings', JSON.stringify(existing));
  },

  getBookedSeats: (trainId) => {
    const bookings = JSON.parse(localStorage.getItem('bookings') || '[]');
    return bookings
      .filter(b => b.trainId === trainId)
      .flatMap(b => b.seats);
  },

  clearTrainBookings: (trainId) => {
    const allBookings = JSON.parse(localStorage.getItem('bookings') || '[]');
    const filtered = allBookings.filter(b => b.trainId !== trainId);
    localStorage.setItem('bookings', JSON.stringify(filtered));
  },

  getAllBookings: () => {
    return JSON.parse(localStorage.getItem('bookings') || '[]');
  },

  deleteBooking: (bookingDate) => {
    const allBookings = JSON.parse(localStorage.getItem('bookings') || '[]');
    const filtered = allBookings.filter(b => b.date !== bookingDate);
    localStorage.setItem('bookings', JSON.stringify(filtered));
  },

  // НОВИЙ МЕТОД: Оновлення імені пасажира
  updatePassengerName: (bookingDate, newName) => {
    const allBookings = JSON.parse(localStorage.getItem('bookings') || '[]');
    const updated = allBookings.map(b =>
      b.date === bookingDate ? { ...b, name: newName } : b
    );
    localStorage.setItem('bookings', JSON.stringify(updated));
  }
};

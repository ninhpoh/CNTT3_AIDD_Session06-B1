import {useCallback, useEffect, useState} from 'react';
import MyBookingsPage from './MyBookingsPage.jsx';
import RoomsPage from './RoomsPage.jsx';

const CURRENT_USER = 'Nam';

export default function App() {
  const [tab, setTab] = useState('rooms');
  const [rooms, setRooms] = useState([]);
  const [bookings, setBookings] = useState([]);

  const loadData = useCallback(async () => {
    const [roomsRes, bookingsRes] = await Promise.all([fetch('/api/rooms'), fetch('/api/bookings')]);
    if (roomsRes.ok) setRooms(await roomsRes.json());
    if (bookingsRes.ok) setBookings(await bookingsRes.json());
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const myBookingsCount = bookings.filter((b) => b.owner === CURRENT_USER).length;

  return (
    <main className="container">
      <header className="topbar">
        <h1>Đặt phòng họp</h1>
        <nav className="tabs" aria-label="Điều hướng">
          <button
            type="button"
            className={tab === 'rooms' ? 'tab active' : 'tab'}
            onClick={() => setTab('rooms')}
          >
            Phòng họp
          </button>
          <button
            type="button"
            className={tab === 'my-bookings' ? 'tab active' : 'tab'}
            onClick={() => setTab('my-bookings')}
          >
            Lịch của tôi ({myBookingsCount})
          </button>
        </nav>
      </header>

      {tab === 'rooms' ? (
        <RoomsPage rooms={rooms} bookings={bookings} owner={CURRENT_USER} onBooked={loadData} />
      ) : (
        <MyBookingsPage bookings={bookings} owner={CURRENT_USER} onCancel={loadData} />
      )}
    </main>
  );
}

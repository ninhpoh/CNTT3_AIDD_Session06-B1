import {useState} from 'react';
import BookingForm from './BookingForm.jsx';
import RoomsPage from './RoomsPage.jsx';
import MyBookingsPage from './MyBookingsPage.jsx';

const TABS = [
  {id: 'booking', label: 'Đặt phòng'},
  {id: 'rooms', label: 'Phòng họp'},
  {id: 'my-bookings', label: 'Lịch của tôi'},
];

export default function App() {
  const [activeTab, setActiveTab] = useState('booking');
  const [prefill, setPrefill] = useState({roomId: '1', date: '2026-12-16'});

  const handleBookRoom = (roomId, date) => {
    setPrefill({roomId: String(roomId), date});
    setActiveTab('booking');
  };

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="header-inner">
          <span className="brand-title">Đặt phòng họp</span>
          <nav className="nav-tabs" aria-label="Điều hướng chính">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                className={`nav-tab${activeTab === tab.id ? ' active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <main className="page-container">
        {activeTab === 'booking' && (
          <BookingForm initialRoomId={prefill.roomId} initialDate={prefill.date} />
        )}
        {activeTab === 'rooms' && <RoomsPage onBookRoom={handleBookRoom} />}
        {activeTab === 'my-bookings' && <MyBookingsPage />}
      </main>
    </div>
  );
}

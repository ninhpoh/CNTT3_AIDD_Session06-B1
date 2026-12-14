import {useEffect, useState} from 'react';
import {formatDate} from './date.js';

export default function RoomsPage({onBookRoom}) {
  const [date, setDate] = useState('2026-12-14');
  const [rooms, setRooms] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError('');

    Promise.all([
      fetch('/api/rooms').then((res) => res.json()),
      fetch(`/api/bookings?date=${encodeURIComponent(date)}`).then((res) => res.json()),
    ])
      .then(([roomsData, bookingsData]) => {
        if (cancelled) return;
        setRooms(roomsData);
        setBookings(bookingsData);
      })
      .catch(() => {
        if (!cancelled) setError('Không thể tải thông tin phòng họp');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [date]);

  return (
    <section>
      <h1 className="page-title">Phòng họp</h1>

      <div className="toolbar">
        <label className="date-pill">
          <span>Ngày: {formatDate(date)}</span>
          <input
            type="date"
            className="date-pill-input"
            aria-label="Chọn ngày"
            value={date}
            onChange={(event) => event.target.value && setDate(event.target.value)}
          />
        </label>
      </div>

      {error && (
        <p className="form-message error" role="alert">
          {error}
        </p>
      )}

      {!loading && !error && (
        <div className="cards-grid">
          {rooms.map((room) => {
            const roomBookings = bookings.filter((b) => b.room_id === room.id);
            return (
              <article key={room.id} className="card room-card">
                <h2 className="card-title">{room.name}</h2>
                <p className="card-meta">Sức chứa: {room.capacity} người</p>
                <div className="room-slots">
                  {roomBookings.length === 0 ? (
                    <p className="slot-text">Còn trống cả ngày</p>
                  ) : (
                    roomBookings.map((b) => (
                      <p key={b.id} className="slot-text">
                        {b.start_time}–{b.end_time} đã đặt
                      </p>
                    ))
                  )}
                </div>
                <div className="card-actions">
                  <button
                    type="button"
                    className="btn-primary"
                    onClick={() => onBookRoom(room.id, date)}
                  >
                    Đặt phòng này
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}

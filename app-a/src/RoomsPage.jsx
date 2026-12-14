import {useState} from 'react';
import BookingForm from './BookingForm.jsx';

export default function RoomsPage({rooms, bookings, owner, onBooked}) {
  const [selectedRoomId, setSelectedRoomId] = useState('1');

  return (
    <section className="rooms-layout">
      <div>
        <h2>Danh sách phòng họp</h2>
        <div className="room-list">
          {rooms.map((room) => {
            const roomBookings = bookings.filter((b) => String(b.roomId) === String(room.id));
            const isSelected = String(selectedRoomId) === String(room.id);
            return (
              <article key={room.id} className={`card ${isSelected ? 'card-selected' : ''}`}>
                <div className="card-header">
                  <div>
                    <h3>{room.name}</h3>
                    <p className="muted">Sức chứa: {room.capacity} người</p>
                  </div>
                  <button
                    type="button"
                    className={isSelected ? 'btn-secondary active' : 'btn-secondary'}
                    onClick={() => setSelectedRoomId(String(room.id))}
                  >
                    {isSelected ? 'Đang chọn' : 'Chọn phòng'}
                  </button>
                </div>

                <div className="room-schedule">
                  <strong>Lịch đã đặt:</strong>
                  {roomBookings.length === 0 ? (
                    <p className="muted">Chưa có lịch đặt</p>
                  ) : (
                    <ul>
                      {roomBookings.map((b) => (
                        <li key={b.id}>
                          <span>{b.date}</span> · <span>{b.startTime}–{b.endTime}</span> ·{' '}
                          <strong>{b.title}</strong> ({b.owner})
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <BookingForm
        rooms={rooms}
        selectedRoomId={selectedRoomId}
        onSelectRoom={setSelectedRoomId}
        owner={owner}
        onBooked={onBooked}
      />
    </section>
  );
}

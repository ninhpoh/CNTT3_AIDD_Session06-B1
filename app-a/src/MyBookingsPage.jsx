import {useState} from 'react';

export default function MyBookingsPage({bookings, owner, onCancel}) {
  const [cancelingId, setCancelingId] = useState(null);
  const [message, setMessage] = useState('');

  const myBookings = bookings.filter((b) => b.owner === owner);

  const handleCancel = async (booking) => {
    setCancelingId(booking.id);
    setMessage('');
    const response = await fetch(`/api/bookings/${booking.id}`, {method: 'DELETE'});
    setCancelingId(null);
    if (response.ok) {
      setMessage(`Đã hủy lịch "${booking.title}"`);
      if (onCancel) onCancel();
    } else {
      const result = await response.json().catch(() => ({}));
      setMessage(result.error || 'Không thể hủy lịch');
    }
  };

  return (
    <section>
      <h2>Lịch của tôi ({owner})</h2>
      {message && <p className="status success">{message}</p>}
      {myBookings.length === 0 ? (
        <p className="muted">Bạn chưa có lịch đặt phòng nào.</p>
      ) : (
        <div className="booking-list">
          {myBookings.map((booking) => (
            <article key={booking.id} className="card booking-item">
              <div>
                <h3>{booking.title}</h3>
                <p className="muted">
                  {booking.roomName} · {booking.date} · {booking.startTime}–{booking.endTime}
                </p>
              </div>
              <button
                type="button"
                className="btn-danger"
                disabled={cancelingId === booking.id}
                onClick={() => handleCancel(booking)}
              >
                {cancelingId === booking.id ? 'Đang hủy...' : 'Hủy lịch'}
              </button>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

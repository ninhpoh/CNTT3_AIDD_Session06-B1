import {useEffect, useState} from 'react';
import {formatDate} from './date.js';

export default function MyBookingsPage() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [confirmTarget, setConfirmTarget] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const loadBookings = () => {
    setLoading(true);
    setError('');
    fetch('/api/bookings?owner=Nam')
      .then((res) => res.json())
      .then((data) => setBookings(data))
      .catch(() => setError('Không thể tải danh sách lịch đặt'))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadBookings();
  }, []);

  const handleConfirmCancel = async () => {
    if (!confirmTarget) return;
    setSubmitting(true);
    setError('');
    try {
      const res = await fetch(`/api/bookings/${confirmTarget.id}/cancel`, {
        method: 'PATCH',
      });
      const result = await res.json();
      if (!res.ok) {
        setError(result.error || 'Không thể hủy lịch');
      } else {
        setBookings((prev) =>
          prev.map((item) =>
            item.id === confirmTarget.id ? {...item, status: 'cancelled'} : item,
          ),
        );
      }
      setConfirmTarget(null);
    } catch {
      setError('Không thể kết nối máy chủ');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section>
      <h1 className="page-title">Lịch của tôi</h1>

      {error && (
        <p className="form-message error" role="alert">
          {error}
        </p>
      )}

      {!loading && bookings.length === 0 && (
        <p className="empty-state">Chưa có lịch đặt phòng nào.</p>
      )}

      {!loading && bookings.length > 0 && (
        <div className="cards-grid">
          {bookings.map((booking) => {
            const isCancelled = booking.status === 'cancelled';
            return (
              <article key={booking.id} className="card booking-card">
                <h2 className="card-title">{booking.title}</h2>
                <p className="card-meta">{booking.room_name}</p>
                <p className="card-meta">
                  {formatDate(booking.date)} · {booking.start_time}–{booking.end_time}
                </p>
                <div className="status-row">
                  <span className={`status-badge ${isCancelled ? 'cancelled' : 'booked'}`}>
                    {isCancelled ? 'Đã hủy' : 'Đã đặt'}
                  </span>
                </div>
                {!isCancelled && (
                  <div className="card-actions">
                    <button
                      type="button"
                      className="btn-outline-danger"
                      onClick={() => setConfirmTarget(booking)}
                    >
                      Hủy lịch
                    </button>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}

      {confirmTarget && (
        <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="cancel-dialog-title">
          <div className="modal-card">
            <h2 id="cancel-dialog-title" className="modal-title">
              Xác nhận hủy lịch
            </h2>
            <p className="modal-body">
              Bạn có chắc muốn hủy lịch &ldquo;{confirmTarget.title}&rdquo; vào ngày{' '}
              {formatDate(confirmTarget.date)} ({confirmTarget.start_time}–{confirmTarget.end_time})?
            </p>
            <div className="modal-actions">
              <button
                type="button"
                className="btn-secondary"
                disabled={submitting}
                onClick={() => setConfirmTarget(null)}
              >
                Quay lại
              </button>
              <button
                type="button"
                className="btn-primary"
                disabled={submitting}
                onClick={handleConfirmCancel}
              >
                {submitting ? 'Đang hủy...' : 'Xác nhận hủy'}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

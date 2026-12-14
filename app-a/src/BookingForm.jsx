import {useEffect, useState} from 'react';

const empty = {roomId: '1', owner: 'Nam', title: '', date: '2026-12-16', startTime: '09:00', endTime: '10:00'};

export default function BookingForm({rooms = [], selectedRoomId, onSelectRoom, owner = 'Nam', onBooked}) {
  const [form, setForm] = useState({...empty, owner});
  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    if (selectedRoomId) {
      setForm((prev) => ({...prev, roomId: String(selectedRoomId)}));
    }
  }, [selectedRoomId]);

  const field = (name) => ({
    value: form[name],
    onChange: (event) => {
      const nextValue = event.target.value;
      setForm((prev) => ({...prev, [name]: nextValue}));
      if (name === 'roomId' && onSelectRoom) {
        onSelectRoom(nextValue);
      }
    },
  });

  const submit = async (event) => {
    event.preventDefault();
    setMessage('');
    const response = await fetch('/api/bookings', {
      method: 'POST',
      headers: {'content-type': 'application/json'},
      body: JSON.stringify({...form, owner}),
    });
    const result = await response.json();
    if (response.ok) {
      setIsError(false);
      setMessage('Đã đặt phòng');
      setForm((prev) => ({...prev, title: ''}));
      if (onBooked) onBooked();
    } else {
      setIsError(true);
      setMessage(result.error || 'Không thể đặt phòng');
    }
  };

  return (
    <form className="booking-form" onSubmit={submit}>
      <h2>Đặt phòng</h2>
      <label>
        Phòng
        <select {...field('roomId')}>
          {rooms.map((room) => (
            <option key={room.id} value={room.id}>
              {room.name} ({room.capacity} người)
            </option>
          ))}
        </select>
      </label>
      <label>
        Nội dung
        <input placeholder="Ví dụ: Họp dự án" {...field('title')} required />
      </label>
      <label>
        Ngày
        <input type="date" {...field('date')} required />
      </label>
      <div className="time-row">
        <label>
          Từ
          <input type="time" {...field('startTime')} required />
        </label>
        <label>
          Đến
          <input type="time" {...field('endTime')} required />
        </label>
      </div>
      <button type="submit">Đặt phòng</button>
      {message && <p className={isError ? 'status error' : 'status success'}>{message}</p>}
    </form>
  );
}

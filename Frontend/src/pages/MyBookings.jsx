import { useEffect, useState } from 'react';
import { api } from '../api';
import { Banner, Msg } from '../ui';

export default function MyBookings() {
  const [list, setList] = useState([]);
  const [msg, setMsg] = useState(null);

  useEffect(() => {
    api('/bookings/mine').then(setList).catch((e) => setMsg({ err: 1, text: e.message }));
  }, []);

  return (
    <>
      <Banner title="My Bookings" />
      <section className="sec stack">
        <Msg m={msg} />
        {list.length === 0 && <p className="muted">No bookings yet.</p>}
        {list.map((b) => (
          <div className="card" key={b._id}>
            <h3>{b.classItem?.title}</h3>
            <span className={`badge ${b.status}`}>{b.status}</span>
            <p>Slot: {b.preferredSlot}</p>
            {b.status === 'accepted' && (b.meetLink ? <a className="pill" style={{ alignSelf: 'flex-start' }} href={b.meetLink} target="_blank" rel="noreferrer">Join on Google Meet</a> : <p className="muted">Meet link will be shared soon.</p>)}
          </div>
        ))}
      </section>
    </>
  );
}
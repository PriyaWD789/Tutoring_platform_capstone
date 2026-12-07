import { useEffect, useState } from 'react';
import { api } from '../api';
import { Banner, Msg } from '../ui';

export default function Dashboard() {
  const [tab, setTab] = useState('requests');
  const [stats, setStats] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [messages, setMessages] = useState([]);
  const [feedback, setFeedback] = useState([]);
  const [links, setLinks] = useState({});
  const [msg, setMsg] = useState(null);

  const load = () =>
    Promise.all([api('/bookings/stats'), api('/bookings'), api('/messages'), api('/feedback')])
      .then(([s, b, m, f]) => { setStats(s); setBookings(b); setMessages(m); setFeedback(f); })
      .catch((e) => setMsg({ err: 1, text: e.message }));

  useEffect(() => { load(); }, []);

  const decide = async (id, status) => {
    try {
      const r = await api(`/bookings/${id}`, 'PATCH', { status, meetLink: links[id] });
      setMsg({ text: `Booking ${status}. Email ${r.emailSent ? 'sent' : 'not sent'}.` });
      load();
    } catch (e) {
      setMsg({ err: 1, text: e.message });
    }
  };

  return (
    <>
      <Banner title="Admin Dashboard" />
      <section className="sec stack">
        <Msg m={msg} />
        <div className="grid">
          {stats.map((s) => (
            <div className="card" key={s.classId}>
              <h3>{s.title}</h3>
              <div className="stat">{s.accepted}</div>
              <span className="muted">enrolled, {s.pending} pending</span>
            </div>
          ))}
        </div>

        <div className="tabs">
          {['requests', 'messages', 'feedback'].map((t) => (
            <button key={t} className={`pill ${tab === t ? '' : 'ghost'}`} onClick={() => setTab(t)}>{t}</button>
          ))}
        </div>

        {tab === 'requests' && bookings.map((b) => (
          <div className="card" key={b._id}>
            <h3>{b.student?.name} <span className="muted">({b.student?.email})</span></h3>
            <p>{b.classItem?.title} | {b.preferredSlot}</p>
            {b.note && <p className="muted">Note: {b.note}</p>}
            <span className={`badge ${b.status}`}>{b.status}</span>
            {b.status === 'pending' && (
              <div className="row">
                <input placeholder="Meet link (https://meet.google.com/...)" value={links[b._id] || ''} onChange={(e) => setLinks({ ...links, [b._id]: e.target.value })} />
                <button className="pill" onClick={() => decide(b._id, 'accepted')}>Accept</button>
                <button className="pill red" onClick={() => decide(b._id, 'rejected')}>Reject</button>
              </div>
            )}
            {b.status === 'accepted' && b.meetLink && <p className="muted">{b.meetLink}</p>}
          </div>
        ))}

        {tab === 'messages' && messages.map((m) => (
          <div className="card" key={m._id}>
            <h3>{m.student?.name} <span className="muted">({m.student?.email})</span></h3>
            <p>{m.text}</p>
            <span className="muted">{new Date(m.createdAt).toLocaleString()}</span>
          </div>
        ))}

        {tab === 'feedback' && feedback.map((f) => (
          <div className="card" key={f._id}>
            <h3>{f.name} <span className="muted">{f.rating} / 5</span></h3>
            <p>{f.comment}</p>
          </div>
        ))}
      </section>
    </>
  );
}
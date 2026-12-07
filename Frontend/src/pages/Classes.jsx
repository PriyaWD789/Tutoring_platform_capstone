import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../api';
import { useAuth } from '../AuthContext';
import { Banner, Msg } from '../ui';

export default function Classes() {
  const [classes, setClasses] = useState([]);
  const [open, setOpen] = useState(null);
  const [form, setForm] = useState({ preferredSlot: '', note: '' });
  const [msg, setMsg] = useState(null);
  const { user } = useAuth();
  const nav = useNavigate();

  useEffect(() => {
    api('/classes').then(setClasses).catch((e) => setMsg({ err: 1, text: e.message }));
  }, []);

  const book = async (e, classId) => {
    e.preventDefault();
    try {
      await api('/bookings', 'POST', { classId, ...form });
      setMsg({ text: 'Request sent. You will get an email once it is accepted.' });
      setOpen(null);
      setForm({ preferredSlot: '', note: '' });
    } catch (err) {
      setMsg({ err: 1, text: err.message });
    }
  };

  return (
    <>
      <Banner title="Classes" sub="All classes are one-on-one and held online." />
      <section className="sec">
        <Msg m={msg} />
        <div className="grid">
          {classes.map((c) => (
            <div className="card" key={c._id}>
              <h3>{c.title}</h3>
              <p>{c.description}</p>
              <span className="muted">{c.mode}</span>
              {open === c._id ? (
                <form onSubmit={(e) => book(e, c._id)}>
                  <input required placeholder="Preferred slot, e.g. Saturday 6 PM" value={form.preferredSlot} onChange={(e) => setForm({ ...form, preferredSlot: e.target.value })} />
                  <textarea placeholder="Anything I should know? (optional)" value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} />
                  <button className="pill">Send request</button>
                </form>
              ) : (
                user?.role !== 'admin' && (
                  <div><button className="pill" onClick={() => (user ? setOpen(c._id) : nav('/login'))}>Book this class</button></div>
                )
              )}
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
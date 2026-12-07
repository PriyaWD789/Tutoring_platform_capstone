import { useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api';
import { useAuth } from '../AuthContext';
import { Banner, Msg } from '../ui';

export default function Feedback() {
  const { user } = useAuth();
  const [f, setF] = useState({ name: '', rating: 5, comment: '' });
  const [text, setText] = useState('');
  const [m1, setM1] = useState(null);
  const [m2, setM2] = useState(null);

  const sendFeedback = async (e) => {
    e.preventDefault();
    try {
      await api('/feedback', 'POST', { ...f, rating: Number(f.rating) });
      setM1({ text: 'Thank you for the feedback.' });
      setF({ name: '', rating: 5, comment: '' });
    } catch (err) {
      setM1({ err: 1, text: err.message });
    }
  };

  const sendMessage = async (e) => {
    e.preventDefault();
    try {
      await api('/messages', 'POST', { text });
      setM2({ text: 'Message sent.' });
      setText('');
    } catch (err) {
      setM2({ err: 1, text: err.message });
    }
  };

  return (
    <>
      <Banner title="Feedback" sub="Tell me how the classes went, or send me a message." />
      <section className="sec grid">
        <div className="card">
          <h3>Feedback form</h3>
          <Msg m={m1} />
          <form onSubmit={sendFeedback}>
            <input required placeholder="Your name" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} />
            <select value={f.rating} onChange={(e) => setF({ ...f, rating: e.target.value })}>
              {[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{n} / 5</option>)}
            </select>
            <textarea rows="4" placeholder="Comments" value={f.comment} onChange={(e) => setF({ ...f, comment: e.target.value })} />
            <button className="pill">Submit</button>
          </form>
        </div>
        <div className="card">
          <h3>Message the tutor</h3>
          {user ? (
            <>
              <Msg m={m2} />
              <form onSubmit={sendMessage}>
                <textarea required rows="5" placeholder="Your message" value={text} onChange={(e) => setText(e.target.value)} />
                <button className="pill">Send message</button>
              </form>
            </>
          ) : (
            <p>Please <Link to="/login"><b>login</b></Link> to send a message.</p>
          )}
        </div>
      </section>
    </>
  );
}
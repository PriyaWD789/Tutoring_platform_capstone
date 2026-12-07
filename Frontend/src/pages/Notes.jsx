import { useEffect, useState } from 'react';
import { api, API } from '../api';
import { Banner, Msg } from '../ui';

export default function Notes() {
  const [notes, setNotes] = useState([]);
  const [msg, setMsg] = useState(null);

  useEffect(() => {
    api('/notes').then(setNotes).catch((e) => setMsg({ err: 1, text: e.message }));
  }, []);

  const url = (u) => (u.startsWith('http') ? u : `${API}${u}`);

  return (
    <>
      <Banner title="Notes" sub="Free PDFs to download." />
      <section className="sec">
        <Msg m={msg} />
        <div className="grid">
          {notes.map((n) => (
            <div className="card" key={n._id}>
              <h3>{n.title}</h3>
              <div><a className="pill" href={url(n.fileUrl)} target="_blank" rel="noreferrer" download>Download PDF</a></div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
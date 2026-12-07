import { useState } from 'react';
import { Link } from 'react-router-dom';

const features = [
  ['One-on-one sessions', 'Every class is private, so the pace and examples fit you.'],
  ['Online on Google Meet', 'Join from anywhere with a link shared after your request is accepted.'],
  ['Free notes', 'Download study notes as PDFs from the Notes page at any time.'],
  ['Email confirmation', 'You get an email once your class request is accepted.'],
  ['Track your bookings', 'See the status and Meet link of every request in one place.'],
  ['Message the tutor', 'Send a question or a doubt directly from the Feedback page.'],
];

const steps = [
  ['1', 'Create an account', 'Sign up in under a minute.'],
  ['2', 'Request a class', 'Pick a class and tell me a time that suits you.'],
  ['3', 'Join the session', 'Once accepted, the Meet link appears in My Bookings.'],
];

export default function Home() {
  const [noImg, setNoImg] = useState(false);
  return (
    <>
      <section className="hero">
        <div className="hero-l">
          <h1>Personal Online Tutoring</h1>
          <div className="dots">◆ ◆</div>
          <p>Learn at your own pace in private one-on-one sessions. Request a class, get a confirmation by email and join on Google Meet. Study notes are free to download.</p>
          <div className="row">
            <Link to="/classes" className="pill">Book a class</Link>
            <Link to="/about" className="pill ghost">Know more</Link>
          </div>
        </div>
        <div className="hero-r">
          <div className="circle">
            {noImg ? <span>P</span> : <img src="/profile.jpg" alt="Priya" onError={() => setNoImg(true)} />}
          </div>
        </div>
      </section>

      <section className="sec soft">
        <h2 className="title">What you get</h2>
        <div className="grid">
          {features.map(([t, d]) => (
            <div className="card" key={t}><h3>{t}</h3><p>{d}</p></div>
          ))}
        </div>
      </section>

      <section className="sec">
        <h2 className="title">How it works</h2>
        <div className="grid">
          {steps.map(([n, t, d]) => (
            <div className="card" key={n}>
              <div className="stat">{n}</div>
              <h3>{t}</h3>
              <p>{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="cta">
        <h2>Ready to start?</h2>
        <Link to="/signup" className="pill light">Create your account</Link>
      </section>
    </>
  );
}
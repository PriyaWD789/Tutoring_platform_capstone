import { Link } from 'react-router-dom';
import { Banner } from '../ui';

export default function About() {
  return (
    <>
      <Banner title="About" sub="The person and the idea behind this platform." />
      <section className="sec about">
        <img className="about-photo" src="/profile.jpg" alt="Priya" onError={(e) => (e.target.style.display = 'none')} />
        <div className="stack">
          <div className="card">
            <h3>Hi, I am Priya</h3>
            <p>I am a first-year B.Tech CSE (AI &amp; ML) student at K.R. Mangalam University. I enjoy explaining things in a simple, step by step way, and this platform is where I do that one-on-one.</p>
          </div>
          <div className="card">
            <h3>Why I built this</h3>
            <p>Good help is easier to find when it is personal. I wanted one place where a student can ask for a session, get a clear confirmation and join without any back and forth.</p>
          </div>
          <div className="card">
            <h3>How the platform works</h3>
            <p>You create an account, request a slot, and I accept it from my dashboard. You then receive the Google Meet link by email and in My Bookings. Notes and a feedback form are available to everyone.</p>
          </div>
          <div><Link to="/classes" className="pill">See classes</Link></div>
        </div>
      </section>
    </>
  );
}
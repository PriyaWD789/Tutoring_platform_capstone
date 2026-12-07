import { useEffect, useRef, useState } from 'react';

export const Banner = ({ title, sub }) => (
  <div className="banner">
    <h1>{title}</h1>
    {sub && <p>{sub}</p>}
  </div>
);

export const Msg = ({ m }) => (m ? <p className={`msg ${m.err ? 'err' : ''}`}>{m.text}</p> : null);

export function Reveal({ children, delay = 0 }) {
  const ref = useRef(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const o = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setOn(true);
        o.disconnect();
      }
    }, { threshold: 0.15 });
    o.observe(ref.current);
    return () => o.disconnect();
  }, []);
  return (
    <div ref={ref} className={`reveal ${on ? 'in' : ''}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}
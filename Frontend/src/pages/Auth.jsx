import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../api';
import { useAuth } from '../AuthContext';
import { Msg } from '../ui';

export default function Auth({ mode }) {
  const signup = mode === 'signup';
  const [f, setF] = useState({ name: '', email: '', password: '' });
  const [msg, setMsg] = useState(null);
  const { login } = useAuth();
  const nav = useNavigate();
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    try {
      const data = await api(signup ? '/auth/signup' : '/auth/login', 'POST', f);
      login(data);
      nav(data.user.role === 'admin' ? '/dashboard' : '/classes');
    } catch (err) {
      setMsg({ err: 1, text: err.message });
    }
  };

  return (
    <div className="form-box">
      <h2 className="title">{signup ? 'Create account' : 'Login'}</h2>
      <Msg m={msg} />
      <form onSubmit={submit}>
        {signup && <input required placeholder="Full name" value={f.name} onChange={set('name')} />}
        <input required type="email" placeholder="Email" value={f.email} onChange={set('email')} />
        <input required type="password" placeholder="Password" value={f.password} onChange={set('password')} />
        <button className="pill">{signup ? 'Sign up' : 'Login'}</button>
      </form>
      <p className="muted" style={{ marginTop: 16 }}>
        {signup ? <>Already registered? <Link to="/login"><b>Login</b></Link></> : <>New here? <Link to="/signup"><b>Create an account</b></Link></>}
      </p>
    </div>
  );
}
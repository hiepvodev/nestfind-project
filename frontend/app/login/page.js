'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Nav from '../../components/Nav';
import { loginUser } from '../../lib/api';
import { LOGIN_PAGE, AUTH_INPUTS, STORAGE_KEYS } from '../../lib/constants';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    const response = await loginUser({ email, password });
    if (response?.token) {
      localStorage.setItem(STORAGE_KEYS.TOKEN, response.token);
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(response.user));
      router.push('/');
    } else {
      setError(response?.error || 'Login failed.');
    }
  };

  return (
    <div className="page-shell">
      <Nav />
      <main className="auth-form-card">
<h1>{LOGIN_PAGE.title}</h1>
      <form onSubmit={handleSubmit}>
        <label>{AUTH_INPUTS.email.label}</label>
        <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder={AUTH_INPUTS.email.placeholder} required />

        <label>{AUTH_INPUTS.password.label}</label>
        <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" placeholder={AUTH_INPUTS.password.placeholder} required />

          {error && <div className="error-message">{error}</div>}
          <button className="primary" type="submit">{LOGIN_PAGE.submit}</button>
        </form>
        <p>
          {LOGIN_PAGE.prompt} <a href={LOGIN_PAGE.linkHref}>{LOGIN_PAGE.promptLink}</a>
        </p>
      </main>
    </div>
  );
}

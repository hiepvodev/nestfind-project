'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Nav from '../../components/Nav';
import { registerUser } from '../../lib/api';
import { SIGNUP_PAGE, AUTH_INPUTS, STORAGE_KEYS } from '../../lib/constants';

export default function SignupPage() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    const response = await registerUser({ name, email, password });
    if (response?.token) {
      localStorage.setItem(STORAGE_KEYS.TOKEN, response.token);
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(response.user));
      router.push('/');
    } else {
      setError(response?.error || 'Signup failed.');
    }
  };

  return (
    <div className="page-shell">
      <Nav />
      <main className="auth-form-card">
<h1>{SIGNUP_PAGE.title}</h1>
      <form onSubmit={handleSubmit}>
        <label>{AUTH_INPUTS.name.label}</label>
        <input value={name} onChange={(e) => setName(e.target.value)} type="text" placeholder={AUTH_INPUTS.name.placeholder} required />

        <label>{AUTH_INPUTS.email.label}</label>
        <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder={AUTH_INPUTS.email.placeholder} required />

        <label>{AUTH_INPUTS.signupPassword.label}</label>
        <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" placeholder={AUTH_INPUTS.signupPassword.placeholder} required />

          {error && <div className="error-message">{error}</div>}
          <button className="primary" type="submit">{SIGNUP_PAGE.submit}</button>
        </form>
        <p>
          {SIGNUP_PAGE.prompt} <a href={SIGNUP_PAGE.linkHref}>{SIGNUP_PAGE.promptLink}</a>
        </p>
      </main>
    </div>
  );
}

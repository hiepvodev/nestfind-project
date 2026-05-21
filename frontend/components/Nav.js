'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { getUser } from '../lib/api';
import { BRAND_NAME, NAV_LINKS, NAV_AUTH_LABELS, STORAGE_KEYS } from '../lib/constants';

export default function Nav() {
  const router = useRouter();
  const [user, setUser] = useState(null);

  useEffect(() => {
    setUser(getUser());
  }, []);

  const handleLogout = () => {
    localStorage.removeItem(STORAGE_KEYS.TOKEN);
    localStorage.removeItem(STORAGE_KEYS.USER);
    setUser(null);
    router.push('/login');
  };

  return (
    <header className="nav-bar">
      <div className="brand">{BRAND_NAME}</div>
      <nav className="nav-links">
        {NAV_LINKS.map((link) => (
          <a key={link.href} href={link.href}>{link.label}</a>
        ))}
        {user ? (
          <>
            <span className="user-chip">{user.name}</span>
            <button className="secondary" onClick={handleLogout}>{NAV_AUTH_LABELS.logout}</button>
          </>
        ) : (
          <>
            <a href="/login">{NAV_AUTH_LABELS.login}</a>
            <a className="primary" href="/signup">{NAV_AUTH_LABELS.signup}</a>
          </>
        )}
      </nav>
    </header>
  );
}

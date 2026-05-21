'use client';

import { useEffect, useState } from 'react';
import Nav from '../../components/Nav';
import { fetchSavedListings } from '../../lib/api';
import ListingCard from '../../components/ListingCard';
import { SAVED_PAGE } from '../../lib/constants';

export default function SavedPage() {
  const [saved, setSaved] = useState([]);
  const [loading, setLoading] = useState(false);

  const loadSaved = async () => {
    setLoading(true);
    const data = await fetchSavedListings();
    setSaved(data?.saved || []);
    setLoading(false);
  };

  useEffect(() => {
    loadSaved();
  }, []);

  return (
    <div className="page-shell">
      <Nav />
      <main className="saved-shell">
        <div className="section-heading">
          <h1>{SAVED_PAGE.title}</h1>
          <p>{SAVED_PAGE.subtitle}</p>
        </div>
        {loading ? (
          <p>{SAVED_PAGE.loading}</p>
        ) : saved.length ? (
          <div className="listing-grid">
            {saved.map((listing) => <ListingCard key={listing.id} listing={listing} saved reload={loadSaved} />)}
          </div>
        ) : (
          <p>{SAVED_PAGE.empty}</p>
        )}
      </main>
    </div>
  );
}

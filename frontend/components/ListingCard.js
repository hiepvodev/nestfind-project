'use client';

import { useEffect, useState } from 'react';
import { saveListing, unsaveListing } from '../lib/api';
import { LISTING_ICON_MAP } from '../lib/constants';

export default function ListingCard({ listing, saved: initialSaved = false, reload }) {
  const [saved, setSaved] = useState(initialSaved);
  const [message, setMessage] = useState('');

  useEffect(() => {
    setSaved(initialSaved);
  }, [initialSaved]);

  const handleSave = async () => {
    const result = saved ? await unsaveListing(listing.id) : await saveListing(listing.id);
    if (result?.success) {
      setSaved(!saved);
      setMessage(saved ? 'Removed' : 'Saved');
      if (reload) reload();
      setTimeout(() => setMessage(''), 1800);
    }
  };

  const bannerIcon = LISTING_ICON_MAP[listing.type] || '🏘️';
  const badgeText = listing.rating >= 4.8 ? 'Top pick' : listing.type === 'Studio' ? 'New' : '';

  return (
    <article className={`card listing-card type-${listing.type.toLowerCase()}`}>
      <div className="card-banner">
        <div className="card-banner-top">
          {badgeText && <span className="card-tag">{badgeText}</span>}
          <button className="heart-btn" onClick={handleSave} aria-label={saved ? 'Remove favorite' : 'Save listing'}>
            {saved ? '♥' : '♡'}
          </button>
        </div>
        <div className="banner-icon">{bannerIcon}</div>
      </div>
      <div className="card-body">
        <h3>{listing.title}</h3>
        <p className="meta">{listing.city} · {listing.type} · {listing.bathrooms} bath</p>
        <div className="card-details">
          <span className="price">${listing.price}</span>
          <span className="per-night">/ night</span>
          <span className="rating">⭐ {Number(listing.rating).toFixed(1)}</span>
        </div>
        {message && <div className="toast">{message}</div>}
      </div>
    </article>
  );
}

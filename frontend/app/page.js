'use client';

import { useEffect, useState } from 'react';
import Nav from '../components/Nav';
import ListingCard from '../components/ListingCard';
import { fetchListings, fetchSavedListings, getToken } from '../lib/api';
import {
  HERO_CONTENT,
  SEARCH_CONTENT,
  CHECKIN_OPTIONS,
  CHECKOUT_OPTIONS,
  GUEST_OPTIONS,
  LISTING_FILTER_TYPES,
  SITE_STATS,
  FEATURED_SECTION,
  MAP_CALLOUT,
  FOOTER_COPY,
  FOOTER_LINKS,
} from '../lib/constants';

export default function Home() {
  const [query, setQuery] = useState('');
  const [checkin, setCheckin] = useState('Any');
  const [checkout, setCheckout] = useState('Any');
  const [guests, setGuests] = useState('1');
  const [type, setType] = useState('All types');
  const [listings, setListings] = useState([]);
  const [savedIds, setSavedIds] = useState(new Set());
  const [loading, setLoading] = useState(false);

  const loadListings = async () => {
    setLoading(true);
    const filterType = type === 'All types' ? '' : type;
    const data = await fetchListings({ q: query, type: filterType });
    setListings(data?.listings || []);
    setLoading(false);
  };

  const loadSavedIds = async () => {
    const token = getToken();
    if (!token) {
      setSavedIds(new Set());
      return;
    }

    const data = await fetchSavedListings();
    const ids = new Set((data?.saved || []).map((listing) => listing.id));
    setSavedIds(ids);
  };

  useEffect(() => {
    loadListings();
    loadSavedIds();
  }, []);

  useEffect(() => {
    loadListings();
  }, [type]);

  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="site-header-inner">
          <Nav />
        </div>
      </header>

      <main className="site-content">
        <div className="site-body">
          <section className="hero-section">
            <section className="hero-copy">
              <p className="eyebrow">{HERO_CONTENT.eyebrow}</p>
              <h1>{HERO_CONTENT.title}</h1>
              <p className="hero-text">{HERO_CONTENT.description}</p>
            </section>

            <section className="search-card">
              <div className="search-bar">
                <div className="search-field search-field-main">
                  <input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder={SEARCH_CONTENT.placeholder}
                  />
                </div>
                <div className="search-field">
                  <label className="sr-only">Check-in</label>
                  <select value={checkin} onChange={(e) => setCheckin(e.target.value)}>
                    {CHECKIN_OPTIONS.map((option) => (
                      <option key={option.value} value={option.value}>{option.label}</option>
                    ))}
                  </select>
                </div>
                <div className="search-field">
                  <label className="sr-only">Check-out</label>
                  <select value={checkout} onChange={(e) => setCheckout(e.target.value)}>
                    {CHECKOUT_OPTIONS.map((option) => (
                      <option key={option.value} value={option.value}>{option.label}</option>
                    ))}
                  </select>
                </div>
                <div className="search-field">
                  <label className="sr-only">Guests</label>
                  <select value={guests} onChange={(e) => setGuests(e.target.value)}>
                    {GUEST_OPTIONS.map((option) => (
                      <option key={option.value} value={option.value}>{option.label}</option>
                    ))}
                  </select>
                </div>
                <button className="primary search-button" onClick={loadListings}>{SEARCH_CONTENT.button}</button>
              </div>

              <div className="filter-row">
                {LISTING_FILTER_TYPES.map((option) => (
                  <button
                    key={option}
                    type="button"
                    className={`filter-pill ${type === option ? 'active' : ''}`}
                    onClick={() => setType(option)}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </section>
          </section>

          <section className="badge-row">
            {SITE_STATS.map((stat) => (
              <div key={stat.label} className="badge">
                {stat.label}<br /><strong>{stat.value}</strong>
              </div>
            ))}
          </section>

          <section className="listings-section" id="all-listings">
            <div className="section-heading">
              <div>
                <h2>{FEATURED_SECTION.title}</h2>
                <p>{FEATURED_SECTION.subtitle}</p>
              </div>
              <a className="see-all-link" href="#all-listings">{FEATURED_SECTION.seeAll}</a>
            </div>
            {loading ? (
              <p>Loading homes...</p>
            ) : (
              <div className="listing-grid">
                {listings.length ? listings.slice(0, 4).map((listing) => (
                  <ListingCard
                    key={listing.id}
                    listing={listing}
                    saved={savedIds.has(listing.id)}
                    reload={loadSavedIds}
                  />
                )) : <p>No listings found.</p>}
              </div>
            )}
          </section>

          <section className="map-callout">
            <div className="map-icon">🗺️</div>
            <div className="map-copy">
              <h3>{MAP_CALLOUT.title}</h3>
              <p>{MAP_CALLOUT.subtitle}</p>
            </div>
            <button className="secondary map-button" type="button">{MAP_CALLOUT.button}</button>
          </section>
        </div>
      </main>

      <footer className="site-footer">
        <div className="site-footer-inner">
          <div className="footer-copy">{FOOTER_COPY}</div>
          <div className="footer-links">
            {FOOTER_LINKS.map((link) => (
              <a key={link.label} href={link.href}>{link.label}</a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}

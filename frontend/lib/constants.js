export const APP_NAME = 'NestFind';
export const BRAND_NAME = 'nestfind';
export const META_TITLE = 'NestFind';
export const META_DESCRIPTION = 'Find your perfect stay across Vietnam.';

export const STORAGE_KEYS = {
  TOKEN: 'nestfind_token',
  USER: 'nestfind_user',
};

export const NAV_LINKS = [
  { label: 'Explore', href: '/' },
  { label: 'Saved', href: '/saved' },
];

export const NAV_AUTH_LABELS = {
  login: 'Log in',
  signup: 'Sign up',
  logout: 'Log out',
};

export const HERO_CONTENT = {
  eyebrow: 'Explore',
  title: 'Find your perfect stay',
  description: 'Thousands of apartments, studios, and homes across Vietnam and beyond.',
};

export const SEARCH_CONTENT = {
  placeholder: 'Search by city, district, or landmark',
  button: 'Search',
};

export const CHECKIN_OPTIONS = [
  { value: 'Any', label: 'Check-in' },
  { value: 'Today', label: 'Today' },
  { value: 'Tomorrow', label: 'Tomorrow' },
  { value: 'This weekend', label: 'This weekend' },
];

export const CHECKOUT_OPTIONS = [
  { value: 'Any', label: 'Check-out' },
  { value: 'Tomorrow', label: 'Tomorrow' },
  { value: 'In 2 days', label: 'In 2 days' },
  { value: 'In 3 days', label: 'In 3 days' },
];

export const GUEST_OPTIONS = [
  { value: '1', label: '1 guest' },
  { value: '2', label: '2 guests' },
  { value: '3', label: '3 guests' },
  { value: '4', label: '4 guests' },
  { value: '5', label: '5+ guests' },
];

export const LISTING_FILTER_TYPES = [
  'All types',
  'Studio',
  'Apartment',
  'House',
  'Top rated',
  'Budget-friendly',
];

export const SITE_STATS = [
  { label: 'Active listings', value: '12,400+' },
  { label: 'Cities covered', value: '48' },
  { label: 'Avg. price / night', value: '$38' },
];

export const FEATURED_SECTION = {
  title: 'Featured in Hanoi',
  subtitle: 'Search listings by city, district, or landmark and save your favorites.',
  seeAll: 'See all →',
};

export const MAP_CALLOUT = {
  title: 'Explore listings on the map',
  subtitle: 'See prices in real time as you zoom and pan around any city.',
  button: 'Open map ⇾',
};

export const FOOTER_COPY = '© 2026 NestFind';
export const FOOTER_LINKS = [
  { label: 'Terms', href: '#' },
  { label: 'Privacy', href: '#' },
  { label: 'Sitemap', href: '#' },
];

export const SAVED_PAGE = {
  title: 'Saved homes',
  subtitle: 'Keep your favorites in one place for quick planning.',
  loading: 'Loading saved listings...',
  empty: 'You have no saved homes yet. Search and save one to get started.',
};

export const LOGIN_PAGE = {
  title: 'Log in to NestFind',
  submit: 'Sign in',
  prompt: 'New here?',
  promptLink: 'Create an account',
  linkHref: '/signup',
};

export const SIGNUP_PAGE = {
  title: 'Sign up for NestFind',
  submit: 'Create account',
  prompt: 'Already have an account?',
  promptLink: 'Log in',
  linkHref: '/login',
};

export const AUTH_INPUTS = {
  name: {
    placeholder: 'Your name',
    label: 'Name',
  },
  email: {
    placeholder: 'you@example.com',
    label: 'Email',
  },
  password: {
    placeholder: 'Enter your password',
    label: 'Password',
  },
  signupPassword: {
    placeholder: 'Choose a password',
    label: 'Password',
  },
};

export const LISTING_ICON_MAP = {
  Studio: '🏢',
  Apartment: '🏠',
  House: '🏡',
};

export const DEFAULT_API_URL = 'http://localhost:4000';

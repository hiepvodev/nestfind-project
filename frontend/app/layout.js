import './globals.css';
import { META_TITLE, META_DESCRIPTION } from '../lib/constants';

export const metadata = {
  title: META_TITLE,
  description: META_DESCRIPTION,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

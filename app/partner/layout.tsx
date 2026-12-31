import type { Metadata } from 'next';

// A partner's own numbers. The link's secret half is in the URL fragment, which no server or crawler
// ever sees; the page is noindex anyway, and it says nothing about anyone until a PIN is entered.
export const metadata: Metadata = {
  title: 'Your Loxymity partner dashboard',
  description: 'Sign in with your private link and PIN.',
  robots: { index: false, follow: false },
};

export default function PartnerLayout({ children }: { children: React.ReactNode }) {
  return children;
}

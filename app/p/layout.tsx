import type { Metadata } from 'next';

// One generic preview for every partner link. The code is read in the browser from the URL and
// never appears in the HTML or the link preview; the page never names the partner.
export const metadata: Metadata = {
  title: 'Your 13th month of Loxymity is free',
  description: 'With this code, a yearly Loxymity plan gets its 13th month free, added automatically.',
  robots: { index: false, follow: false },
  openGraph: {
    title: 'Your 13th month of Loxymity is free',
    description: 'A yearly plan gets its 13th month free with this code.',
  },
};

export default function PartnerLayout({ children }: { children: React.ReactNode }) {
  return children;
}

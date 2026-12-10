import type { Metadata } from 'next';

// One page behind loxymity.com/ig, /fb, /yt and /get (public/_redirects). Not indexed: it only
// sends a phone to its store with a campaign attached.
export const metadata: Metadata = {
  title: 'Get Loxymity',
  description: 'Free on iPhone and Android. Your family on one private map.',
  robots: { index: false, follow: false },
  openGraph: {
    title: 'Get Loxymity',
    description: 'Free on iPhone and Android. Your family on one private map.',
  },
};

export default function GetLayout({ children }: { children: React.ReactNode }) {
  return children;
}

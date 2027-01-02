import type { Metadata } from 'next';

// One page behind loxymity.com/ig, /fb, /yt and /get (public/_redirects). Not indexed: it only
// sends a phone to its store with a campaign attached.
//
// It is also the link people paste into WhatsApp, Facebook and Instagram posts, so it needs its own
// preview card. A nested `openGraph` REPLACES the root layout's (Next merges metadata key by key, not
// deeply), so the image must be named here too — without it WhatsApp and Facebook showed a text-only card.
// Keep the image under 300 KB: WhatsApp drops larger ones (its docs say 600 KB; 300 KB is what works).
const TITLE = 'Loxymity — your family on one private map';
const DESCRIPTION =
  'Know when they reach home, school or work, with an SOS for the scary moments. Invite-only. No ads. Free to start on iPhone and Android.';
const IMAGE = { url: '/og.jpg', width: 1200, height: 630, alt: 'Loxymity. Your people, close — wherever they are.' };

export const metadata: Metadata = {
  title: 'Get Loxymity',
  description: DESCRIPTION,
  robots: { index: false, follow: false },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    siteName: 'Loxymity',
    type: 'website',
    images: [IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: [IMAGE.url],
  },
};

export default function GetLayout({ children }: { children: React.ReactNode }) {
  return children;
}

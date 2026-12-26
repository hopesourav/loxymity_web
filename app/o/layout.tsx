import type { Metadata } from 'next';

// One generic page behind every "Open in Loxymity" link (loxymity.com/o/sos, /o/care, /o/telegram —
// public/_redirects). Not indexed (also public/_headers + app/robots.ts): the link's details are in the URL and
// the page is not content. The preview never says what happened (an SOS, a quiet phone): anyone the link is
// forwarded to sees only "Open the Loxymity app".
export const metadata: Metadata = {
  title: 'Open Loxymity',
  description: 'Open the Loxymity app to see it.',
  robots: { index: false, follow: false },
  openGraph: {
    title: 'Open Loxymity',
    description: 'Open the Loxymity app to see it.',
  },
};

export default function OpenLinkLayout({ children }: { children: React.ReactNode }) {
  return children;
}

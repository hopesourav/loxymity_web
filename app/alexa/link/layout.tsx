import type { Metadata } from 'next';

// Alexa account linking — opened by the Alexa app, never by search. Amazon's request (client id,
// state, redirect url) is in the query string; the page reads it in the browser. public/_headers
// sends /alexa/* with no-store, no Referer and noindex; robots.ts disallows it.
export const metadata: Metadata = {
  title: 'Connect Loxymity to Alexa',
  description: 'Link your Loxymity account to Alexa with the code from the Loxymity app.',
  robots: { index: false, follow: false },
};

export default function AlexaLinkLayout({ children }: { children: React.ReactNode }) {
  return children;
}

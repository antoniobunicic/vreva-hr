import ThankYouPage from '../../../src/views/ThankYouPage';

export const metadata = {
  title: 'Hvala na upitu',
  // Only reached after sending the form — keep it out of search results
  robots: { index: false, follow: true },
  alternates: {
    canonical: 'https://vreva.hr/kontakt/hvala/',
  },
};

export default function HvalaPage() {
  return <ThankYouPage />;
}

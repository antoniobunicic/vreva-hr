import ThankYouPage from '../../../src/views/ThankYouPage';
import { pageMetadata } from '../../../src/utils/seo';

export const metadata = pageMetadata({
  title: 'Hvala na upitu',
  path: '/kontakt/hvala/',
  // Only reached after sending the form — keep it out of search results
  robots: { index: false, follow: true },
});

export default function HvalaPage() {
  return <ThankYouPage />;
}

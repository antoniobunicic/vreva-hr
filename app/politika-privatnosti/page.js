import PrivacyPolicyPage from '../../src/views/PrivacyPolicyPage';
import { pageMetadata } from '../../src/utils/seo';

export const metadata = pageMetadata({
  title: 'Politika privatnosti',
  description: 'Koje osobne podatke Vreva prikuplja putem web stranice i kontakt forme, zašto, s kim ih dijeli i kako možete ostvariti svoja prava prema GDPR-u.',
  path: '/politika-privatnosti/',
});

export default function PolitikaPrivatnostiPage() {
  return <PrivacyPolicyPage />;
}

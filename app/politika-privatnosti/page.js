import PrivacyPolicyPage from '../../src/views/PrivacyPolicyPage';

export const metadata = {
  title: 'Politika privatnosti',
  description: 'Koje osobne podatke Vreva prikuplja putem web stranice i kontakt forme, zašto, s kim ih dijeli i kako možete ostvariti svoja prava prema GDPR-u.',
  alternates: {
    canonical: 'https://vreva.hr/politika-privatnosti/',
  },
};

export default function PolitikaPrivatnostiPage() {
  return <PrivacyPolicyPage />;
}

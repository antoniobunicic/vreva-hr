import ContactPage from '../../src/views/ContactPage';
import { JsonLd, breadcrumbLd, pageMetadata } from '../../src/utils/seo';

export const metadata = pageMetadata({
  title: 'Kontakt — besplatne konzultacije',
  description: 'Javite nam se — izrada web stranica, razvoj softvera i IT savjetovanje. Email, telefon, WhatsApp ili pošaljite upit putem forme. Konzultacije su besplatne.',
  path: '/kontakt/',
});

export default function KontaktPage() {
  return (
    <>
      <JsonLd nodes={breadcrumbLd([['Kontakt', '/kontakt/']])} />
      <ContactPage />
    </>
  );
}

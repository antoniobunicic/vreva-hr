import CompanyDetailsPage from '../../src/views/CompanyDetailsPage';
import { pageMetadata } from '../../src/utils/seo';

export const metadata = pageMetadata({
  title: 'Podaci o tvrtki',
  description: 'Vreva d.o.o., Cres — sjedište, sud upisa, MBS, OIB, temeljni kapital i kontakt.',
  path: '/podaci-o-tvrtki/',
});

export default function PodaciOTvrtkiPage() {
  return <CompanyDetailsPage />;
}

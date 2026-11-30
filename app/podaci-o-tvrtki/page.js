import CompanyDetailsPage from '../../src/views/CompanyDetailsPage';

export const metadata = {
  title: 'Podaci o tvrtki',
  description: 'Vreva d.o.o., Cres — sjedište, sud upisa, MBS, OIB, temeljni kapital i kontakt.',
  alternates: {
    canonical: 'https://vreva.hr/podaci-o-tvrtki/',
  },
};

export default function PodaciOTvrtkiPage() {
  return <CompanyDetailsPage />;
}

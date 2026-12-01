import HomePageContent from '../src/views/HomePageContent';
import { HOME_DESCRIPTION, HOME_TITLE, pageMetadata } from '../src/utils/seo';

export const metadata = pageMetadata({
  title: { absolute: HOME_TITLE },
  description: HOME_DESCRIPTION,
  path: '/',
});

export default function HomePage() {
  return <HomePageContent />;
}

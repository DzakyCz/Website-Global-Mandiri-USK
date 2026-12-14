import KabarHero from '../../../components/KabarHero';
import News from '../../../components/News';
import { getNewsCards } from '../../../data/news';
import { getLocale, pageMetadata } from '../../../i18n/server';

export function generateMetadata() {
  return pageMetadata('news', '/kabar');
}

export default async function KabarPage() {
  const lang = await getLocale();

  return (
    <>
      <KabarHero />
      <News isPage items={getNewsCards(lang)} />
    </>
  );
}

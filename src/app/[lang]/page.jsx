import Hero from '../../components/Hero';
import About from '../../components/About';
import Partners from '../../components/Partners';
import HomeHighlights from '../../components/HomeHighlights';
import News from '../../components/News';
import { getNewsCards } from '../../data/news';
import { getLocale, pageMetadata } from '../../i18n/server';

export function generateMetadata() {
  return pageMetadata('home', '/');
}

export default async function Home() {
  const lang = await getLocale();

  return (
    <>
      <Hero />
      <About />
      <Partners />
      <HomeHighlights />
      <News items={getNewsCards(lang)} />
    </>
  );
}

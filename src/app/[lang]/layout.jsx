import '../site.css';
import { Sora, Plus_Jakarta_Sans } from 'next/font/google';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import MotionEffects from '../../components/MotionEffects';
import LanguageProvider from '../../i18n/LanguageProvider';
import { getDictionary, pageMetadata } from '../../i18n/server';
import { locales } from '../../i18n/config';

const sora = Sora({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-heading',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-body',
});

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export function generateMetadata() {
  return pageMetadata('home', '/');
}

export default async function RootLayout({ children }) {
  const { lang, t } = await getDictionary();

  return (
    <html lang={lang} className={`${sora.variable} ${plusJakartaSans.variable}`}>
      <body>
        <LanguageProvider lang={lang} dictionary={t}>
          <MotionEffects />
          <Header />
          <main>{children}</main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}

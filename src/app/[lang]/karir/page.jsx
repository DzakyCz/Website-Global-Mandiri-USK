import Karir from '../../../components/Karir';
import KarirHero from '../../../components/KarirHero';
import { pageMetadata } from '../../../i18n/server';

export function generateMetadata() {
  return pageMetadata('careers', '/karir');
}

export default function KarirPage() {
  return (
    <>
      <KarirHero />
      <Karir />
    </>
  );
}

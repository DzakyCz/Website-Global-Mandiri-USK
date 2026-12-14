import Sectors from '../../../components/Sectors';
import SectorProfile from '../../../components/SectorProfile';
import SectorsHero from '../../../components/SectorsHero';
import { pageMetadata } from '../../../i18n/server';

export function generateMetadata() {
  return pageMetadata('sectors', '/bidang');
}

export default function SectorsPage() {
  return (
    <>
      <SectorsHero />
      <SectorProfile />
      <Sectors />
    </>
  );
}

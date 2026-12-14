import About from '../../../components/About';
import AboutHero from '../../../components/AboutHero';
import ExecutiveCommittee from '../../../components/ExecutiveCommittee';
import HistoryTimeline from '../../../components/HistoryTimeline';
import VisionMission from '../../../components/VisionMission';
import { pageMetadata } from '../../../i18n/server';

export function generateMetadata() {
  return pageMetadata('about', '/about');
}

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <About isPage />
      <ExecutiveCommittee />
      <HistoryTimeline />
      <VisionMission />
    </>
  );
}

import Hero from '../components/home/Hero';
import EnergySystem from '../components/home/EnergySystem';
import Approach from '../components/home/Approach';
import Portfolio from '../components/home/Portfolio';
import { AboutOverview } from '../components/common/AboutOverview';
import ServiceOverview from '../components/common/ServiceOverview';

export default function Home() {
  return (
    <>
      <Hero />
      <EnergySystem />
      <AboutOverview />
      <ServiceOverview />
      <Approach />
      <Portfolio />
    </>
  );
}

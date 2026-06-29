import Hero from '../components/sections/Hero';
import ProductGrid from '../components/sections/ProductGrid';
import Industries from '../components/sections/Industries';
import WhyVsv from '../components/sections/WhyVsv';
import Clients from '../components/sections/Clients';

export default function Home() {
  return (
    <>
      <Hero />
      <ProductGrid />
      <Industries />
      <WhyVsv />
      <Clients />
    </>
  );
}

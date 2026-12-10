import { Nav } from '@/components/Nav';
import { Hero } from '@/components/sections/Hero';
import {
  ProofStats,
  WhatWeBuild,
  DeliveryMethod,
  SeniorEdge,
  HomeFaq,
  HomeCta,
} from '@/components/sections/home';
import { Contact } from '@/components/sections/Contact';
import { Footer } from '@/components/sections/Footer';

// Kadmoon home: a premium US custom-software company (software on demand).
// Dark confident hero, proof, the systems we build, our delivery method, the
// senior-team edge, and a booking CTA.
export default function HomePage() {
  return (
    <>
      <Nav onDark />
      <main>
        <Hero />
        <ProofStats />
        <WhatWeBuild />
        <DeliveryMethod />
        <SeniorEdge />
        <HomeFaq />
        <HomeCta />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

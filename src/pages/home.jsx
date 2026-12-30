import React, { lazy, Suspense } from 'react';
import HomeHeader from '@/components/home/HomeHeader';
import HomeHero from '@/components/home/HomeHero';
import ServicesSection from '@/components/home/ServicesSection';
import HomeContactSection from '@/components/home/HomeContactSection';
import HomeFooter from '@/components/home/HomeFooter';
import HomeStickyBar from '@/components/home/HomeStickyBar';
import DeferredMount from '@/components/DeferredMount';

// Below-the-fold sections stay in their own chunks to keep the first load light.
const WhyBestSection = lazy(() => import('@/components/WhyBestSection'));
const GoogleReviewsCarousel = lazy(() => import('@/components/GoogleReviewsCarousel'));
const ServiceAreaSection = lazy(() => import('@/components/ServiceAreaSection'));
const HowItWorksSection = lazy(() => import('@/components/HowItWorksSection'));

export default function Home() {
  return (
    <div className="min-h-screen bg-white pb-24 lg:pb-0">
      <HomeHeader />

      <main>
        <HomeHero />

        <ServicesSection />

        <DeferredMount>
          <Suspense fallback={<div className="py-20 bg-white" />}>
            <WhyBestSection />
          </Suspense>
        </DeferredMount>

        <DeferredMount id="reviews" minHeight="600px" className="bg-slate-900">
          <Suspense fallback={<div className="py-20 bg-slate-900" />}>
            <GoogleReviewsCarousel />
          </Suspense>
        </DeferredMount>

        <DeferredMount id="service-area" minHeight="500px" className="bg-slate-900">
          <Suspense fallback={<div className="py-20 bg-slate-900" />}>
            <ServiceAreaSection />
          </Suspense>
        </DeferredMount>

        <DeferredMount minHeight="480px" className="bg-slate-900">
          <Suspense fallback={<div className="py-20 bg-slate-900" />}>
            <HowItWorksSection />
          </Suspense>
        </DeferredMount>

        <HomeContactSection />
      </main>

      <HomeFooter />
      <HomeStickyBar />
    </div>
  );
}
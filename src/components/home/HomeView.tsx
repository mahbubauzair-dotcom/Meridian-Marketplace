import React from 'react';
import { HeroSection } from '../hero/HeroSection';
import { CategoryGrid } from '../categories/CategoryGrid';
import { FeaturedListings } from '../listings/FeaturedListings';
import { LatestListings } from '../listings/LatestListings';
import { BrowseByLocation } from './BrowseByLocation';
import { PromotionalBanner } from './PromotionalBanner';
import { TrustSection } from './TrustSection';
import { RecentlyViewedSection } from './RecentlyViewedSection';
import { CustomerCTA } from './CustomerCTA';

export const HomeView: React.FC = () => {
  return (
    <div id="home-view" className="w-full">
      <HeroSection />
      <CategoryGrid />
      <FeaturedListings />
      <LatestListings />
      <BrowseByLocation />
      <PromotionalBanner />
      <TrustSection />
      <RecentlyViewedSection />
      <CustomerCTA />
    </div>
  );
};

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { CredibilityAndPackages } from './components/CredibilityAndPackages';
import { AdditionalServices, FaqSection } from './components/ServicesAndFaq';
import { TestimonialsFeed } from './components/TestimonialsFeed';
import { ContactSection, FooterAndFloating } from './components/ContactAndFooter';
import { CommunitySection } from './components/CommunitySection';

export default function App() {
  return (
    <div className="min-h-screen bg-[#FFFDF9] text-[#141210]">
      <Header />
      <main>
        <HeroSection />
        <CredibilityAndPackages />
        <AdditionalServices />
        <TestimonialsFeed />
        <FaqSection />
        <ContactSection />
        <CommunitySection />
      </main>
      <FooterAndFloating />
    </div>
  );
}

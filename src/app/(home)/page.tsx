import React from 'react';
import { Code, Palette, Zap, Github, Star, Sparkles } from 'lucide-react';

import FeaturesSection from '@/components/sections/features-section';
import HeroSection from '@/components/sections/hero-section';
import { BackgroundGlow } from '@/components/ui/background-glow';


export default function ShadowUIHomepage() {

  return (
    <div className="min-h-screen overflow-hidden relative ">
      <BackgroundGlow />
      <HeroSection />
      <FeaturesSection />
    </div>
  );
}
import React from 'react';
import { Button } from '../ui/button';
import Link from 'next/link';
import { Star } from 'lucide-react';

const HeroSection = () => {
    return (
        <section className="relative px-6 py-20 text-center">
            <div className="absolute inset-0  blur-3xl"></div>
            <div className="relative max-w-4xl  mx-auto">
                <div className="inline-flex items-center  px-4 py-1.5 mb-8 text-xs bg-primary/10 backdrop-blur-sm border border-primary/30 rounded-full ">
                    <Star className="w-4 h-4 mr-2 text-primary/80" />
                    Now with 50+ premium components
                </div>
                <h2 className="mb-6 md:text-6xl lg:text-7xl text-4xl    font-semibold text-foreground ">
                    Build Beautiful UI <span className='text-primary  bg-gradient-to-l bg-clip-text from-primary to-pink-500'> Components</span>
                </h2>
                <p className="mb-8 md:text-lg sm:text-base text-sm  text-muted-foreground md:max-w-2xl max-w-md  mx-auto leading-relaxed">
                    ShadowUI extends shadcn/ui with advanced components, beautiful animations, and production-ready blocks.
                    Ship faster with our comprehensive design system.
                </p>
                <div className="flex flex-row flex-wrap items-center justify-center gap-4">
                    <Button asChild>
                        <Link href="/docs">
                            Get Started
                        </Link>
                    </Button>
                    <Button variant="secondary">
                        View Components
                    </Button>
                </div>
            </div>
        </section>
    );
}

export default HeroSection;

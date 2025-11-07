import React from 'react';
import { Button } from '../ui/button';
import Link from 'next/link';
import { Star } from 'lucide-react';
import Showcase from './showcase';

const HeroSection = () => {
    return (
        <section className="  flex  md:min-h-[80vh] min-h-screen max-md:py-10 flex-col md:flex-row   items-center gap-6 ">

            <div className=" flex-1  flex gap-5 flex-col w-full">
                <div className="inline-flex w-max items-center  px-4 py-1.5  text-xs dark:bg-primary/10 bg-primary/4  backdrop-blur-sm border border-primary/30 rounded-full ">
                    <Star className="w-4 h-4 mr-2 text-primary/80" />
                    Now with 50+ premium components
                </div>
                <h2 className="lg:text-7xl md:text-6xl text-5xl font-medium     text-foreground ">
                    Build Beautiful UI <span className='text-primary  bg-gradient-to-l bg-clip-text from-primary to-pink-500'> Components</span>
                </h2>
                <p className="max-w-xl sm:text-lg text-foreground/90">
                    ShadowUI extends shadcn/ui with advanced components, beautiful animations, and production-ready blocks.
                    Ship faster with our comprehensive design system.
                </p>
                <div className="flex flex-row flex-nowrap items-center  gap-4">
                    <Link href="/docs" >
                        <Button size="xl" className='rounded-4xl ring-2 ring-primary inset-shadow-sm inset-shadow-zinc-200/80 shadow-2xl  shadow-primary/70 relative overflow-hidden'>

                            <span className=' absolute bottom-0 w-full h-2  blur rotate-8 bg-zinc-50'></span>
                            Get Started </Button>
                    </Link>
                    <Button variant="ghost" size="xl" className='rounded-4xl ring-2 ring-zinc-50/80 dark:ring-zinc-500 bg-secondary  backdrop-blur-2xl inset-shadow-sm inset-shadow-zinc-200/80 shadow-2xl  shadow-foreground/40 relative overflow-hidden'>
                        <span className=' absolute bottom-0 w-full h-2  blur rotate-8 dark:bg-zinc-50/80 bg-zinc-500'></span>
                        View Components</Button>
                </div>
            </div>
            <Showcase />
        </section>
    );
}

export default HeroSection;

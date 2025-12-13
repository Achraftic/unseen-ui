import React from 'react';
import { Button } from '../ui/button';
import Link from 'next/link';
import { Star } from 'lucide-react';
import Showcase from './showcase';
import { FlickeringGrid } from '../ui/lickering-grid';
import { Icons } from '../icons';
import Logo from '../logo';

const HeroSection = () => {
    return (
        <section className=" my-10  relative z-10 flex  items-center min-h-[50vh]  gap-8 py-16 overflow-hidden rounded-2xl px-8    flex-col md:flex-row  ">

            <FlickeringGrid
                className="absolute inset-0 -z-1 mask-[radial-gradient(900px_circle_at_right,white,transparent)]"
                squareSize={4}
                gridGap={6}
                color="#9fd300"
                maxOpacity={0.5}
                flickerChance={0.1}
                height={800}
                width={1300}
            />
            <div className="relative w-full   z-0   ">
                <div className="z-10">


                    <div className="mb-5">
                        <div className="flex *:size-4.5 text-muted-foreground gap-1 mb-1.5 ">

                            <Icons.shadcn />
                            <Icons.nextjs />
                            <Icons.react />
                        </div>

                        <h1 className="text-5xl  font-medium leading-tight tracking-tighter md:text-7xl max-w-xl lg:leading-[1.1]">
                            Build your component library
                        </h1>
                        <p className=" mt-4 max-w-[750px] text-lg text-muted-foreground/80 sm:text-xl">
                            Beautifully designed components that you can copy and paste into your
                            apps. Accessible. Customizable. Open Source.
                        </p>
                    </div>

                    <div>
                        <Button
                            asChild
                            size="lg"
                        >

                            <Link href="/docs">


                                Browses Components
                            </Link>

                        </Button>
                        <Button
                            variant="fancy"
                            size="lg"
                            className="ml-4">
                            Ai  Components
                        </Button>
                    </div>
                </div>
            </div>
            <div className=" max-md:self-start outline-3 p-4 lg:mx-10 rounded-4xl outline-foreground">

                <Logo className=" md:size-38 size-20       " />
            </div>
        </section>
    );
}

export default HeroSection;

import React from 'react';
import {  Code, Palette, Zap, Github, Star, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';


export default function ShadowUIHomepage() {
  const features = [
    {
      icon: <Code className="w-6 h-6" />,
      title: "Built on shadcn/ui",
      description: "Extends the popular shadcn/ui library with enhanced components and new patterns"
    },
    {
      icon: <Palette className="w-6 h-6" />,
      title: "Design System Ready",
      description: "Consistent theming and design tokens that scale across your entire application"
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Performance Optimized",
      description: "Tree-shakeable components with minimal bundle impact and lightning-fast performance"
    }
  ];

  const stats = [
    { value: "50+", label: "Components" },
    { value: "10k+", label: "Downloads" },
    { value: "99%", label: "TypeScript" },
    { value: "5min", label: "Setup Time" }
  ];

  return (
    <div className="min-h-screen">
 

      {/* Hero Section */}
      <section className="relative px-6 py-20 text-center">
        <div className="absolute inset-0  blur-3xl"></div>

        <div className="relative max-w-4xl  mx-auto">
          <div className="inline-flex items-center  px-4 py-1.5 mb-8 text-xs bg-primary/10 backdrop-blur-sm border border-primary/30 rounded-full ">
            <Star className="w-4 h-4 mr-2 text-primary/80" />
            Now with 50+ premium components
          </div>

          <h2 className="mb-6 md:text-6xl lg:text-7xl text-5xl    font-semibold text-foreground ">
            Build Beautiful UI <span className='text-primary  bg-gradient-to-l bg-clip-text from-primary to-pink-500'> Components</span> 
      
          </h2>

          <p className="mb-8 text-lg  text-muted-foreground max-w-2xl  mx-auto leading-relaxed">
            ShadowUI extends shadcn/ui with advanced components, beautiful animations, and production-ready blocks.
            Ship faster with our comprehensive design system.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button asChild>
              <Link href="/docs">
              
              Get Started
              </Link>
         
            </Button>

            <Button variant="secondary">
           
              View Components
            </Button>
          </div>

          <div className="flex items-center justify-center mt-8 space-x-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-2xl font-bold text-foreground">{stat.value}</div>
                <div className="text-xs text-zinc-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-6 py-20  backdrop-blur-sm">
        <div className="max-w-6xl mx-auto">
          <div className=" mb-16 flex  justify-between">
            <h3 className="text-4xl md:text-6xl font-bold text-foreground mb-4">
              Why Choose ShadowUI?
            </h3>
            <p className="dark:text-zinc-300 text-zinc-500 text-lg max-w-2xl ">
              Built by developers, for developers. Every component is crafted with attention to detail and production readiness.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className=" group p-8  bg-gradient-to-tl from-primary/30 to-40%  to-transparent backdrop-blur-sm rounded-lg outline outline-primary/30 hover:outline-primary/80  transition-all duration-300">
                <div className="w-12 h-12    rounded-xl flex items-center justify-center mb-6  transition-transform">
                  {feature.icon}
                </div>
                <h4 className="text-xl font-semibold text-foreground mb-4">{feature.title}</h4>
                <p className="text-foreground/55 leading-relaxed ">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

   

      {/* Footer */}
      <footer className="px-6 py-12  backdrop-blur-sm">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <div className="w-6 h-6    rounded-lg flex items-center justify-center">
                <Sparkles className="w-4 h-4  text-chart-1" />
              </div>
              <span className="text-foreground font-semibold">ShadowUI</span>
            </div>

            <div className="flex items-center space-x-6 text-xs text-zinc-400">
              <a href="/docs" className="hover:text-foreground transition-colors">Documentation</a>
              <a href="/github" className="hover:text-foreground transition-colors">GitHub</a>
              <a href="/license" className="hover:text-foreground transition-colors">License</a>
            </div>
          </div>

          <div className="mt-8 pt-8  text-center text-xs text-foreground0">
            © 2025 ShadowUI. Built with Next.js and shadcn/ui.
          </div>
        </div>
      </footer>
    </div>
  );
}
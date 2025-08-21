
"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
} from "@/components/ui/card";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import {
  ArrowRight,
  ArrowUpRight,
  Menu,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from 'react';


const Logo = () => (
  <Link href="#" className="flex items-center gap-2" prefetch={false}>
    <span className="font-medium text-black">AETHER</span>
  </Link>
);

const Header = () => {
  return (
    <header className="absolute top-0 left-0 right-0 z-50 bg-transparent">
      <div className="container mx-auto flex h-20 items-center justify-between px-6 md:px-6">
        <Logo />
        <div className="hidden md:flex items-center gap-6">
          <Link href="#" className="text-sm font-medium flex items-center gap-1 text-black">LINKEDIN <ArrowUpRight className="h-4 w-4" /></Link>
          <Link href="#" className="text-sm font-medium flex items-center gap-1 text-black">FACEBOOK <ArrowUpRight className="h-4 w-4" /></Link>
          <Link href="#" className="text-sm font-medium flex items-center gap-1 text-black">INSTAGRAM <ArrowUpRight className="h-4 w-4" /></Link>
          <Link href="#" className="text-sm font-medium flex items-center gap-1 text-black">CAREERS <ArrowUpRight className="h-4 w-4" /></Link>
        </div>
        <div className="md:hidden">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="hover:bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0">
                  <Menu className="h-6 w-6 text-black" />
                  <span className="sr-only">Toggle navigation menu</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem>
                  <Link href="#" className="flex items-center gap-1">LINKEDIN <ArrowUpRight className="h-4 w-4" /></Link>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Link href="#" className="flex items-center gap-1">FACEBOOK <ArrowUpRight className="h-4 w-4" /></Link>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Link href="#" className="flex items-center gap-1">INSTAGRAM <ArrowUpRight className="h-4 w-4" /></Link>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Link href="#" className="flex items-center gap-1">CAREERS <ArrowUpRight className="h-4 w-4" /></Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
        </div>
      </div>
    </header>
  );
};

const HeroSection = () => {
  return (
    <section className="bg-white text-black rounded-2xl">
      <div className="container mx-auto px-4 md:px-6 pt-20 md:pt-40 lg:pt-24 text-center flex flex-col justify-between h-[65vh] md:h-[95vh] lg:h-[calc(100vh+12rem)]">
        <div className="relative flex flex-col items-center">
          <h1 className="text-5xl md:text-7xl lg:text-[10rem] font-medium tracking-tighter relative z-20 leading-none">
            Immersive
          </h1>
          <h2 className="text-5xl md:text-7xl lg:text-[10rem] font-medium tracking-tighter relative z-0 leading-none mt-2 md:-mt-8 lg:-mt-8">
            <div className="flex items-center justify-center whitespace-nowrap">
              <span className="text-primary">Visual</span>&nbsp;Agency
            </div>
          </h2>
        </div>

        <div className="relative mt-auto flex-grow flex justify-center items-end">
            <div className="absolute bottom-0 left-0 right-0 z-10 flex justify-center">
                <Image
                  src="https://i.postimg.cc/c45S7s5w/futuristic-photo-Idea-Photoroom-1.png"
                  width={650}
                  height={650}
                  alt="Futuristic Robot"
                  className="object-contain w-[400px] h-auto md:w-[230px] lg:w-[650px]"
                  data-ai-hint="futuristic robot liquid metal"
                />
            </div>
            <div className="relative z-20 flex flex-row gap-2 justify-center items-center pb-8">
                <Button size="sm" className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full text-xs px-4 py-2">
                  <span className="md:hidden">Portfolio</span>
                  <span className="hidden md:inline">OUR PORTFOLIO</span>
                  <ArrowUpRight className="ml-1 h-3 w-3" />
                </Button>
                <Link href="https://calendly.com" target="_blank" rel="noopener noreferrer">
                  <Button size="sm" variant="outline" className="border-zinc-300 bg-white/80 backdrop-blur-sm rounded-full text-xs px-4 py-2">
                      <span className="md:hidden">Let's Chat</span>
                      <span className="hidden md:inline">Let's Chat</span>
                      <ArrowUpRight className="ml-1 h-3 w-3" />
                  </Button>
                </Link>
            </div>
        </div>
      </div>
    </section>
  );
};

const ServicesSection = () => {
  const services = [
    {
      title: "Digital sculpting",
      description: "We transform concepts into tangible visual creations. Our expert team uses high-end 3D modeling, photorealistic rendering, and dynamic animation, meticulously crafted to captivate audiences across any digital platform.",
      tags: ["3D Modeling", "Motion Graphics", "Unreal Engine"],
    },
    {
      title: "Immersive narratives",
      description: "Beyond pixels, we build stories that resonate. Our art direction team's innovative creative strategy with a deep understanding of user psychology enables us to craft moving experiences that not only look stunning but also deeply engage and connect.",
      tags: ["Creative Direction", "Strategic Storytelling", "Experience Design"],
    },
    {
      title: "Interactive Ecosystems",
      description: "We engineer dynamic digital environments where users don't just view, but actively participate. From complex web applications with seamless user flows to advanced immersive installations, we focus on building living platforms that respond and evolve with every interaction.",
      tags: ["Web & App", "User Experience", "Custom Interaction"],
    },
    {
      title: "Futuristic Branding",
      description: "Beyond traditional identity, we craft brand narratives that resonate in today's digital landscape. We develop comprehensive strategies that blend motion, identity, and sonic branding elements that position your brand as a visionary leader in the ever-evolving discipline of motion.",
      tags: ["Motion Identity", "Sonic Branding", "Brand Experience"],
    },
  ];

  return (
    <section>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {services.map((service, index) => (
          <Card
            key={index}
            className="bg-card border-border p-8 rounded-xl flex flex-col h-auto md:h-[380px]"
          >
            <CardContent className="p-0 space-y-4 flex flex-col flex-grow">
              <h3 className="text-2xl font-medium text-foreground">{service.title}</h3>
              <p className="text-muted-foreground flex-grow">{service.description}</p>
              <div className="flex flex-wrap gap-2">
                {service.tags.map((tag) => (
                  <Badge key={tag} variant="outline" className="border-zinc-600 text-zinc-300">{tag}</Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
};

const ProjectsSection = () => {
  const projects = [
    {
      title: "QUANTUM GATEWAY",
      tags: ["3D Rendering", "Motion Identity", "Dynamic Web App"],
      description: "An interactive portal for a technology conference that allows users to explore what's possible when art and tech converge. We built an immersive WebGL experience that simulated traveling through a quantum gateway.",
      imageUrl: "https://placehold.co/800x600.png",
      dataAiHint: "abstract silver chrome",
    },
    {
      title: "CHRONO-SPHERE",
      tags: ["Motion Graphics", "Art Direction", "Dynamic Web Design"],
      description: "An aromatic launch video and accompanying microsite for a luxury timepiece collection, blending live-action mechanical details through advanced VFX and a seamless website design.",
      imageUrl: "https://placehold.co/800x600.png",
      dataAiHint: "watch gears red abstract",
    },
    {
      title: "BIO-LUMINA",
      tags: ["Film Content", "Art Direction", "Sonic Branding"],
      description: "An interactive web experiment for a biotech start-up that allowed users to digitally manipulate cellular growth processes through advanced 3D models and an AI soundscape.",
      imageUrl: "https://placehold.co/800x600.png",
      dataAiHint: "glowing cells microscope",
    },
  ];

  return (
    <section className="bg-white text-black rounded-2xl p-4">
      <div className="container mx-auto px-4 md:px-6 space-y-12 md:space-y-20 py-12 md:py-24">
        {projects.map((project, index) => (
          <div key={index} className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            <div className={`space-y-4 ${index % 2 !== 0 ? 'md:order-2' : ''}`}>
              <p className="text-sm text-zinc-500">PROJECT</p>
              <h2 className="text-2xl md:text-3xl font-medium">{project.title}</h2>
              <div className="flex flex-wrap gap-2">
                {project.tags.map(tag => (
                   <Badge key={tag} variant="outline" className="border-zinc-300 text-zinc-600">{tag}</Badge>
                ))}
              </div>
              <p className="text-zinc-600 max-w-md">{project.description}</p>
              <Button variant="link" className="text-primary px-0">Explore Now <ArrowRight className="ml-2 h-4 w-4" /></Button>
            </div>
            <div className={`${index % 2 !== 0 ? 'md:order-1' : ''}`}>
              <Image
                src={project.imageUrl}
                width={800}
                height={600}
                alt={project.title}
                className="rounded-xl"
                data-ai-hint={project.dataAiHint}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};


const AccoladesSection = () => {
  const accolades = [
    { title: "2025 Grand Prix for Visual Innovation", firm: "THINKMOTIVE" },
    { title: "2024 FWA Site of the Day: SYNAPTIC OASIS", firm: "AETHER-MOTION AWARDS" },
    { title: "2023 Awwwards Site of the Month: Novatech", firm: "ACME DYNAMICS" },
    { title: "Leading Innovator in Digital Realities, Forbes 30", firm: "PIXEL AWARDS" },
  ];

  return (
    <section className="bg-card text-foreground rounded-2xl p-4">
      <div className="container mx-auto px-4 md:px-6 py-12 md:py-24">
        <h2 className="text-2xl md:text-3xl font-medium mb-8 md:mb-12 text-foreground">Accolades</h2>
        <div className="space-y-8">
            {accolades.map((accolade, index) => (
                <div key={index} className="flex justify-between items-center border-b border-border pb-4">
                    <div className="max-w-[80%]">
                        <p className="font-medium text-base md:text-lg">{accolade.title}</p>
                        <p className="text-muted-foreground text-sm">{accolade.firm}</p>
                    </div>
                    <ArrowUpRight className="h-6 w-6 text-primary flex-shrink-0"/>
                </div>
            ))}
        </div>
      </div>
    </section>
  );
};


const CtaSection = () => {
  return (
    <section className="bg-white text-black rounded-2xl p-4 overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 text-center py-0">
        <div className="flex h-20 items-center justify-between px-6 md:px-6">
          <Logo />
          <div className="hidden md:flex items-center gap-6">
            <Link href="#" className="text-sm font-medium flex items-center gap-1 text-black">LINKEDIN <ArrowUpRight className="h-4 w-4" /></Link>
            <Link href="#" className="text-sm font-medium flex items-center gap-1 text-black">FACEBOOK <ArrowUpRight className="h-4 w-4" /></Link>
            <Link href="#" className="text-sm font-medium flex items-center gap-1 text-black">INSTAGRAM <ArrowUpRight className="h-4 w-4" /></Link>
            <Link href="#" className="text-sm font-medium flex items-center gap-1 text-black">CAREERS <ArrowUpRight className="h-4 w-4" /></Link>
          </div>
           <div className="md:hidden">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="hover:bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0">
                  <Menu className="h-6 w-6 text-black" />
                  <span className="sr-only">Toggle navigation menu</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem>
                  <Link href="#" className="flex items-center gap-1">LINKEDIN <ArrowUpRight className="h-4 w-4" /></Link>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Link href="#" className="flex items-center gap-1">FACEBOOK <ArrowUpRight className="h-4 w-4" /></Link>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Link href="#" className="flex items-center gap-1">INSTAGRAM <ArrowUpRight className="h-4 w-4" /></Link>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Link href="#" className="flex items-center gap-1">CAREERS <ArrowUpRight className="h-4 w-4" /></Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
           </div>
        </div>
        <h2 className="text-4xl md:text-8xl font-medium mb-4">
          Let's Define the <br className="hidden md:block" /> Future
        </h2>
        <Link href="https://calendly.com" target="_blank" rel="noopener noreferrer">
          <Button size="lg" className="rounded-full">Request a Call <ArrowRight className="ml-2 h-4 w-4" /></Button>
        </Link>
        <div className="relative flex justify-center items-center pt-0 mt-8">
            <Image
              src="https://i.postimg.cc/m2JFX1dS/Screenshot-2025-08-21-at-4-21-24-AM-Photoroom-1.png"
              width={300}
              height={300}
              alt="Futuristic Robot"
              className="z-10 relative top-4 w-[200px] h-auto md:w-[300px]"
              data-ai-hint="futuristic robot liquid metal"
            />
          </div>
      </div>
    </section>
  );
};

export default function Home() {
  return (
    <div className="bg-black text-foreground min-h-screen antialiased">
      <Header />
      <main className="p-4 space-y-4">
        <HeroSection />
        <ServicesSection />
        <ProjectsSection />
        <AccoladesSection />
        <CtaSection />
      </main>
    </div>
  );
}

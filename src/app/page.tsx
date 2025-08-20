import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  ArrowRight,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const Logo = () => (
  <Link href="#" className="flex items-center gap-2" prefetch={false}>
    <span className="text-xl font-bold tracking-wider text-white">
      Aether Vision
    </span>
  </Link>
);

const Header = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-sm">
      <div className="container mx-auto flex h-20 items-center justify-between px-4 md:px-6">
        <Logo />
        <div className="flex items-center gap-4">
          <Button variant="outline">Watch Showreel</Button>
          <Button>Contact Us</Button>
        </div>
      </div>
    </header>
  );
};

const HeroSection = () => {
  return (
    <section className="pt-20 bg-white text-black">
      <div className="container mx-auto px-4 md:px-6 py-24 md:py-32">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 text-center md:text-left">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tighter">
              Aether Vision
            </h1>
            <p className="text-zinc-600 max-w-md">Pioneering the future of digital experiences through cutting-edge visual design and immersive technology.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <Button size="lg">View Showcase</Button>
              <Button size="lg" variant="outline" className="border-zinc-300">
                Watch Showreel
              </Button>
            </div>
          </div>
          <div className="relative flex justify-center items-center">
            <Image
              src="https://i.postimg.cc/c45S7s5w/futuristic-photo-Idea-Photoroom-1.png"
              width={600}
              height={600}
              alt="Futuristic Robot"
              className="z-10"
              data-ai-hint="futuristic robot liquid metal"
            />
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
    <section className="py-24 bg-background text-foreground">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <Card
              key={index}
              className="bg-card border-border p-8 rounded-xl"
            >
              <CardContent className="p-0 space-y-4">
                <h3 className="text-2xl font-semibold text-foreground">{service.title}</h3>
                <p className="text-muted-foreground">{service.description}</p>
                <div className="flex flex-wrap gap-2">
                  {service.tags.map((tag) => (
                    <Badge key={tag} variant="outline" className="border-zinc-600 text-zinc-300">{tag}</Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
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
    <section className="py-24 bg-white text-black">
      <div className="container mx-auto px-4 md:px-6 space-y-20">
        {projects.map((project, index) => (
          <div key={index} className="grid md:grid-cols-2 gap-12 items-center">
            <div className={`space-y-4 ${index % 2 !== 0 ? 'md:order-2' : ''}`}>
              <p className="text-sm text-zinc-500">PROJECT</p>
              <h2 className="text-3xl font-bold">{project.title}</h2>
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
    <section className="py-24 bg-background text-foreground">
      <div className="container mx-auto px-4 md:px-6">
        <h2 className="text-3xl font-bold mb-12 text-foreground">Accolades</h2>
        <div className="space-y-8">
            {accolades.map((accolade, index) => (
                <div key={index} className="flex justify-between items-center border-b border-border pb-4">
                    <div>
                        <p className="font-semibold text-lg">{accolade.title}</p>
                        <p className="text-muted-foreground text-sm">{accolade.firm}</p>
                    </div>
                    <ArrowRight className="h-6 w-6 text-primary"/>
                </div>
            ))}
        </div>
      </div>
    </section>
  );
};


const CtaSection = () => {
  return (
    <section className="py-24 bg-white text-black">
      <div className="container mx-auto px-4 md:px-6 text-center">
        <div className="flex justify-between items-center mb-12">
            <p className="text-sm font-semibold">AETHER VISION©</p>
            <div>
                <Link href="#" className="text-sm font-semibold px-4" prefetch={false}>LINKEDIN</Link>
                <Link href="#" className="text-sm font-semibold px-4" prefetch={false}>X / TWITTER</Link>
            </div>
        </div>
        <h2 className="text-6xl md:text-8xl font-bold mb-8">
          Let's Define the <br/> Future
        </h2>
        <Button size="lg">Request a Call <ArrowRight className="ml-2 h-4 w-4" /></Button>
        <div className="relative flex justify-center items-center mt-16">
            <Image
              src="https://placehold.co/400x400.png"
              width={400}
              height={400}
              alt="Futuristic Robot"
              className="z-10"
              data-ai-hint="futuristic robot liquid metal"
            />
          </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-8 bg-background text-foreground">
      <div className="container mx-auto px-4 md:px-6">
        <Separator className="mb-8 bg-border" />
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            &copy; 2024 Aether Vision.
          </p>
          <div className="flex gap-4">
            <Link href="#" prefetch={false} className="text-sm text-muted-foreground hover:text-primary transition-colors">Privacy Policy</Link>
            <Link href="#" prefetch={false} className="text-sm text-muted-foreground hover:text-primary transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function Home() {
  return (
    <div className="bg-background text-foreground min-h-screen antialiased">
      <Header />
      <main className="flex-grow">
        <HeroSection />
        <ServicesSection />
        <ProjectsSection />
        <AccoladesSection />
        <CtaSection />
      </main>
      <Footer />
    </div>
  );
}

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  Award,
  Bot,
  BrainCircuit,
  Code,
  Cpu,
  Github,
  Linkedin,
  Twitter,
  Zap,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const Logo = () => (
  <Link href="#" className="flex items-center gap-2" prefetch={false}>
    <svg
      width="32"
      height="32"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="text-primary"
    >
      <path
        d="M12 2L2 22H4.5L6.5 17H17.5L19.5 22H22L12 2ZM7.75 15L12 5.5L16.25 15H7.75Z"
        fill="currentColor"
      />
    </svg>
    <span className="text-xl font-medium tracking-wider text-white">
      Aether Vision
    </span>
  </Link>
);

const Header = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-sm">
      <div className="container mx-auto flex h-20 items-center justify-between px-4 md:px-6">
        <Logo />
        <Button>Contact Us</Button>
      </div>
    </header>
  );
};

const HeroSection = () => {
  return (
    <section className="pt-20">
      <div className="container mx-auto px-4 md:px-6 py-24 md:py-32">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 text-center md:text-left">
            <h1 className="text-4xl md:text-6xl font-medium tracking-tighter">
              Crafting Digital <span className="text-primary">Futures</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-lg mx-auto md:mx-0">
              Aether Vision is a collective of designers, developers, and AI
              enthusiasts dedicated to building the next generation of digital
              experiences.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <Button size="lg">Explore Our Work</Button>
              <Button size="lg" variant="outline">
                Learn More
              </Button>
            </div>
          </div>
          <div className="relative flex justify-center items-center">
            <div className="absolute inset-0 bg-primary/10 rounded-full blur-3xl -z-10"></div>
            <Image
              src="https://placehold.co/600x600.png"
              width={600}
              height={600}
              alt="Futuristic Robot"
              className="rounded-xl z-10 shadow-2xl"
              data-ai-hint="futuristic robot"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

const ServiceShowcase = () => {
  const services = [
    {
      icon: Bot,
      title: "AI Automation",
      description:
        "Streamline your operations with intelligent automation and custom AI models.",
    },
    {
      icon: Code,
      title: "Web & App Development",
      description:
        "Bespoke web and mobile applications engineered for performance and scale.",
    },
    {
      icon: BrainCircuit,
      title: "Data Science & ML",
      description:
        "Unlock insights from your data with machine learning and predictive analytics.",
    },
    {
      icon: Cpu,
      title: "Cloud Architecture",
      description:
        "Build robust, scalable, and secure cloud infrastructure for your applications.",
    },
    {
      icon: Zap,
      title: "Digital Transformation",
      description:
        "Modernize your legacy systems and embrace a future-proof digital strategy.",
    },
    {
      icon: Award,
      title: "UI/UX Design",
      description:
        "Create intuitive and beautiful user interfaces that delight your customers.",
    },
  ];

  return (
    <section className="py-24 bg-card/50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl md:text-4xl font-medium tracking-tight">
            Transforming Ideas into Reality
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Our expertise spans the full spectrum of digital innovation, from
            concept to execution.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card
              key={index}
              className="bg-background/50 border-border/50 hover:border-primary transition-all duration-300 transform hover:-translate-y-2 flex flex-col"
            >
              <CardHeader>
                <div className="bg-primary/10 text-primary p-3 rounded-md w-fit">
                  <service.icon className="w-8 h-8" />
                </div>
              </CardHeader>
              <CardContent className="space-y-2 flex-grow">
                <CardTitle className="text-xl font-medium">
                  {service.title}
                </CardTitle>
                <CardDescription>{service.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

const AccoladesDisplay = () => {
  const accolades = [
    "Innovation in AI Award - 2024",
    "Top Web Agency - TechReview",
    "Best UI/UX of the Year - Design Weekly",
    "Awwwards Site of the Day",
  ];

  return (
    <section className="py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl md:text-4xl font-medium tracking-tight">
            Recognized for Excellence
          </h2>
          <p className="text-lg text-muted-foreground">
            Our commitment to quality has not gone unnoticed.
          </p>
        </div>
        <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-8">
          {accolades.map((accolade, index) => (
            <div
              key={index}
              className="text-center flex items-center gap-3 text-lg text-muted-foreground"
            >
              <Award className="w-6 h-6 text-primary" />
              <span>{accolade}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ConcludingSection = () => {
  return (
    <section className="py-24 bg-card/50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="bg-primary rounded-lg p-12 md:p-20 text-center space-y-6 shadow-2xl shadow-primary/20">
          <h2 className="text-3xl md:text-5xl font-medium tracking-tight text-primary-foreground">
            Pioneering the Future, Today.
          </h2>
          <p className="text-lg text-primary-foreground/80 max-w-3xl mx-auto">
            We are constantly exploring new frontiers in technology to create
            what's next. Let's build the future together.
          </p>
          <Button
            size="lg"
            variant="secondary"
            className="bg-white text-primary hover:bg-white/90"
          >
            Start a Project
          </Button>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-8">
      <div className="container mx-auto px-4 md:px-6">
        <Separator className="mb-8" />
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            &copy; 2024 Aether Vision. All Rights Reserved.
          </p>
          <div className="flex gap-4">
            <Link href="#" prefetch={false}>
              <Twitter className="w-5 h-5 text-muted-foreground hover:text-primary transition-colors" />
            </Link>
            <Link href="#" prefetch={false}>
              <Github className="w-5 h-5 text-muted-foreground hover:text-primary transition-colors" />
            </Link>
            <Link href="#" prefetch={false}>
              <Linkedin className="w-5 h-5 text-muted-foreground hover:text-primary transition-colors" />
            </Link>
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
        <ServiceShowcase />
        <AccoladesDisplay />
        <ConcludingSection />
      </main>
      <Footer />
    </div>
  );
}

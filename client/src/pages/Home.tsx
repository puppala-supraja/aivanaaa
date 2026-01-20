import { useState, useEffect, useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { contactFormSchema, type ContactFormData } from "@shared/schema";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { 
  Smartphone, 
  Monitor, 
  Bot, 
  ArrowRight, 
  Check, 
  Mail, 
  Phone, 
  MapPin,
  ChevronDown,
  Code,
  Palette,
  MessageSquare,
  Zap,
  Shield,
  Users,
  Menu,
  X,
  CheckCircle2,
  BarChart3,
  Heart,
  DollarSign,
  ShoppingCart,
  Cog,
  Truck
} from "lucide-react";
import { Link } from "wouter";

import heroImage from "@assets/stock_images/modern_tech_office_w_3260c6fe.jpg";
import officeImage from "@assets/stock_images/modern_tech_office_w_3ea47e11.jpg";
import teamImage from "@assets/stock_images/modern_tech_office_w_a2c758bc.jpg";
import appDevImage from "@assets/stock_images/mobile_app_developme_8346191f.jpg";
import webDesignImage from "@assets/stock_images/web_design_laptop_mo_fe6a0315.jpg";
import aiChatbotImage from "@assets/stock_images/ai_chatbot_technolog_7cf2fba4.jpg";
import logoImage from "@assets/generated_images/vanaaai_tech_company_logo.png";

import carouselImage1 from "@assets/stock_images/modern_technology_of_0928947c.jpg";
import carouselImage2 from "@assets/stock_images/cybersecurity_networ_856879c0.jpg";
import carouselImage3 from "@assets/stock_images/data_analytics_dashb_4d161ef5.jpg";
import carouselImage4 from "@assets/stock_images/artificial_intellige_8b7d93f6.jpg";
import carouselImage5 from "@assets/stock_images/enterprise_team_coll_27482979.jpg";

function AnimatedSection({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-background/95 backdrop-blur-md border-b border-border shadow-sm"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <Link href="/">
            <div className="flex items-center gap-2 cursor-pointer">
              <img src={logoImage} alt="vanaaAI" className="w-10 h-10 rounded-md" />
              <div className="flex flex-col leading-tight">
                <span className={`font-bold text-lg ${isScrolled ? "text-foreground" : "text-white"}`}>
                  VANAA AI
                </span>
                <span className={`text-xs font-medium ${isScrolled ? "text-muted-foreground" : "text-white/70"}`}>
                  Technologies
                </span>
              </div>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            <div className="relative group">
              <button
                onClick={() => scrollToSection("services")}
                className={`text-sm font-medium transition-colors py-2 flex items-center gap-1 hover-elevate ${
                  isScrolled ? "text-foreground" : "text-white/90"
                }`}
                data-testid="link-nav-services"
              >
                Services
                <ChevronDown className="w-3 h-3" />
              </button>
              <div className="absolute top-full left-0 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                <div className="bg-background border border-border rounded-md shadow-lg p-4 min-w-[280px]">
                  <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-3">AI Services</p>
                  <div className="space-y-1">
                    <Link href="/services/ai-consulting" data-testid="link-service-ai-consulting">
                      <div className="flex items-center gap-3 p-2 rounded-md hover-elevate transition-colors cursor-pointer">
                        <div className="w-8 h-8 rounded-md bg-cyan-500/10 flex items-center justify-center">
                          <Zap className="w-4 h-4 text-cyan-500" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-foreground">AI Consulting</p>
                          <p className="text-xs text-muted-foreground">Strategy & Advisory</p>
                        </div>
                      </div>
                    </Link>
                    <Link href="/services/ai-development" data-testid="link-service-ai-development">
                      <div className="flex items-center gap-3 p-2 rounded-md hover-elevate transition-colors cursor-pointer">
                        <div className="w-8 h-8 rounded-md bg-blue-500/10 flex items-center justify-center">
                          <Code className="w-4 h-4 text-blue-500" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-foreground">Custom AI Development</p>
                          <p className="text-xs text-muted-foreground">AI Software Solutions</p>
                        </div>
                      </div>
                    </Link>
                    <Link href="/services/ai-chatbot" data-testid="link-service-ai-chatbot">
                      <div className="flex items-center gap-3 p-2 rounded-md hover-elevate transition-colors cursor-pointer">
                        <div className="w-8 h-8 rounded-md bg-purple-500/10 flex items-center justify-center">
                          <Bot className="w-4 h-4 text-purple-500" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-foreground">AI Chatbots</p>
                          <p className="text-xs text-muted-foreground">Virtual Assistants</p>
                        </div>
                      </div>
                    </Link>
                    <Link href="/services/mlops" data-testid="link-service-mlops">
                      <div className="flex items-center gap-3 p-2 rounded-md hover-elevate transition-colors cursor-pointer">
                        <div className="w-8 h-8 rounded-md bg-green-500/10 flex items-center justify-center">
                          <BarChart3 className="w-4 h-4 text-green-500" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-foreground">ML & MLOps</p>
                          <p className="text-xs text-muted-foreground">Production ML</p>
                        </div>
                      </div>
                    </Link>
                    <Link href="/services/data-engineering" data-testid="link-service-data-engineering">
                      <div className="flex items-center gap-3 p-2 rounded-md hover-elevate transition-colors cursor-pointer">
                        <div className="w-8 h-8 rounded-md bg-orange-500/10 flex items-center justify-center">
                          <Shield className="w-4 h-4 text-orange-500" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-foreground">Data Engineering</p>
                          <p className="text-xs text-muted-foreground">AI Infrastructure</p>
                        </div>
                      </div>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative group">
              <button
                onClick={() => scrollToSection("solutions")}
                className={`text-sm font-medium transition-colors py-2 flex items-center gap-1 hover-elevate ${
                  isScrolled ? "text-foreground" : "text-white/90"
                }`}
                data-testid="link-nav-industries"
              >
                Industries
                <ChevronDown className="w-3 h-3" />
              </button>
              <div className="absolute top-full left-0 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                <div className="bg-background border border-border rounded-md shadow-lg p-4 min-w-[280px]">
                  <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-3">Industry Solutions</p>
                  <div className="space-y-1">
                    <Link href="/industries/healthcare" data-testid="link-industry-healthcare">
                      <div className="flex items-center gap-3 p-2 rounded-md hover-elevate transition-colors cursor-pointer">
                        <div className="w-8 h-8 rounded-md bg-red-500/10 flex items-center justify-center">
                          <Heart className="w-4 h-4 text-red-500" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-foreground">Healthcare</p>
                          <p className="text-xs text-muted-foreground">Life Sciences</p>
                        </div>
                      </div>
                    </Link>
                    <Link href="/industries/finance" data-testid="link-industry-finance">
                      <div className="flex items-center gap-3 p-2 rounded-md hover-elevate transition-colors cursor-pointer">
                        <div className="w-8 h-8 rounded-md bg-green-500/10 flex items-center justify-center">
                          <DollarSign className="w-4 h-4 text-green-500" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-foreground">Finance & Banking</p>
                          <p className="text-xs text-muted-foreground">Financial Services</p>
                        </div>
                      </div>
                    </Link>
                    <Link href="/industries/retail-ecommerce" data-testid="link-industry-retail">
                      <div className="flex items-center gap-3 p-2 rounded-md hover-elevate transition-colors cursor-pointer">
                        <div className="w-8 h-8 rounded-md bg-purple-500/10 flex items-center justify-center">
                          <ShoppingCart className="w-4 h-4 text-purple-500" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-foreground">Retail & E-Commerce</p>
                          <p className="text-xs text-muted-foreground">Smart Retail</p>
                        </div>
                      </div>
                    </Link>
                    <Link href="/industries/manufacturing" data-testid="link-industry-manufacturing">
                      <div className="flex items-center gap-3 p-2 rounded-md hover-elevate transition-colors cursor-pointer">
                        <div className="w-8 h-8 rounded-md bg-orange-500/10 flex items-center justify-center">
                          <Cog className="w-4 h-4 text-orange-500" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-foreground">Manufacturing</p>
                          <p className="text-xs text-muted-foreground">Industry 4.0</p>
                        </div>
                      </div>
                    </Link>
                    <Link href="/industries/logistics" data-testid="link-industry-logistics">
                      <div className="flex items-center gap-3 p-2 rounded-md hover-elevate transition-colors cursor-pointer">
                        <div className="w-8 h-8 rounded-md bg-blue-500/10 flex items-center justify-center">
                          <Truck className="w-4 h-4 text-blue-500" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-foreground">Logistics & Operations</p>
                          <p className="text-xs text-muted-foreground">Supply Chain</p>
                        </div>
                      </div>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
            {[
              { label: "About", id: "about", description: "Why leaders choose us" },
              { label: "Contact", id: "contact", description: "Talk to an expert" },
            ].map((item) => (
              <div key={item.id} className="relative group">
                <button
                  onClick={() => scrollToSection(item.id)}
                  className={`text-sm font-medium transition-colors py-2 hover-elevate ${
                    isScrolled ? "text-foreground" : "text-white/90"
                  }`}
                  data-testid={`link-nav-${item.id}`}
                >
                  {item.label}
                </button>
                <div className="absolute top-full left-1/2 -translate-x-1/2 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                  <div className="bg-background border border-border rounded-md shadow-lg px-4 py-3 whitespace-nowrap">
                    <p className="text-xs font-medium text-foreground">{item.label}</p>
                    <p className="text-xs text-muted-foreground mt-1">{item.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </nav>


          <button
            className="md:hidden p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            data-testid="button-mobile-menu"
          >
            {isMobileMenuOpen ? (
              <X className={`w-6 h-6 ${isScrolled ? "text-foreground" : "text-white"}`} />
            ) : (
              <Menu className={`w-6 h-6 ${isScrolled ? "text-foreground" : "text-white"}`} />
            )}
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="md:hidden bg-background border-b border-border"
        >
          <nav className="flex flex-col p-4 gap-2">
            <div className="py-2 px-4">
              <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">AI Services</p>
              <div className="space-y-1 ml-2">
                <Link href="/services/ai-consulting" onClick={() => setIsMobileMenuOpen(false)} data-testid="link-mobile-service-ai-consulting">
                  <div className="flex items-center gap-2 py-2 text-foreground hover-elevate transition-colors">
                    <Zap className="w-4 h-4 text-cyan-500" />
                    <span className="text-sm">AI Consulting</span>
                  </div>
                </Link>
                <Link href="/services/ai-development" onClick={() => setIsMobileMenuOpen(false)} data-testid="link-mobile-service-ai-development">
                  <div className="flex items-center gap-2 py-2 text-foreground hover-elevate transition-colors">
                    <Code className="w-4 h-4 text-blue-500" />
                    <span className="text-sm">Custom AI Development</span>
                  </div>
                </Link>
                <Link href="/services/ai-chatbot" onClick={() => setIsMobileMenuOpen(false)} data-testid="link-mobile-service-ai-chatbot">
                  <div className="flex items-center gap-2 py-2 text-foreground hover-elevate transition-colors">
                    <Bot className="w-4 h-4 text-purple-500" />
                    <span className="text-sm">AI Chatbots</span>
                  </div>
                </Link>
                <Link href="/services/mlops" onClick={() => setIsMobileMenuOpen(false)} data-testid="link-mobile-service-mlops">
                  <div className="flex items-center gap-2 py-2 text-foreground hover-elevate transition-colors">
                    <BarChart3 className="w-4 h-4 text-green-500" />
                    <span className="text-sm">ML & MLOps</span>
                  </div>
                </Link>
                <Link href="/services/data-engineering" onClick={() => setIsMobileMenuOpen(false)} data-testid="link-mobile-service-data-engineering">
                  <div className="flex items-center gap-2 py-2 text-foreground hover-elevate transition-colors">
                    <Shield className="w-4 h-4 text-orange-500" />
                    <span className="text-sm">Data Engineering</span>
                  </div>
                </Link>
              </div>
            </div>
            <div className="py-2 px-4">
              <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">Industries</p>
              <div className="space-y-1 ml-2">
                <Link href="/industries/healthcare" onClick={() => setIsMobileMenuOpen(false)} data-testid="link-mobile-industry-healthcare">
                  <div className="flex items-center gap-2 py-2 text-foreground hover-elevate transition-colors">
                    <Heart className="w-4 h-4 text-red-500" />
                    <span className="text-sm">Healthcare</span>
                  </div>
                </Link>
                <Link href="/industries/finance" onClick={() => setIsMobileMenuOpen(false)} data-testid="link-mobile-industry-finance">
                  <div className="flex items-center gap-2 py-2 text-foreground hover-elevate transition-colors">
                    <DollarSign className="w-4 h-4 text-green-500" />
                    <span className="text-sm">Finance & Banking</span>
                  </div>
                </Link>
                <Link href="/industries/retail-ecommerce" onClick={() => setIsMobileMenuOpen(false)} data-testid="link-mobile-industry-retail">
                  <div className="flex items-center gap-2 py-2 text-foreground hover-elevate transition-colors">
                    <ShoppingCart className="w-4 h-4 text-purple-500" />
                    <span className="text-sm">Retail & E-Commerce</span>
                  </div>
                </Link>
                <Link href="/industries/manufacturing" onClick={() => setIsMobileMenuOpen(false)} data-testid="link-mobile-industry-manufacturing">
                  <div className="flex items-center gap-2 py-2 text-foreground hover-elevate transition-colors">
                    <Cog className="w-4 h-4 text-orange-500" />
                    <span className="text-sm">Manufacturing</span>
                  </div>
                </Link>
                <Link href="/industries/logistics" onClick={() => setIsMobileMenuOpen(false)} data-testid="link-mobile-industry-logistics">
                  <div className="flex items-center gap-2 py-2 text-foreground hover-elevate transition-colors">
                    <Truck className="w-4 h-4 text-blue-500" />
                    <span className="text-sm">Logistics & Operations</span>
                  </div>
                </Link>
              </div>
            </div>
            {[
              { label: "About", id: "about" },
              { label: "Contact", id: "contact" },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="text-left py-3 px-4 text-foreground hover-elevate rounded-md transition-colors"
                data-testid={`link-mobile-nav-${item.id}`}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </motion.div>
      )}
    </header>
  );
}

function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  const slides = [
    {
      image: carouselImage1,
      badge: "Enterprise AI Solutions",
      title: "Transform Your Business with",
      highlight: "Intelligent AI",
      description: "Enterprise-grade AI consulting and software solutions that drive measurable business outcomes and sustainable competitive advantage.",
      cta: "Explore AI Solutions",
      ctaLink: "services"
    },
    {
      image: carouselImage2,
      badge: "AI Strategy & Consulting",
      title: "Navigate AI Adoption with",
      highlight: "Expert Guidance",
      description: "Strategic AI roadmaps and implementation frameworks designed for enterprise scalability and responsible AI adoption.",
      cta: "Talk to Our Experts",
      ctaLink: "contact"
    },
    {
      image: carouselImage3,
      badge: "Machine Learning & MLOps",
      title: "Scale Intelligence with",
      highlight: "Production ML",
      description: "End-to-end machine learning solutions from model development to production deployment with robust MLOps infrastructure.",
      cta: "Learn More",
      ctaLink: "services"
    },
    {
      image: carouselImage4,
      badge: "AI Chatbots & Virtual Assistants",
      title: "Elevate Customer Experience with",
      highlight: "Conversational AI",
      description: "Intelligent chatbots and virtual assistants powered by large language models for 24/7 customer engagement and support.",
      cta: "Discover Chatbots",
      ctaLink: "services"
    },
    {
      image: carouselImage5,
      badge: "Data Engineering & Automation",
      title: "Build the Foundation for",
      highlight: "AI Success",
      description: "Robust data pipelines, intelligent automation, and scalable infrastructure that power your AI initiatives.",
      cta: "Get Started",
      ctaLink: "contact"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  return (
    <section className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
      {slides.map((slide, index) => (
        <motion.div
          key={index}
          className="absolute inset-0 z-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: currentSlide === index ? 1 : 0 }}
          transition={{ duration: 1, ease: "easeInOut" }}
          style={{ y: currentSlide === index ? y : 0 }}
        >
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80" />
        </motion.div>
      ))}

      <motion.div 
        className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 text-center"
        style={{ opacity }}
      >
        <motion.div
          key={`badge-${currentSlide}`}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm text-white/90 text-sm font-medium mb-6">
            {slides[currentSlide].badge}
          </span>
        </motion.div>

        <motion.h1
          key={`title-${currentSlide}`}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight"
        >
          {slides[currentSlide].title} {slides[currentSlide].highlight}
        </motion.h1>

        <motion.p
          key={`desc-${currentSlide}`}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg md:text-xl text-white/80 max-w-3xl mx-auto mb-10"
        >
          {slides[currentSlide].description}
        </motion.p>
      </motion.div>

      <div className="absolute bottom-20 left-1/2 transform -translate-x-1/2 z-20 flex items-center gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`transition-all duration-300 ${
              currentSlide === index 
                ? "w-8 h-2 bg-white rounded-full" 
                : "w-2 h-2 bg-white/50 rounded-full hover:bg-white/70"
            }`}
            data-testid={`carousel-dot-${index}`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10"
      >
        <button 
          onClick={() => scrollToSection("services")}
          className="text-white/60 hover:text-white transition-colors"
          data-testid="button-scroll-down"
        >
          <ChevronDown className="w-8 h-8 animate-bounce" />
        </button>
      </motion.div>
    </section>
  );
}

function ServicesSection() {
  const services = [
    {
      icon: Zap,
      title: "AI Consulting & Strategy",
      subtitle: "Strategic Advisory",
      description: "Expert guidance on AI adoption, from opportunity assessment to implementation roadmaps aligned with your business objectives.",
      color: "text-cyan-500",
      bgColor: "bg-cyan-500",
      bgColorLight: "bg-cyan-500/10",
      metric: "40%",
      metricLabel: "Faster AI Adoption",
      href: "/services/ai-consulting",
      solutions: [
        "AI Readiness Assessment",
        "Use Case Prioritization",
        "ROI Modeling",
        "Implementation Roadmap",
        "Change Management",
        "AI Governance",
      ],
    },
    {
      icon: Code,
      title: "Custom AI Development",
      subtitle: "AI Software Solutions",
      description: "End-to-end development of AI-powered applications tailored to your unique business requirements and scale.",
      color: "text-blue-500",
      bgColor: "bg-blue-500",
      bgColorLight: "bg-blue-500/10",
      metric: "200+",
      metricLabel: "AI Projects Delivered",
      href: "/services/ai-development",
      solutions: [
        "Computer Vision Apps",
        "NLP Solutions",
        "Recommendation Engines",
        "Predictive Systems",
        "AI-Powered Platforms",
        "LLM Integration",
      ],
    },
    {
      icon: Bot,
      title: "AI Chatbots & Assistants",
      subtitle: "Conversational AI",
      description: "Intelligent virtual assistants powered by large language models for customer engagement, support, and internal operations.",
      color: "text-purple-500",
      bgColor: "bg-purple-500",
      bgColorLight: "bg-purple-500/10",
      metric: "70%",
      metricLabel: "Cost Reduction",
      href: "/services/ai-chatbot",
      solutions: [
        "Customer Support Bots",
        "Sales Assistants",
        "Internal Help Desks",
        "Voice Assistants",
        "Multi-channel Bots",
        "LLM-Powered Agents",
      ],
    },
    {
      icon: BarChart3,
      title: "Machine Learning & MLOps",
      subtitle: "Production ML",
      description: "From model development to production deployment with robust infrastructure for monitoring, versioning, and scaling.",
      color: "text-green-500",
      bgColor: "bg-green-500",
      bgColorLight: "bg-green-500/10",
      metric: "99.9%",
      metricLabel: "Model Reliability",
      href: "/services/mlops",
      solutions: [
        "Model Development",
        "MLOps Infrastructure",
        "Model Monitoring",
        "A/B Testing",
        "Feature Stores",
        "AutoML Pipelines",
      ],
    },
    {
      icon: Shield,
      title: "Data Engineering & Automation",
      subtitle: "AI Infrastructure",
      description: "Robust data pipelines, intelligent automation, and scalable infrastructure that power your AI initiatives.",
      color: "text-orange-500",
      bgColor: "bg-orange-500",
      bgColorLight: "bg-orange-500/10",
      metric: "10x",
      metricLabel: "Data Processing Speed",
      href: "/services/data-engineering",
      solutions: [
        "Data Pipelines",
        "Vector Databases",
        "ETL Automation",
        "Data Lakes",
        "Real-time Streaming",
        "Cloud Infrastructure",
      ],
    },
  ];

  return (
    <section id="services" className="py-24 lg:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <AnimatedSection>
          <div className="text-center mb-16">
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">AI Solutions</span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-3 mb-4">
              Enterprise AI Services
            </h2>
            <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
              End-to-end AI consulting and development services designed for enterprise scalability and measurable business outcomes.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <AnimatedSection key={service.title}>
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
              >
                <Link href={service.href}>
                  <Card className="overflow-hidden hover-elevate hover-lift group h-full cursor-pointer" data-testid={`card-service-${index}`}>
                    <div className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <div className={`w-12 h-12 rounded-lg ${service.bgColorLight} flex items-center justify-center`}>
                            <service.icon className={`w-6 h-6 ${service.color}`} />
                          </div>
                          <div>
                            <p className={`text-xs font-medium uppercase tracking-wider ${service.color}`}>{service.subtitle}</p>
                            <h3 className="text-xl font-semibold text-foreground">{service.title}</h3>
                          </div>
                        </div>
                        <div className="text-right">
                          <span className={`text-2xl font-bold ${service.color}`}>{service.metric}</span>
                          <p className="text-xs text-muted-foreground">{service.metricLabel}</p>
                        </div>
                      </div>
                      
                      <p className="text-muted-foreground mb-4 text-sm">{service.description}</p>
                      
                      <div className="grid grid-cols-2 gap-2 mb-4">
                        {service.solutions.map((solution) => (
                          <div key={solution} className="flex items-center gap-2 text-sm text-foreground">
                            <Check className={`w-4 h-4 ${service.color} flex-shrink-0`} />
                            <span className="truncate">{solution}</span>
                          </div>
                        ))}
                      </div>
                      
                      <div className="flex items-center gap-2 text-primary font-medium text-sm group-hover:gap-3 transition-all">
                        View All Solutions
                        <ArrowRight className="w-4 h-4" />
                      </div>
                    </div>
                  </Card>
                </Link>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}

function SolutionsSection() {
  const industries = [
    {
      icon: Heart,
      title: "Healthcare",
      subtitle: "Providers, Payers & Life Sciences",
      description: "AI-powered diagnostics, clinical decision support, and patient engagement platforms that improve outcomes while ensuring HIPAA compliance.",
      color: "text-red-500",
      bgColorLight: "bg-red-500/10",
      metric: "40%",
      metricLabel: "Diagnostic Accuracy",
      solutions: ["Clinical Decision Support", "Medical Imaging AI", "Patient Engagement", "Drug Discovery"],
    },
    {
      icon: DollarSign,
      title: "Finance",
      subtitle: "Banking, Insurance & FinTech",
      description: "Fraud detection systems, algorithmic trading, risk assessment models, and regulatory compliance automation powered by machine learning.",
      color: "text-green-500",
      bgColorLight: "bg-green-500/10",
      metric: "95%",
      metricLabel: "Fraud Detection",
      solutions: ["Fraud Detection", "Risk Assessment", "Algorithmic Trading", "Compliance Automation"],
    },
    {
      icon: ShoppingCart,
      title: "Retail & E-commerce",
      subtitle: "Online & Omnichannel",
      description: "Personalized recommendation engines, demand forecasting, inventory optimization, and conversational commerce solutions.",
      color: "text-purple-500",
      bgColorLight: "bg-purple-500/10",
      metric: "35%",
      metricLabel: "Revenue Increase",
      solutions: ["Recommendation Engines", "Demand Forecasting", "Inventory Optimization", "Visual Search"],
    },
    {
      icon: Cog,
      title: "Manufacturing",
      subtitle: "Industrial & Production",
      description: "Predictive maintenance, quality control automation, supply chain optimization, and smart factory solutions powered by AI.",
      color: "text-orange-500",
      bgColorLight: "bg-orange-500/10",
      metric: "30%",
      metricLabel: "Downtime Reduction",
      solutions: ["Predictive Maintenance", "Quality Control", "Supply Chain AI", "Smart Factory"],
    },
    {
      icon: Truck,
      title: "Logistics & Operations",
      subtitle: "Supply Chain & Transportation",
      description: "Route optimization, demand prediction, warehouse automation, and real-time tracking systems enhanced by machine learning.",
      color: "text-blue-500",
      bgColorLight: "bg-blue-500/10",
      metric: "25%",
      metricLabel: "Cost Savings",
      solutions: ["Route Optimization", "Demand Prediction", "Warehouse Automation", "Fleet Management"],
    },
  ];

  return (
    <section id="solutions" className="py-24 lg:py-32 bg-card">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <AnimatedSection>
          <div className="text-center mb-16">
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">Industry Use Cases</span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-3 mb-4">
              AI Solutions by Industry
            </h2>
            <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
              Tailored AI implementations that address the unique challenges, regulations, and opportunities of your industry.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {industries.map((industry, index) => (
            <AnimatedSection key={industry.title}>
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
              >
                <Card className="p-6 h-full hover-elevate hover-border-highlight group transition-all" data-testid={`card-industry-${index}`}>
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-12 h-12 rounded-lg ${industry.bgColorLight} flex items-center justify-center`}>
                        <industry.icon className={`w-6 h-6 ${industry.color}`} />
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground font-medium">{industry.subtitle}</p>
                        <h3 className="text-xl font-semibold text-foreground">{industry.title}</h3>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className={`text-2xl font-bold ${industry.color}`}>{industry.metric}</span>
                      <p className="text-xs text-muted-foreground">{industry.metricLabel}</p>
                    </div>
                  </div>
                  
                  <p className="text-muted-foreground mb-4 text-sm">{industry.description}</p>
                  
                  <div className="grid grid-cols-2 gap-2 mb-4">
                    {industry.solutions.map((solution) => (
                      <div key={solution} className="flex items-center gap-2 text-sm text-foreground">
                        <Check className={`w-4 h-4 ${industry.color} flex-shrink-0`} />
                        <span className="truncate">{solution}</span>
                      </div>
                    ))}
                  </div>
                  
                  <div className="flex items-center gap-2 text-primary font-medium text-sm group-hover:gap-3 transition-all">
                    Explore Solutions
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </Card>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProcessSection() {
  const steps = [
    {
      number: "01",
      icon: MessageSquare,
      title: "Assess",
      subtitle: "Strategic Discovery",
      description: "Comprehensive analysis of your current state, business objectives, and technology landscape to identify opportunities and gaps.",
      deliverables: ["Maturity Assessment", "Gap Analysis Report", "Strategic Roadmap"],
    },
    {
      number: "02",
      icon: Palette,
      title: "Co-Create",
      subtitle: "Solution Design",
      description: "Collaborative workshops with your team to design solutions that align with your vision, constraints, and success criteria.",
      deliverables: ["Solution Architecture", "UX Prototypes", "Technical Specs"],
    },
    {
      number: "03",
      icon: Code,
      title: "Execute",
      subtitle: "Agile Development",
      description: "Iterative development with continuous feedback loops, ensuring alignment with evolving requirements and quality standards.",
      deliverables: ["Working Software", "Documentation", "Training Materials"],
    },
    {
      number: "04",
      icon: Zap,
      title: "Optimize",
      subtitle: "Continuous Improvement",
      description: "Ongoing monitoring, performance optimization, and strategic enhancements to maximize ROI and adapt to changing needs.",
      deliverables: ["Performance Reports", "Optimization Plan", "Support & Maintenance"],
    },
  ];

  return (
    <section id="process" className="py-24 lg:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <AnimatedSection>
          <div className="text-center mb-16">
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">Engagement Model</span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-3 mb-4">
              A Proven Path to Success
            </h2>
            <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
              Our structured engagement methodology ensures transparency, accountability, and measurable outcomes at every stage of your digital transformation journey.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, index) => (
            <AnimatedSection key={step.number}>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.15, duration: 0.6 }}
                viewport={{ once: true }}
                className="relative"
              >
                <Card className="p-6 h-full hover-elevate hover-lift">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                      <step.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <span className="text-xs text-primary font-medium">{step.subtitle}</span>
                      <h3 className="text-lg font-semibold text-foreground">{step.title}</h3>
                    </div>
                  </div>
                  <p className="text-muted-foreground text-sm mb-4">{step.description}</p>
                  <div className="border-t border-border pt-4">
                    <p className="text-xs font-medium text-foreground mb-2">Key Deliverables:</p>
                    <ul className="space-y-1">
                      {step.deliverables.map((item) => (
                        <li key={item} className="flex items-center gap-2 text-xs text-muted-foreground">
                          <Check className="w-3 h-3 text-primary" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Card>

                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-0.5 bg-primary/30" />
                )}
              </motion.div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyVanaaSection() {
  const benefits = [
    {
      icon: Shield,
      title: "Responsible AI Adoption",
      description: "Ethical AI frameworks that prioritize transparency, fairness, and compliance with industry regulations.",
    },
    {
      icon: Users,
      title: "Quality Engineering",
      description: "Production-grade AI solutions built with enterprise security, scalability, and reliability standards.",
    },
    {
      icon: Zap,
      title: "Long-term Partnership",
      description: "Ongoing support and optimization to ensure your AI investments deliver sustained business value.",
    },
  ];

  const stats = [
    { value: "200+", label: "AI Projects Delivered" },
    { value: "98%", label: "Client Satisfaction" },
    { value: "50+", label: "AI Specialists" },
    { value: "15+", label: "Industry Verticals" },
  ];

  return (
    <section id="about" className="py-24 lg:py-32 bg-card">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <AnimatedSection>
          <div className="text-center mb-16">
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">Why Choose VANAA AI</span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-3 mb-4">
              Your Trusted AI Partner
            </h2>
            <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
              We combine deep AI expertise with enterprise consulting discipline to deliver responsible, scalable AI solutions that drive real business outcomes.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-16">
          <AnimatedSection>
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="relative">
                <img
                  src={teamImage}
                  alt="Our team of experts"
                  className="rounded-xl shadow-xl w-full"
                />
                <div className="absolute -bottom-6 -right-6 bg-primary text-primary-foreground p-6 rounded-xl shadow-lg hidden md:block">
                  <div className="text-3xl font-bold">98%</div>
                  <div className="text-sm">Client Satisfaction</div>
                </div>
              </div>
            </motion.div>
          </AnimatedSection>

          <AnimatedSection>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              {benefits.map((benefit, index) => (
                <div key={benefit.title} className="flex gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <benefit.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-1">{benefit.title}</h3>
                    <p className="text-muted-foreground">{benefit.description}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatedSection>
        </div>

        <AnimatedSection>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="text-center p-6 bg-background rounded-lg border border-border"
              >
                <div className="text-3xl md:text-4xl font-bold text-primary">{stat.value}</div>
                <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

function CaseStudiesSection() {
  const caseStudies = [
    {
      industry: "Financial Services",
      challenge: "A global bank faced millions in annual fraud losses with legacy rule-based detection systems failing to catch sophisticated attacks.",
      solution: "Deployed real-time ML fraud detection models using ensemble learning and behavioral analytics across 50M+ daily transactions.",
      outcomes: [
        { metric: "95%", label: "Fraud Detection Rate" },
        { metric: "$12M", label: "Annual Savings" },
        { metric: "60%", label: "False Positive Reduction" },
      ],
    },
    {
      industry: "Retail & E-commerce",
      challenge: "Customer service team overwhelmed with inquiries, leading to long wait times and declining satisfaction scores.",
      solution: "Implemented AI-powered virtual assistant using GPT-4 with custom fine-tuning for product catalog and order management.",
      outcomes: [
        { metric: "80%", label: "Inquiries Automated" },
        { metric: "3 sec", label: "Avg Response Time" },
        { metric: "40%", label: "Cost Reduction" },
      ],
    },
    {
      industry: "Manufacturing",
      challenge: "Manual quality inspection causing production delays and missing defects, resulting in costly recalls and customer complaints.",
      solution: "Computer vision system with custom-trained models for real-time defect detection on production lines.",
      outcomes: [
        { metric: "99.2%", label: "Defect Detection" },
        { metric: "75%", label: "Inspection Speed" },
        { metric: "85%", label: "Recall Reduction" },
      ],
    },
  ];

  return (
    <section className="py-24 lg:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <AnimatedSection>
          <div className="text-center mb-16">
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">Case Studies</span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-3 mb-4">
              AI Success Stories
            </h2>
            <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
              Real-world AI implementations delivering measurable business outcomes across industries.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {caseStudies.map((study, index) => (
            <AnimatedSection key={study.industry}>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
              >
                <Card className="p-6 h-full flex flex-col hover-elevate hover-border-highlight transition-all" data-testid={`card-case-study-${index}`}>
                  <div className="flex items-center gap-2 mb-4">
                    <div className="px-3 py-1 bg-primary/10 rounded-full">
                      <span className="text-xs font-medium text-primary">{study.industry}</span>
                    </div>
                  </div>
                  
                  <div className="mb-4">
                    <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Challenge</h4>
                    <p className="text-sm text-foreground">{study.challenge}</p>
                  </div>
                  
                  <div className="mb-6 flex-1">
                    <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">AI Solution</h4>
                    <p className="text-sm text-muted-foreground">{study.solution}</p>
                  </div>
                  
                  <div className="border-t border-border pt-4">
                    <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">Results</h4>
                    <div className="grid grid-cols-3 gap-2">
                      {study.outcomes.map((outcome) => (
                        <div key={outcome.label} className="text-center">
                          <div className="text-lg font-bold text-primary">{outcome.metric}</div>
                          <div className="text-xs text-muted-foreground">{outcome.label}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </Card>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  const { toast } = useToast();
  
  const form = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      company: "",
      service: undefined,
      message: "",
    },
  });

  const mutation = useMutation({
    mutationFn: async (data: ContactFormData) => {
      return apiRequest("POST", "/api/contact", data);
    },
    onSuccess: () => {
      toast({
        title: "Message sent!",
        description: "We'll get back to you within 24 hours.",
      });
      form.reset();
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to send message. Please try again.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: ContactFormData) => {
    mutation.mutate(data);
  };

  return (
    <section id="contact" className="py-24 lg:py-32 bg-card">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          <AnimatedSection>
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <span className="text-primary font-semibold text-sm uppercase tracking-wider">Get Started</span>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-3 mb-6">
                Talk to an Expert
              </h2>
              <p className="text-muted-foreground text-lg mb-8">
                Ready to accelerate your digital transformation? Connect with our advisory team 
                and discover how we can help you achieve your business objectives.
              </p>

              <div className="space-y-6 mb-8">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Mail className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">Email</div>
                    <div className="text-foreground font-medium">hello@vanaaai.com</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Phone className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">Phone</div>
                    <div className="text-foreground font-medium">+1 (555) 123-4567</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">Office</div>
                    <div className="text-foreground font-medium">123 Tech Lane, San Francisco, CA</div>
                  </div>
                </div>
              </div>

              <div className="relative rounded-xl overflow-hidden">
                <img
                  src={officeImage}
                  alt="Our office"
                  className="w-full aspect-video object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              </div>
            </motion.div>
          </AnimatedSection>

          <AnimatedSection>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <Card className="p-6 lg:p-8" data-testid="card-contact-form">
                {mutation.isSuccess ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12"
                  >
                    <div className="w-16 h-16 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center mx-auto mb-6">
                      <CheckCircle2 className="w-8 h-8 text-green-600 dark:text-green-400" />
                    </div>
                    <h3 className="text-2xl font-semibold text-foreground mb-3" data-testid="text-success-title">
                      Message Sent!
                    </h3>
                    <p className="text-muted-foreground mb-6" data-testid="text-success-message">
                      Thank you for reaching out. We'll get back to you within 24 hours.
                    </p>
                    <Button 
                      variant="outline" 
                      onClick={() => mutation.reset()}
                      data-testid="button-send-another"
                    >
                      Send Another Message
                    </Button>
                  </motion.div>
                ) : (
                  <>
                    <h3 className="text-xl font-semibold text-foreground mb-6">Send us a message</h3>
                    
                    <Form {...form}>
                      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                        <FormField
                          control={form.control}
                          name="name"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Name</FormLabel>
                              <FormControl>
                                <Input 
                                  placeholder="Your name" 
                                  {...field} 
                                  data-testid="input-name"
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="email"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Email</FormLabel>
                              <FormControl>
                                <Input 
                                  type="email" 
                                  placeholder="your@email.com" 
                                  {...field}
                                  data-testid="input-email"
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="company"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Company (Optional)</FormLabel>
                              <FormControl>
                                <Input 
                                  placeholder="Your company" 
                                  {...field}
                                  data-testid="input-company"
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="service"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Service Interested In</FormLabel>
                              <Select onValueChange={field.onChange} value={field.value}>
                                <FormControl>
                                  <SelectTrigger data-testid="select-service">
                                    <SelectValue placeholder="Select a service" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  <SelectItem value="ai-consulting">AI Consulting & Strategy</SelectItem>
                                  <SelectItem value="ai-development">Custom AI Development</SelectItem>
                                  <SelectItem value="ai-chatbot">AI Chatbots & Assistants</SelectItem>
                                  <SelectItem value="mlops">Machine Learning & MLOps</SelectItem>
                                  <SelectItem value="data-engineering">Data Engineering</SelectItem>
                                </SelectContent>
                              </Select>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="message"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Message</FormLabel>
                              <FormControl>
                                <Textarea 
                                  placeholder="Tell us about your project..." 
                                  rows={4}
                                  {...field}
                                  data-testid="input-message"
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <Button 
                          type="submit" 
                          className="w-full" 
                          disabled={mutation.isPending}
                          data-testid="button-submit-contact"
                        >
                          {mutation.isPending ? "Sending..." : "Send Message"}
                        </Button>
                      </form>
                    </Form>
                  </>
                )}
              </Card>
            </motion.div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="py-12 bg-foreground text-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <img src={logoImage} alt="VANAA AI" className="w-10 h-10 rounded-md" />
              <div className="flex flex-col leading-tight">
                <span className="font-bold text-lg">VANAA AI</span>
                <span className="text-xs font-medium text-background/70">Technologies</span>
              </div>
            </div>
            <p className="text-background/70 text-sm">
              Enterprise AI consulting and software solutions that drive measurable business outcomes.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-sm">AI Services</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/services/ai-consulting" className="text-background/70 hover-elevate transition-colors" data-testid="link-footer-ai-consulting">
                  AI Consulting & Strategy
                </Link>
              </li>
              <li>
                <Link href="/services/ai-development" className="text-background/70 hover-elevate transition-colors" data-testid="link-footer-ai-development">
                  Custom AI Development
                </Link>
              </li>
              <li>
                <Link href="/services/ai-chatbot" className="text-background/70 hover-elevate transition-colors" data-testid="link-footer-ai-chatbot">
                  AI Chatbots & Assistants
                </Link>
              </li>
              <li>
                <Link href="/services/mlops" className="text-background/70 hover-elevate transition-colors" data-testid="link-footer-mlops">
                  Machine Learning & MLOps
                </Link>
              </li>
              <li>
                <Link href="/services/data-engineering" className="text-background/70 hover-elevate transition-colors" data-testid="link-footer-data-engineering">
                  Data Engineering & Automation
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-sm">Industries</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/industries/healthcare" className="text-background/70 hover-elevate transition-colors" data-testid="link-footer-healthcare">
                  Healthcare
                </Link>
              </li>
              <li>
                <Link href="/industries/finance" className="text-background/70 hover-elevate transition-colors" data-testid="link-footer-finance">
                  Finance
                </Link>
              </li>
              <li>
                <Link href="/industries/retail-ecommerce" className="text-background/70 hover-elevate transition-colors" data-testid="link-footer-retail">
                  Retail & E-Commerce
                </Link>
              </li>
              <li>
                <Link href="/industries/manufacturing" className="text-background/70 hover-elevate transition-colors" data-testid="link-footer-manufacturing">
                  Manufacturing
                </Link>
              </li>
              <li>
                <Link href="/industries/logistics" className="text-background/70 hover-elevate transition-colors" data-testid="link-footer-logistics">
                  Logistics
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-sm">Company</h4>
            <ul className="space-y-2 text-background/70 text-sm">
              <li>About Us</li>
              <li>Case Studies</li>
              <li>Careers</li>
              <li>Contact</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-background/20 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-background/60 text-sm">
            2025 VANAA AI Technologies. All rights reserved. | vanaaai.com
          </p>
          <div className="flex items-center gap-6 text-background/60 text-sm">
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
            <span>Cookie Policy</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

function TrustSection() {
  return (
    <section className="py-12 bg-card border-y border-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-8">
          <p className="text-muted-foreground text-sm font-medium">
            Trusted by enterprises and growing organizations worldwide
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16 opacity-60">
          <div className="text-2xl font-bold text-muted-foreground">TechCorp</div>
          <div className="text-2xl font-bold text-muted-foreground">HealthFirst</div>
          <div className="text-2xl font-bold text-muted-foreground">FinanceHub</div>
          <div className="text-2xl font-bold text-muted-foreground">RetailMax</div>
          <div className="text-2xl font-bold text-muted-foreground">LogiTech</div>
        </div>
      </div>
    </section>
  );
}

function TechStackSection() {
  const technologies = [
    { name: "Python", category: "Core Language" },
    { name: "TensorFlow", category: "ML Framework" },
    { name: "PyTorch", category: "ML Framework" },
    { name: "OpenAI", category: "LLM Provider" },
    { name: "LangChain", category: "LLM Framework" },
    { name: "Pinecone", category: "Vector Database" },
    { name: "AWS", category: "Cloud Platform" },
    { name: "Kubernetes", category: "Orchestration" },
  ];

  return (
    <section className="py-24 lg:py-32 bg-card">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <AnimatedSection>
          <div className="text-center mb-16">
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">Technology Stack</span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-3 mb-4">
              Enterprise AI Ecosystem
            </h2>
            <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
              We leverage industry-leading AI technologies and cloud-native infrastructure to build scalable, production-ready solutions.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {technologies.map((tech, index) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05, duration: 0.5 }}
              viewport={{ once: true }}
            >
              <Card className="p-6 text-center hover-elevate">
                <div className="text-lg font-semibold text-foreground mb-1">{tech.name}</div>
                <div className="text-xs text-muted-foreground">{tech.category}</div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TeamSection() {
  const team = [
    {
      name: "Dr. Sarah Chen",
      role: "Chief AI Officer",
      image: "SC",
      bio: "Former Google AI researcher with 15+ years in machine learning. PhD in Computer Science from Stanford. Led AI initiatives at Fortune 100 companies.",
      expertise: ["Deep Learning", "NLP", "Computer Vision"],
    },
    {
      name: "Michael Torres",
      role: "Head of Engineering",
      image: "MT",
      bio: "20+ years building scalable systems at AWS and Microsoft. Expert in cloud architecture and MLOps. Passionate about turning AI research into production systems.",
      expertise: ["Cloud Architecture", "MLOps", "System Design"],
    },
    {
      name: "Dr. Emily Park",
      role: "Director of Data Science",
      image: "EP",
      bio: "Data science leader with experience at Meta and Netflix. Specializes in recommendation systems and predictive analytics. Published researcher in top ML conferences.",
      expertise: ["Predictive Analytics", "Recommendation Systems", "A/B Testing"],
    },
    {
      name: "James Wilson",
      role: "VP of Client Success",
      image: "JW",
      bio: "15+ years helping enterprises adopt transformative technologies. Former management consultant at McKinsey. MBA from Harvard Business School.",
      expertise: ["Digital Transformation", "Change Management", "Strategy"],
    },
  ];

  return (
    <section className="py-24 lg:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <AnimatedSection>
          <div className="text-center mb-16">
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">Our Team</span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-3 mb-4">
              AI Experts & Innovators
            </h2>
            <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
              World-class talent from leading tech companies and research institutions, dedicated to delivering AI excellence.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, index) => (
            <AnimatedSection key={member.name}>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
                className="flip-card h-80"
                data-testid={`card-team-${index}`}
              >
                <div className="flip-card-inner relative w-full h-full">
                  <Card className="flip-card-front absolute w-full h-full p-6 flex flex-col items-center justify-center text-center">
                    <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-2xl mb-4">
                      {member.image}
                    </div>
                    <h3 className="text-lg font-semibold text-foreground mb-1">{member.name}</h3>
                    <p className="text-sm text-primary font-medium mb-3">{member.role}</p>
                    <div className="flex flex-wrap justify-center gap-1">
                      {member.expertise.slice(0, 2).map((skill) => (
                        <span key={skill} className="text-xs px-2 py-1 bg-muted rounded-full text-muted-foreground">
                          {skill}
                        </span>
                      ))}
                    </div>
                    <p className="text-xs text-muted-foreground mt-4">Hover to learn more</p>
                  </Card>
                  
                  <Card className="flip-card-back absolute w-full h-full p-6 flex flex-col justify-center bg-primary text-primary-foreground">
                    <h3 className="text-lg font-semibold mb-2">{member.name}</h3>
                    <p className="text-xs opacity-80 mb-4">{member.role}</p>
                    <p className="text-sm leading-relaxed opacity-90">{member.bio}</p>
                  </Card>
                </div>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <TrustSection />
        <ServicesSection />
        <SolutionsSection />
        <ProcessSection />
        <WhyVanaaSection />
        <TeamSection />
        <TechStackSection />
        <CaseStudiesSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

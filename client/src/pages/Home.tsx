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
  BarChart3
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
                  VANAAAI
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
                className={`text-sm font-medium transition-colors hover:opacity-80 py-2 flex items-center gap-1 ${
                  isScrolled ? "text-foreground" : "text-white/90"
                }`}
                data-testid="link-nav-services"
              >
                Services
                <ChevronDown className="w-3 h-3" />
              </button>
              <div className="absolute top-full left-0 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                <div className="bg-background border border-border rounded-md shadow-lg p-4 min-w-[280px]">
                  <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-3">Our Services</p>
                  <div className="space-y-1">
                    <Link href="/services/cybersecurity">
                      <div className="flex items-center gap-3 p-2 rounded-md hover:bg-muted transition-colors cursor-pointer">
                        <div className="w-8 h-8 rounded-md bg-red-500/10 flex items-center justify-center">
                          <Shield className="w-4 h-4 text-red-500" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-foreground">Cybersecurity</p>
                          <p className="text-xs text-muted-foreground">Security & Compliance</p>
                        </div>
                      </div>
                    </Link>
                    <Link href="/services/data-analytics">
                      <div className="flex items-center gap-3 p-2 rounded-md hover:bg-muted transition-colors cursor-pointer">
                        <div className="w-8 h-8 rounded-md bg-blue-500/10 flex items-center justify-center">
                          <BarChart3 className="w-4 h-4 text-blue-500" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-foreground">Data Analytics</p>
                          <p className="text-xs text-muted-foreground">Business Intelligence</p>
                        </div>
                      </div>
                    </Link>
                    <Link href="/services/ai-chatbot">
                      <div className="flex items-center gap-3 p-2 rounded-md hover:bg-muted transition-colors cursor-pointer">
                        <div className="w-8 h-8 rounded-md bg-purple-500/10 flex items-center justify-center">
                          <Bot className="w-4 h-4 text-purple-500" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-foreground">AI Chatbot</p>
                          <p className="text-xs text-muted-foreground">Conversational AI</p>
                        </div>
                      </div>
                    </Link>
                    <Link href="/services/software-solutions">
                      <div className="flex items-center gap-3 p-2 rounded-md hover:bg-muted transition-colors cursor-pointer">
                        <div className="w-8 h-8 rounded-md bg-green-500/10 flex items-center justify-center">
                          <Code className="w-4 h-4 text-green-500" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-foreground">Software Solutions</p>
                          <p className="text-xs text-muted-foreground">Custom Development</p>
                        </div>
                      </div>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
            {[
              { label: "Industries", id: "solutions", description: "Financial, Healthcare & Retail" },
              { label: "Process", id: "process", description: "Our engagement methodology" },
              { label: "About", id: "about", description: "Why leaders choose us" },
              { label: "Contact", id: "contact", description: "Talk to an expert" },
            ].map((item) => (
              <div key={item.id} className="relative group">
                <button
                  onClick={() => scrollToSection(item.id)}
                  className={`text-sm font-medium transition-colors hover:opacity-80 py-2 ${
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

          <div className="hidden md:block">
            <Button 
              onClick={() => scrollToSection("contact")} 
              data-testid="button-get-started"
            >
              Get Started
            </Button>
          </div>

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
              <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">Services</p>
              <div className="space-y-1 ml-2">
                <Link href="/services/cybersecurity" onClick={() => setIsMobileMenuOpen(false)}>
                  <div className="flex items-center gap-2 py-2 text-foreground hover:text-primary transition-colors">
                    <Shield className="w-4 h-4 text-red-500" />
                    <span className="text-sm">Cybersecurity</span>
                  </div>
                </Link>
                <Link href="/services/data-analytics" onClick={() => setIsMobileMenuOpen(false)}>
                  <div className="flex items-center gap-2 py-2 text-foreground hover:text-primary transition-colors">
                    <BarChart3 className="w-4 h-4 text-blue-500" />
                    <span className="text-sm">Data Analytics</span>
                  </div>
                </Link>
                <Link href="/services/ai-chatbot" onClick={() => setIsMobileMenuOpen(false)}>
                  <div className="flex items-center gap-2 py-2 text-foreground hover:text-primary transition-colors">
                    <Bot className="w-4 h-4 text-purple-500" />
                    <span className="text-sm">AI Chatbot</span>
                  </div>
                </Link>
                <Link href="/services/software-solutions" onClick={() => setIsMobileMenuOpen(false)}>
                  <div className="flex items-center gap-2 py-2 text-foreground hover:text-primary transition-colors">
                    <Code className="w-4 h-4 text-green-500" />
                    <span className="text-sm">Software Solutions</span>
                  </div>
                </Link>
              </div>
            </div>
            {[
              { label: "Industries", id: "solutions" },
              { label: "Process", id: "process" },
              { label: "About", id: "about" },
              { label: "Contact", id: "contact" },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="text-left py-3 px-4 text-foreground hover:bg-muted rounded-md transition-colors"
                data-testid={`link-mobile-nav-${item.id}`}
              >
                {item.label}
              </button>
            ))}
            <Button 
              onClick={() => scrollToSection("contact")} 
              className="mt-2"
              data-testid="button-mobile-get-started"
            >
              Get Started
            </Button>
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
      badge: "Trusted by 500+ Enterprises Worldwide",
      title: "Your Partner for",
      highlight: "Digital Transformation",
      description: "Independent, objective, actionable technology solutions. From AI-powered platforms to enterprise applications, we help leaders drive better business outcomes.",
      cta: "Talk to an Expert",
      ctaLink: "contact"
    },
    {
      image: carouselImage2,
      badge: "Enterprise Security Solutions",
      title: "Protecting Your Business with",
      highlight: "Cybersecurity Excellence",
      description: "Comprehensive security assessments, threat detection, and compliance solutions to safeguard your organization from evolving cyber threats.",
      cta: "Explore Security",
      ctaLink: "services"
    },
    {
      image: carouselImage3,
      badge: "Data-Driven Insights",
      title: "Unlock Business Value with",
      highlight: "Advanced Analytics",
      description: "Transform raw data into actionable insights with our business intelligence and predictive analytics solutions that drive measurable outcomes.",
      cta: "Learn More",
      ctaLink: "services"
    },
    {
      image: carouselImage4,
      badge: "AI-Powered Innovation",
      title: "Accelerate Growth with",
      highlight: "Artificial Intelligence",
      description: "Leverage cutting-edge AI and machine learning solutions to automate processes, enhance customer experiences, and gain competitive advantage.",
      cta: "Discover AI Solutions",
      ctaLink: "services"
    },
    {
      image: carouselImage5,
      badge: "Strategic Partnership",
      title: "Collaborative Excellence for",
      highlight: "Enterprise Success",
      description: "Partner with our team of 50+ technology experts to design, implement, and scale solutions that align with your strategic business objectives.",
      cta: "Start Your Journey",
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
          {slides[currentSlide].title}
          <br />
          <span className="text-primary-foreground bg-primary px-4 py-1 rounded-md inline-block mt-2">
            {slides[currentSlide].highlight}
          </span>
        </motion.h1>

        <motion.p
          key={`desc-${currentSlide}`}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg md:text-xl text-white/80 max-w-3xl mx-auto mb-8"
        >
          {slides[currentSlide].description}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex flex-wrap items-center justify-center gap-8 mb-10 text-white/70 text-sm"
        >
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold text-white">500+</span>
            <span>Enterprise Clients</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold text-white">98%</span>
            <span>Client Satisfaction</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold text-white">50+</span>
            <span>Technology Experts</span>
          </div>
        </motion.div>

        <motion.div
          key={`cta-${currentSlide}`}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Button 
            size="lg" 
            onClick={() => scrollToSection(slides[currentSlide].ctaLink)}
            className="min-w-[200px]"
            data-testid="button-hero-start"
          >
            {slides[currentSlide].cta}
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
          <Button 
            size="lg" 
            variant="outline" 
            onClick={() => scrollToSection("services")}
            className="min-w-[200px] bg-white/10 backdrop-blur-sm border-white/30 text-white hover:bg-white/20"
            data-testid="button-hero-services"
          >
            View Our Solutions
          </Button>
        </motion.div>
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
      icon: Shield,
      title: "Cybersecurity",
      subtitle: "Security Solutions",
      description: "Comprehensive security solutions to protect your organization from evolving cyber threats and ensure compliance.",
      color: "text-red-500",
      bgColor: "bg-red-500",
      bgColorLight: "bg-red-500/10",
      metric: "99.9%",
      metricLabel: "Threat Detection",
      href: "/services/cybersecurity",
      solutions: [
        "Security Assessments",
        "Penetration Testing",
        "Identity Management",
        "24/7 SOC Monitoring",
        "Incident Response",
        "Compliance Management",
      ],
    },
    {
      icon: BarChart3,
      title: "Data Analytics",
      subtitle: "Business Intelligence",
      description: "Transform raw data into actionable insights that drive growth and operational excellence.",
      color: "text-blue-500",
      bgColor: "bg-blue-500",
      bgColorLight: "bg-blue-500/10",
      metric: "45%",
      metricLabel: "Faster Decisions",
      href: "/services/data-analytics",
      solutions: [
        "BI Dashboards",
        "Predictive Analytics",
        "Data Warehousing",
        "ETL Development",
        "Customer Analytics",
        "Real-time Processing",
      ],
    },
    {
      icon: Bot,
      title: "AI Chatbot",
      subtitle: "Conversational AI",
      description: "Intelligent chatbots that provide instant, accurate responses while reducing support costs.",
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
        "Appointment Scheduling",
        "Lead Qualification",
        "Multilingual Support",
      ],
    },
    {
      icon: Code,
      title: "Software Solutions",
      subtitle: "Custom Development",
      description: "End-to-end software development services tailored to your business needs.",
      color: "text-green-500",
      bgColor: "bg-green-500",
      bgColorLight: "bg-green-500/10",
      metric: "200+",
      metricLabel: "Projects Delivered",
      href: "/services/software-solutions",
      solutions: [
        "Web Applications",
        "Mobile Apps",
        "Enterprise Software",
        "E-commerce Platforms",
        "API Development",
        "Cloud Migration",
      ],
    },
  ];

  return (
    <section id="services" className="py-24 lg:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <AnimatedSection>
          <div className="text-center mb-16">
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">Our Services</span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-3 mb-4">
              Comprehensive Technology Solutions
            </h2>
            <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
              From security to AI, we offer end-to-end services to help your business thrive in the digital age.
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
      title: "Financial Services",
      subtitle: "Banking, Insurance & FinTech",
      description: "Digital banking platforms, regulatory compliance tools, and AI-powered fraud detection systems that transform customer experiences while meeting stringent security requirements.",
      image: appDevImage,
      stats: [
        { value: "45%", label: "Faster transactions" },
        { value: "99.9%", label: "System uptime" },
      ],
      cta: "View Financial Solutions",
    },
    {
      title: "Healthcare & Life Sciences",
      subtitle: "Providers, Payers & Pharma",
      description: "Patient engagement platforms, telehealth solutions, and clinical workflow automation that improve outcomes while ensuring HIPAA compliance and data security.",
      image: webDesignImage,
      stats: [
        { value: "60%", label: "Reduced wait times" },
        { value: "3x", label: "Patient engagement" },
      ],
      cta: "View Healthcare Solutions",
    },
    {
      title: "Retail & E-Commerce",
      subtitle: "Online & Omnichannel",
      description: "Unified commerce platforms, inventory management systems, and personalized recommendation engines that drive sales and customer loyalty.",
      image: aiChatbotImage,
      stats: [
        { value: "35%", label: "Revenue increase" },
        { value: "50%", label: "Cart conversion" },
      ],
      cta: "View Retail Solutions",
    },
  ];

  return (
    <section id="solutions" className="py-24 lg:py-32 bg-card">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <AnimatedSection>
          <div className="text-center mb-16">
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">Industry Solutions</span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-3 mb-4">
              Sector-Specific Expertise
            </h2>
            <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
              Deep industry knowledge combined with technical excellence. We understand the unique challenges and regulations of your sector.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid lg:grid-cols-3 gap-8">
          {industries.map((industry, index) => (
            <AnimatedSection key={industry.title}>
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
              >
                <Card className="overflow-hidden hover-elevate hover-lift group h-full flex flex-col" data-testid={`card-industry-${index}`}>
                  <div className="relative h-40 overflow-hidden">
                    <img
                      src={industry.image}
                      alt={industry.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4">
                      <p className="text-xs text-white/80 font-medium">{industry.subtitle}</p>
                      <h3 className="text-lg font-semibold text-white">{industry.title}</h3>
                    </div>
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <p className="text-muted-foreground text-sm mb-6 flex-1">{industry.description}</p>
                    <div className="flex gap-6 mb-6 py-4 border-y border-border">
                      {industry.stats.map((stat) => (
                        <div key={stat.label}>
                          <div className="text-xl font-bold text-primary">{stat.value}</div>
                          <div className="text-xs text-muted-foreground">{stat.label}</div>
                        </div>
                      ))}
                    </div>
                    <Button variant="outline" className="w-full" data-testid={`button-solution-${index}`}>
                      {industry.cta}
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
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
      title: "Independent & Objective",
      description: "Unbiased recommendations driven by your success, not vendor partnerships.",
    },
    {
      icon: Users,
      title: "Expert Practitioners",
      description: "Former CxOs and industry veterans who have solved the challenges you face.",
    },
    {
      icon: Zap,
      title: "Accelerated Results",
      description: "Proven frameworks that reduce time-to-value by up to 40%.",
    },
  ];

  const stats = [
    { value: "500+", label: "Enterprise Clients" },
    { value: "98%", label: "Client Retention" },
    { value: "50+", label: "Technology Experts" },
    { value: "10+", label: "Years of Excellence" },
  ];

  return (
    <section id="about" className="py-24 lg:py-32 bg-card">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <AnimatedSection>
          <div className="text-center mb-16">
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">The vanaaAI Advantage</span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-3 mb-4">
              Why Leaders Choose Us
            </h2>
            <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
              Information is everywhere. Trusted insights are not. We combine deep expertise with practical experience to deliver results that matter.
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

function TestimonialsSection() {
  const testimonials = [
    {
      quote: "vanaaAI technologies helped us navigate our digital transformation with confidence. Their strategic guidance and execution were instrumental in achieving a 45% improvement in operational efficiency.",
      author: "Sarah Johnson",
      role: "Chief Digital Officer",
      company: "Global Financial Services",
      outcome: "45% efficiency improvement",
      avatar: "SJ",
    },
    {
      quote: "The AI platform they built reduced our customer response time from hours to seconds. Their team's expertise in NLP and enterprise integration was exceptional.",
      author: "Michael Chen",
      role: "VP of Technology",
      company: "Fortune 500 Retailer",
      outcome: "70% cost reduction",
      avatar: "MC",
    },
    {
      quote: "Their maturity assessment revealed gaps we hadn't considered. The roadmap they provided became our blueprint for modernization, delivering ROI within 6 months.",
      author: "Emily Rodriguez",
      role: "CTO",
      company: "Healthcare Technology",
      outcome: "6-month payback period",
      avatar: "ER",
    },
  ];

  return (
    <section className="py-24 lg:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <AnimatedSection>
          <div className="text-center mb-16">
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">Client Success Stories</span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-3 mb-4">
              Delivering Results Today and Tomorrow
            </h2>
            <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
              See how we've helped enterprise leaders achieve measurable business outcomes through strategic technology partnerships.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <AnimatedSection key={testimonial.author}>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
              >
                <Card className="p-6 h-full flex flex-col hover-elevate hover-border-highlight transition-all" data-testid={`card-testimonial-${index}`}>
                  <div className="flex items-center gap-2 mb-4">
                    <div className="px-3 py-1 bg-primary/10 rounded-full">
                      <span className="text-xs font-medium text-primary">{testimonial.outcome}</span>
                    </div>
                  </div>
                  <blockquote className="text-foreground mb-6 flex-1 text-sm leading-relaxed">"{testimonial.quote}"</blockquote>
                  <div className="border-t border-border pt-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold text-sm">
                        {testimonial.avatar}
                      </div>
                      <div>
                        <div className="font-semibold text-foreground text-sm">{testimonial.author}</div>
                        <div className="text-xs text-muted-foreground">{testimonial.role}</div>
                        <div className="text-xs text-primary">{testimonial.company}</div>
                      </div>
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
                                  <SelectItem value="app-development">App Development</SelectItem>
                                  <SelectItem value="web-design">Web Design</SelectItem>
                                  <SelectItem value="ai-chatbot">AI Chatbot</SelectItem>
                                  <SelectItem value="other">Other</SelectItem>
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
              <img src={logoImage} alt="vanaaAI" className="w-10 h-10 rounded-md" />
              <div className="flex flex-col leading-tight">
                <span className="font-bold text-lg">VANAAAI</span>
                <span className="text-xs font-medium text-background/70">Technologies</span>
              </div>
            </div>
            <p className="text-background/70 text-sm">
              Independent, objective, actionable technology solutions for enterprise leaders.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-sm">Advisory</h4>
            <ul className="space-y-2 text-background/70 text-sm">
              <li>Application Advisory</li>
              <li>Digital Experience</li>
              <li>AI & Automation</li>
              <li>Strategy Consulting</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-sm">Industries</h4>
            <ul className="space-y-2 text-background/70 text-sm">
              <li>Financial Services</li>
              <li>Healthcare</li>
              <li>Retail & E-Commerce</li>
              <li>Technology</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-sm">Company</h4>
            <ul className="space-y-2 text-background/70 text-sm">
              <li>About Us</li>
              <li>Client Stories</li>
              <li>Careers</li>
              <li>Contact</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-background/20 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-background/60 text-sm">
            2025 vanaaAI technologies. All rights reserved.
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

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <ServicesSection />
        <SolutionsSection />
        <ProcessSection />
        <WhyVanaaSection />
        <TestimonialsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

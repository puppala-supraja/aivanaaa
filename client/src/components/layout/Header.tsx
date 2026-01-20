import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Link, useLocation } from "wouter";
import { 
  ChevronDown,
  Code,
  Zap,
  Shield,
  Menu,
  X,
  BarChart3,
  Heart,
  DollarSign,
  ShoppingCart,
  Cog,
  Truck,
  Bot
} from "lucide-react";

import logoImage from "@assets/generated_images/vanaaai_tech_company_logo.png";

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [location] = useLocation();
  const isHomePage = location === "/";

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    if (isHomePage) {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
    setIsMobileMenuOpen(false);
  };

  const navItemsStyle = isScrolled || !isHomePage ? "text-foreground" : "text-white/90";
  const logoTextStyle = isScrolled || !isHomePage ? "text-foreground" : "text-white";
  const logoSubtextStyle = isScrolled || !isHomePage ? "text-muted-foreground" : "text-white/70";
  const menuIconStyle = isScrolled || !isHomePage ? "text-foreground" : "text-white";

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled || !isHomePage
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
                <span className={`font-bold text-lg ${logoTextStyle}`}>
                  VANAA AI
                </span>
                <span className={`text-xs font-medium ${logoSubtextStyle}`}>
                  Technologies
                </span>
              </div>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            <div className="relative group">
              <Link href={isHomePage ? "#" : "/#services"}>
                <button
                  onClick={() => isHomePage && scrollToSection("services")}
                  className={`text-sm font-medium transition-colors py-2 flex items-center gap-1 hover-elevate ${navItemsStyle}`}
                  data-testid="link-nav-services"
                >
                  Services
                  <ChevronDown className="w-3 h-3" />
                </button>
              </Link>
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
              <Link href={isHomePage ? "#" : "/#solutions"}>
                <button
                  onClick={() => isHomePage && scrollToSection("solutions")}
                  className={`text-sm font-medium transition-colors py-2 flex items-center gap-1 hover-elevate ${navItemsStyle}`}
                  data-testid="link-nav-industries"
                >
                  Industries
                  <ChevronDown className="w-3 h-3" />
                </button>
              </Link>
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
                <Link href={isHomePage ? "#" : `/#${item.id}`}>
                  <button
                    onClick={() => isHomePage && scrollToSection(item.id)}
                    className={`text-sm font-medium transition-colors py-2 hover-elevate ${navItemsStyle}`}
                    data-testid={`link-nav-${item.id}`}
                  >
                    {item.label}
                  </button>
                </Link>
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
              <X className={`w-6 h-6 ${menuIconStyle}`} />
            ) : (
              <Menu className={`w-6 h-6 ${menuIconStyle}`} />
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
              <Link key={item.id} href={isHomePage ? "#" : `/#${item.id}`} onClick={() => setIsMobileMenuOpen(false)}>
                <button
                  onClick={() => isHomePage && scrollToSection(item.id)}
                  className="text-left py-3 px-4 text-foreground hover-elevate rounded-md transition-colors w-full"
                  data-testid={`link-mobile-nav-${item.id}`}
                >
                  {item.label}
                </button>
              </Link>
            ))}
          </nav>
        </motion.div>
      )}
    </header>
  );
}

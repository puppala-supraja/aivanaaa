import { Link } from "wouter";
import logoImage from "@assets/generated_images/vanaaai_tech_company_logo.png";

export function Footer() {
  return (
    <footer className="py-12 bg-foreground text-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          <div className="md:col-span-1">
            <Link href="/">
              <div className="flex items-center gap-2 mb-4 cursor-pointer">
                <img src={logoImage} alt="VANAA AI" className="w-10 h-10 rounded-md" />
                <div className="flex flex-col leading-tight">
                  <span className="font-bold text-lg">VANAA AI</span>
                  <span className="text-xs font-medium text-background/70">Technologies</span>
                </div>
              </div>
            </Link>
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
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/#about" className="text-background/70 hover-elevate transition-colors" data-testid="link-footer-about">
                  About Us
                </Link>
              </li>
              <li>
                <span className="text-background/70">Case Studies</span>
              </li>
              <li>
                <span className="text-background/70">Careers</span>
              </li>
              <li>
                <Link href="/#contact" className="text-background/70 hover-elevate transition-colors" data-testid="link-footer-contact">
                  Contact
                </Link>
              </li>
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

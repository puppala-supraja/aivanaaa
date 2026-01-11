import { motion } from "framer-motion";
import { Link, useParams } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { 
  ArrowLeft, 
  ArrowRight, 
  Shield, 
  BarChart3, 
  Bot, 
  Code,
  Check,
  Server,
  Database,
  Cloud,
  Lock,
  LineChart,
  Brain,
  MessageSquare,
  Smartphone,
  Globe,
  Cpu,
  Layers
} from "lucide-react";

const services = {
  cybersecurity: {
    title: "Cybersecurity Solutions",
    subtitle: "Protect Your Digital Assets",
    description: "Comprehensive security solutions to protect your organization from evolving cyber threats. Our experts implement industry-leading practices to safeguard your data, systems, and reputation.",
    icon: Shield,
    color: "text-red-500",
    bgColor: "bg-red-500/10",
    stats: [
      { value: "99.9%", label: "Threat Detection Rate" },
      { value: "60%", label: "Reduced Incidents" },
      { value: "24/7", label: "Monitoring" },
    ],
    solutions: [
      { name: "Security Assessment & Audits", description: "Comprehensive evaluation of your security posture" },
      { name: "Penetration Testing", description: "Identify vulnerabilities before attackers do" },
      { name: "Identity & Access Management", description: "Control who has access to what" },
      { name: "Security Operations Center (SOC)", description: "24/7 threat monitoring and response" },
      { name: "Incident Response", description: "Rapid response to security breaches" },
      { name: "Compliance Management", description: "Meet regulatory requirements (HIPAA, PCI-DSS, SOC 2)" },
      { name: "Cloud Security", description: "Secure your cloud infrastructure" },
      { name: "Endpoint Protection", description: "Protect all devices in your network" },
    ],
    benefits: [
      "Reduce risk of data breaches",
      "Meet compliance requirements",
      "Protect customer trust",
      "Minimize downtime from attacks",
    ],
  },
  "data-analytics": {
    title: "Data Analytics",
    subtitle: "Turn Data Into Insights",
    description: "Transform your raw data into actionable business intelligence. Our analytics solutions help you make data-driven decisions that drive growth and operational excellence.",
    icon: BarChart3,
    color: "text-blue-500",
    bgColor: "bg-blue-500/10",
    stats: [
      { value: "45%", label: "Faster Decisions" },
      { value: "3x", label: "ROI Improvement" },
      { value: "80%", label: "Data Accuracy" },
    ],
    solutions: [
      { name: "Business Intelligence Dashboards", description: "Real-time visualization of key metrics" },
      { name: "Predictive Analytics", description: "Forecast trends and outcomes" },
      { name: "Data Warehousing", description: "Centralized data storage and management" },
      { name: "ETL Pipeline Development", description: "Automated data extraction and transformation" },
      { name: "Customer Analytics", description: "Understand customer behavior and preferences" },
      { name: "Operational Analytics", description: "Optimize processes and efficiency" },
      { name: "Financial Analytics", description: "Revenue forecasting and cost analysis" },
      { name: "Real-time Analytics", description: "Stream processing for instant insights" },
    ],
    benefits: [
      "Make faster, informed decisions",
      "Identify growth opportunities",
      "Reduce operational costs",
      "Improve customer satisfaction",
    ],
  },
  "ai-chatbot": {
    title: "AI Chatbot Solutions",
    subtitle: "Intelligent Conversational AI",
    description: "Deploy intelligent chatbots that understand natural language and provide instant, accurate responses. Reduce support costs while improving customer satisfaction.",
    icon: Bot,
    color: "text-purple-500",
    bgColor: "bg-purple-500/10",
    stats: [
      { value: "70%", label: "Cost Reduction" },
      { value: "24/7", label: "Availability" },
      { value: "90%", label: "Query Resolution" },
    ],
    solutions: [
      { name: "Customer Support Chatbots", description: "Automate FAQ and support queries" },
      { name: "Sales Assistant Bots", description: "Guide customers through purchase decisions" },
      { name: "Internal Help Desk Bots", description: "Support your employees instantly" },
      { name: "Appointment Scheduling Bots", description: "Automate booking and reminders" },
      { name: "Lead Qualification Bots", description: "Capture and qualify leads automatically" },
      { name: "Multilingual Chatbots", description: "Support customers in their language" },
      { name: "Voice-enabled Assistants", description: "Natural voice interactions" },
      { name: "Custom AI Agents", description: "Tailored AI for your specific needs" },
    ],
    benefits: [
      "24/7 customer availability",
      "Reduce support ticket volume",
      "Improve response times",
      "Scale without adding headcount",
    ],
  },
  "software-solutions": {
    title: "Software Solutions",
    subtitle: "Custom Development Excellence",
    description: "End-to-end software development services tailored to your business needs. From mobile apps to enterprise platforms, we build scalable solutions that drive results.",
    icon: Code,
    color: "text-green-500",
    bgColor: "bg-green-500/10",
    stats: [
      { value: "200+", label: "Projects Delivered" },
      { value: "99%", label: "Client Satisfaction" },
      { value: "40%", label: "Faster Time-to-Market" },
    ],
    solutions: [
      { name: "Custom Web Applications", description: "Scalable web apps with modern frameworks" },
      { name: "Mobile App Development", description: "iOS, Android, and cross-platform apps" },
      { name: "Enterprise Software", description: "Large-scale business applications" },
      { name: "E-commerce Platforms", description: "Online stores and marketplaces" },
      { name: "API Development & Integration", description: "Connect systems seamlessly" },
      { name: "Cloud Migration", description: "Move to AWS, Azure, or GCP" },
      { name: "Legacy System Modernization", description: "Update outdated systems" },
      { name: "SaaS Product Development", description: "Build subscription-based software" },
      { name: "CRM & ERP Systems", description: "Custom business management tools" },
      { name: "IoT Applications", description: "Connected device solutions" },
    ],
    benefits: [
      "Tailored to your exact needs",
      "Scalable architecture",
      "Ongoing support & maintenance",
      "Modern technology stack",
    ],
  },
};

function ServiceHeader({ service }: { service: typeof services.cybersecurity }) {
  const Icon = service.icon;
  
  return (
    <section className="py-20 lg:py-28 bg-gradient-to-b from-background to-card">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <Link href="/#services">
          <Button variant="ghost" className="mb-8" data-testid="button-back-services">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Services
          </Button>
        </Link>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="grid lg:grid-cols-2 gap-12 items-center"
        >
          <div>
            <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full ${service.bgColor} mb-6`}>
              <Icon className={`w-5 h-5 ${service.color}`} />
              <span className={`text-sm font-medium ${service.color}`}>{service.subtitle}</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              {service.title}
            </h1>
            <p className="text-lg text-muted-foreground mb-8">
              {service.description}
            </p>
            <div className="flex flex-wrap gap-4">
              <Button size="lg" data-testid="button-get-started">
                Get Started
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
              <Button variant="outline" size="lg" data-testid="button-learn-more">
                Schedule Consultation
              </Button>
            </div>
          </div>
          
          <div className="grid grid-cols-3 gap-4">
            {service.stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + index * 0.1, duration: 0.6 }}
              >
                <Card className="p-6 text-center">
                  <div className={`text-3xl font-bold ${service.color}`}>{stat.value}</div>
                  <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function SolutionsList({ service }: { service: typeof services.cybersecurity }) {
  return (
    <section className="py-20 bg-card">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold text-foreground mb-4">Our Solutions</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Comprehensive offerings designed to address your specific needs
          </p>
        </motion.div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {service.solutions.map((solution, index) => (
            <motion.div
              key={solution.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05, duration: 0.5 }}
              viewport={{ once: true }}
            >
              <Card className="p-5 h-full hover-elevate hover-lift" data-testid={`card-solution-${index}`}>
                <div className={`w-10 h-10 rounded-lg ${service.bgColor} flex items-center justify-center mb-4`}>
                  <Check className={`w-5 h-5 ${service.color}`} />
                </div>
                <h3 className="font-semibold text-foreground mb-2">{solution.name}</h3>
                <p className="text-sm text-muted-foreground">{solution.description}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function BenefitsSection({ service }: { service: typeof services.cybersecurity }) {
  const Icon = service.icon;
  
  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-foreground mb-6">Why Choose Our {service.title}?</h2>
            <ul className="space-y-4">
              {service.benefits.map((benefit, index) => (
                <motion.li
                  key={benefit}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  viewport={{ once: true }}
                  className="flex items-start gap-3"
                >
                  <div className={`w-6 h-6 rounded-full ${service.bgColor} flex items-center justify-center flex-shrink-0 mt-0.5`}>
                    <Check className={`w-4 h-4 ${service.color}`} />
                  </div>
                  <span className="text-foreground">{benefit}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="flex justify-center"
          >
            <div className={`w-64 h-64 rounded-full ${service.bgColor} flex items-center justify-center`}>
              <Icon className={`w-32 h-32 ${service.color}`} />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section className="py-20 bg-primary">
      <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-bold text-primary-foreground mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
            Connect with our experts to discuss how we can help transform your business with our solutions.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/#contact">
              <Button size="lg" variant="secondary" data-testid="button-contact-us">
                Contact Us
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10" data-testid="button-schedule-demo">
              Schedule a Demo
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function ServiceFooter() {
  return (
    <footer className="py-8 bg-foreground text-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-background/60 text-sm">
            2025 vanaaAI technologies. All rights reserved.
          </p>
          <Link href="/">
            <Button variant="ghost" className="text-background/70 hover:text-background" data-testid="button-back-home">
              Back to Home
            </Button>
          </Link>
        </div>
      </div>
    </footer>
  );
}

export default function ServicePage() {
  const { serviceId } = useParams<{ serviceId: string }>();
  const service = services[serviceId as keyof typeof services];
  
  if (!service) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4">Service Not Found</h1>
          <Link href="/">
            <Button data-testid="button-go-home">Go Back Home</Button>
          </Link>
        </div>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen bg-background">
      <ServiceHeader service={service} />
      <SolutionsList service={service} />
      <BenefitsSection service={service} />
      <CTASection />
      <ServiceFooter />
    </div>
  );
}

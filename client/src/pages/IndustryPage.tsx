import { motion } from "framer-motion";
import { Link, useParams } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { 
  ArrowLeft, 
  ArrowRight, 
  Heart,
  DollarSign,
  ShoppingCart,
  Cog,
  Truck,
  Check,
  TrendingUp,
  Users,
  Target,
  Lightbulb,
  BarChart3,
  Shield,
  Clock,
  Zap
} from "lucide-react";

const industries = {
  healthcare: {
    title: "Healthcare & Life Sciences",
    subtitle: "AI-Powered Healthcare Innovation",
    description: "Transform patient care and operational efficiency with intelligent healthcare solutions. From diagnostic AI to patient engagement platforms, we help healthcare organizations deliver better outcomes while reducing costs.",
    icon: Heart,
    color: "text-red-500",
    bgColor: "bg-red-500/10",
    heroImage: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1200",
    stats: [
      { value: "40%", label: "Faster Diagnosis" },
      { value: "60%", label: "Cost Reduction" },
      { value: "95%", label: "Patient Satisfaction" },
    ],
    challenges: [
      "Managing increasing patient data volumes",
      "Reducing diagnostic errors and delays",
      "Improving patient engagement and outcomes",
      "Ensuring regulatory compliance (HIPAA)",
      "Optimizing resource allocation and scheduling",
    ],
    solutions: [
      { name: "Clinical Decision Support", description: "AI-powered diagnostic assistance for healthcare providers" },
      { name: "Patient Engagement Chatbots", description: "24/7 virtual assistants for appointment booking and queries" },
      { name: "Medical Image Analysis", description: "Deep learning for radiology, pathology, and imaging diagnostics" },
      { name: "Predictive Analytics", description: "Forecast patient outcomes and readmission risks" },
      { name: "EHR Integration & Automation", description: "Streamline electronic health record workflows" },
      { name: "Drug Discovery AI", description: "Accelerate pharmaceutical research and development" },
      { name: "Remote Patient Monitoring", description: "IoT and AI for continuous health tracking" },
      { name: "Healthcare Fraud Detection", description: "Identify billing anomalies and prevent fraud" },
    ],
    caseStudy: {
      client: "Regional Hospital Network",
      challenge: "Long patient wait times and inefficient triage processes leading to poor patient experience.",
      solution: "Implemented AI-powered triage system with predictive patient flow analytics.",
      results: ["35% reduction in average wait time", "50% improvement in resource utilization", "28% increase in patient satisfaction scores"],
    },
    insights: [
      {
        title: "The Rise of AI in Healthcare",
        description: "Healthcare AI market is projected to reach $45B by 2030, with diagnostic AI leading adoption.",
        icon: TrendingUp,
      },
      {
        title: "Patient-Centric Care",
        description: "Organizations using AI chatbots report 40% reduction in administrative burden on staff.",
        icon: Users,
      },
      {
        title: "Regulatory Landscape",
        description: "FDA has approved over 500 AI/ML medical devices, signaling growing acceptance of AI in healthcare.",
        icon: Shield,
      },
    ],
  },
  finance: {
    title: "Finance & Banking",
    subtitle: "Intelligent Financial Services",
    description: "Revolutionize financial services with AI-driven solutions for risk management, fraud detection, and personalized customer experiences. Stay ahead in an increasingly competitive and regulated industry.",
    icon: DollarSign,
    color: "text-green-500",
    bgColor: "bg-green-500/10",
    heroImage: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1200",
    stats: [
      { value: "85%", label: "Fraud Detection" },
      { value: "50%", label: "Faster Processing" },
      { value: "$2M+", label: "Annual Savings" },
    ],
    challenges: [
      "Detecting sophisticated financial fraud in real-time",
      "Meeting evolving regulatory requirements",
      "Providing personalized customer experiences at scale",
      "Managing risk across diverse portfolios",
      "Modernizing legacy banking systems",
    ],
    solutions: [
      { name: "Fraud Detection & Prevention", description: "Real-time ML models to identify suspicious transactions" },
      { name: "Credit Risk Assessment", description: "AI-powered credit scoring and underwriting" },
      { name: "Algorithmic Trading", description: "Intelligent trading systems with predictive analytics" },
      { name: "Customer Service AI", description: "Virtual assistants for banking queries and transactions" },
      { name: "Regulatory Compliance Automation", description: "Automated KYC, AML, and reporting solutions" },
      { name: "Portfolio Optimization", description: "ML-driven investment recommendations" },
      { name: "Document Processing", description: "Intelligent extraction from financial documents" },
      { name: "Wealth Management AI", description: "Personalized financial planning and advice" },
    ],
    caseStudy: {
      client: "Digital Banking Platform",
      challenge: "High false-positive rates in fraud detection causing customer friction and operational overhead.",
      solution: "Deployed ML-based fraud detection with behavioral analytics and adaptive learning.",
      results: ["92% reduction in false positives", "65% faster fraud identification", "$1.8M saved in fraud losses annually"],
    },
    insights: [
      {
        title: "Digital Transformation",
        description: "75% of financial institutions are increasing AI investments for digital transformation initiatives.",
        icon: Zap,
      },
      {
        title: "Regulatory Tech",
        description: "RegTech solutions powered by AI can reduce compliance costs by up to 50%.",
        icon: Shield,
      },
      {
        title: "Personalization at Scale",
        description: "Banks using AI for personalization see 20% higher customer engagement rates.",
        icon: Target,
      },
    ],
  },
  "retail-ecommerce": {
    title: "Retail & E-Commerce",
    subtitle: "Smart Retail Experiences",
    description: "Create exceptional shopping experiences with AI-powered personalization, inventory optimization, and customer engagement. Drive conversions and build lasting customer relationships in the digital retail landscape.",
    icon: ShoppingCart,
    color: "text-purple-500",
    bgColor: "bg-purple-500/10",
    heroImage: "https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=1200",
    stats: [
      { value: "35%", label: "Revenue Increase" },
      { value: "45%", label: "Better Retention" },
      { value: "60%", label: "Inventory Optimization" },
    ],
    challenges: [
      "Providing personalized experiences across channels",
      "Managing inventory and demand forecasting",
      "Reducing cart abandonment rates",
      "Competing with marketplace giants",
      "Building customer loyalty in a crowded market",
    ],
    solutions: [
      { name: "Product Recommendations", description: "AI-driven personalized product suggestions" },
      { name: "Dynamic Pricing", description: "Real-time price optimization based on demand" },
      { name: "Inventory Forecasting", description: "ML-powered demand prediction and stock management" },
      { name: "Visual Search", description: "Find products using image recognition technology" },
      { name: "Customer Segmentation", description: "Advanced analytics for targeted marketing" },
      { name: "Chatbot Shopping Assistants", description: "Conversational commerce and support" },
      { name: "Sentiment Analysis", description: "Monitor and analyze customer feedback" },
      { name: "Supply Chain Optimization", description: "AI for logistics and fulfillment efficiency" },
    ],
    caseStudy: {
      client: "Fashion E-Commerce Brand",
      challenge: "Low conversion rates and high cart abandonment despite significant traffic.",
      solution: "Implemented AI recommendation engine with personalized email campaigns and dynamic pricing.",
      results: ["42% increase in conversion rate", "28% reduction in cart abandonment", "55% improvement in email engagement"],
    },
    insights: [
      {
        title: "Personalization ROI",
        description: "Retailers using AI personalization see 10-30% revenue increases from recommendations alone.",
        icon: TrendingUp,
      },
      {
        title: "Visual Commerce",
        description: "Visual search adoption is growing 30% year-over-year as consumers prefer image-based shopping.",
        icon: Lightbulb,
      },
      {
        title: "Omnichannel Excellence",
        description: "AI-enabled unified commerce delivers 25% higher customer lifetime value.",
        icon: Users,
      },
    ],
  },
  manufacturing: {
    title: "Manufacturing & Industrial",
    subtitle: "Industry 4.0 Solutions",
    description: "Embrace smart manufacturing with AI-powered predictive maintenance, quality control, and process optimization. Transform your operations for greater efficiency, reduced downtime, and improved product quality.",
    icon: Cog,
    color: "text-orange-500",
    bgColor: "bg-orange-500/10",
    heroImage: "https://images.unsplash.com/photo-1565043666747-69f6646db940?w=1200",
    stats: [
      { value: "30%", label: "Reduced Downtime" },
      { value: "25%", label: "Cost Savings" },
      { value: "99.5%", label: "Quality Rate" },
    ],
    challenges: [
      "Minimizing unplanned equipment downtime",
      "Maintaining consistent product quality",
      "Optimizing production schedules and resources",
      "Managing complex supply chains",
      "Workforce safety and compliance",
    ],
    solutions: [
      { name: "Predictive Maintenance", description: "ML models to predict equipment failures before they occur" },
      { name: "Quality Inspection AI", description: "Computer vision for automated defect detection" },
      { name: "Production Optimization", description: "AI-driven scheduling and resource allocation" },
      { name: "Supply Chain Analytics", description: "Demand forecasting and supplier management" },
      { name: "Digital Twin Technology", description: "Virtual replicas for simulation and testing" },
      { name: "Energy Management", description: "Optimize energy consumption across facilities" },
      { name: "Safety Monitoring", description: "AI-powered worker safety and compliance tracking" },
      { name: "Process Automation", description: "Intelligent robotics and automation solutions" },
    ],
    caseStudy: {
      client: "Automotive Parts Manufacturer",
      challenge: "Frequent equipment failures causing production delays and quality issues.",
      solution: "Deployed IoT sensors with ML-based predictive maintenance and quality control systems.",
      results: ["45% reduction in unplanned downtime", "35% decrease in defect rates", "$2.3M annual savings in maintenance costs"],
    },
    insights: [
      {
        title: "Smart Factory Adoption",
        description: "70% of manufacturers plan to increase AI investments for Industry 4.0 initiatives by 2025.",
        icon: Cog,
      },
      {
        title: "Predictive Analytics Impact",
        description: "Predictive maintenance can reduce maintenance costs by 25% and breakdowns by 70%.",
        icon: BarChart3,
      },
      {
        title: "Quality Revolution",
        description: "AI-powered visual inspection detects defects 10x faster than manual inspection.",
        icon: Target,
      },
    ],
  },
  logistics: {
    title: "Logistics & Operations",
    subtitle: "Intelligent Supply Chain",
    description: "Optimize your entire supply chain with AI-powered logistics solutions. From route optimization to warehouse automation, we help you deliver faster, reduce costs, and improve customer satisfaction.",
    icon: Truck,
    color: "text-blue-500",
    bgColor: "bg-blue-500/10",
    heroImage: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1200",
    stats: [
      { value: "25%", label: "Faster Delivery" },
      { value: "40%", label: "Cost Reduction" },
      { value: "98%", label: "On-Time Rate" },
    ],
    challenges: [
      "Optimizing delivery routes and fleet management",
      "Managing warehouse operations efficiently",
      "Accurate demand forecasting and inventory",
      "Last-mile delivery optimization",
      "Real-time visibility across supply chain",
    ],
    solutions: [
      { name: "Route Optimization", description: "AI-powered dynamic routing for fleet efficiency" },
      { name: "Demand Forecasting", description: "ML models for accurate inventory planning" },
      { name: "Warehouse Automation", description: "Robotics and AI for warehouse operations" },
      { name: "Fleet Management", description: "Real-time tracking and predictive maintenance" },
      { name: "Last-Mile Optimization", description: "Intelligent delivery scheduling and routing" },
      { name: "Inventory Management", description: "Smart stock replenishment and allocation" },
      { name: "Shipment Tracking", description: "Real-time visibility and ETA predictions" },
      { name: "Carrier Selection AI", description: "Optimize carrier choice based on cost and performance" },
    ],
    caseStudy: {
      client: "National Distribution Company",
      challenge: "Rising logistics costs and inconsistent delivery times affecting customer satisfaction.",
      solution: "Implemented AI route optimization with real-time fleet tracking and demand forecasting.",
      results: ["32% reduction in fuel costs", "28% improvement in on-time deliveries", "40% better fleet utilization"],
    },
    insights: [
      {
        title: "Autonomous Logistics",
        description: "Autonomous delivery vehicles and drones will handle 25% of last-mile deliveries by 2030.",
        icon: Truck,
      },
      {
        title: "Warehouse Automation",
        description: "AI-powered warehouses achieve 3x faster order fulfillment with 50% fewer errors.",
        icon: Clock,
      },
      {
        title: "Predictive Supply Chain",
        description: "Companies using predictive analytics see 15% reduction in inventory costs.",
        icon: TrendingUp,
      },
    ],
  },
};

function IndustryHeader({ industry }: { industry: typeof industries.healthcare }) {
  const Icon = industry.icon;
  
  return (
    <section className="relative py-20 lg:py-28 overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${industry.heroImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-background via-background/95 to-background/70" />
      
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <Link href="/#solutions">
          <Button variant="ghost" className="mb-8" data-testid="button-back-industries">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Industries
          </Button>
        </Link>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="grid lg:grid-cols-2 gap-12 items-center"
        >
          <div>
            <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full ${industry.bgColor} mb-6`}>
              <Icon className={`w-5 h-5 ${industry.color}`} />
              <span className={`text-sm font-medium ${industry.color}`}>{industry.subtitle}</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              {industry.title}
            </h1>
            <p className="text-lg text-muted-foreground mb-8">
              {industry.description}
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/#contact">
                <Button size="lg" data-testid="button-discuss-project">
                  Discuss Your Project
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
              <Button variant="outline" size="lg" data-testid="button-view-case-study">
                View Case Study
              </Button>
            </div>
          </div>
          
          <div className="grid grid-cols-3 gap-4">
            {industry.stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + index * 0.1, duration: 0.6 }}
              >
                <Card className="p-6 text-center bg-background/80 backdrop-blur-sm" data-testid={`card-stat-${index}`}>
                  <div className={`text-3xl font-bold ${industry.color}`} data-testid={`text-stat-value-${index}`}>{stat.value}</div>
                  <div className="text-sm text-muted-foreground mt-1" data-testid={`text-stat-label-${index}`}>{stat.label}</div>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function ChallengesSection({ industry }: { industry: typeof industries.healthcare }) {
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
          <h2 className="text-3xl font-bold text-foreground mb-4">Industry Challenges</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Common challenges we help {industry.title.toLowerCase()} organizations overcome
          </p>
        </motion.div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {industry.challenges.map((challenge, index) => (
            <motion.div
              key={challenge}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              viewport={{ once: true }}
            >
              <Card className="p-6 h-full" data-testid={`card-challenge-${index}`}>
                <div className="flex items-start gap-4">
                  <div className={`w-8 h-8 rounded-full ${industry.bgColor} flex items-center justify-center flex-shrink-0`}>
                    <span className={`text-sm font-bold ${industry.color}`}>{index + 1}</span>
                  </div>
                  <p className="text-foreground">{challenge}</p>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SolutionsSection({ industry }: { industry: typeof industries.healthcare }) {
  return (
    <section className="py-20 bg-background">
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
            AI-powered solutions tailored for {industry.title.toLowerCase()}
          </p>
        </motion.div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {industry.solutions.map((solution, index) => (
            <motion.div
              key={solution.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05, duration: 0.5 }}
              viewport={{ once: true }}
            >
              <Card className="p-5 h-full hover-elevate" data-testid={`card-solution-${index}`}>
                <div className={`w-10 h-10 rounded-lg ${industry.bgColor} flex items-center justify-center mb-4`}>
                  <Check className={`w-5 h-5 ${industry.color}`} />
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

function CaseStudySection({ industry }: { industry: typeof industries.healthcare }) {
  const Icon = industry.icon;
  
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
          <h2 className="text-3xl font-bold text-foreground mb-4">Case Study</h2>
          <p className="text-muted-foreground">Real results from real clients</p>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <Card className="p-8 lg:p-12">
            <div className="grid lg:grid-cols-3 gap-8">
              <div>
                <div className={`w-12 h-12 rounded-lg ${industry.bgColor} flex items-center justify-center mb-4`}>
                  <Icon className={`w-6 h-6 ${industry.color}`} />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2">{industry.caseStudy.client}</h3>
                <p className="text-sm text-muted-foreground">Client</p>
              </div>
              
              <div className="lg:col-span-2 space-y-6">
                <div>
                  <h4 className="text-sm font-semibold text-primary uppercase tracking-wider mb-2">Challenge</h4>
                  <p className="text-muted-foreground">{industry.caseStudy.challenge}</p>
                </div>
                
                <div>
                  <h4 className="text-sm font-semibold text-primary uppercase tracking-wider mb-2">Solution</h4>
                  <p className="text-muted-foreground">{industry.caseStudy.solution}</p>
                </div>
                
                <div>
                  <h4 className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">Results</h4>
                  <ul className="space-y-2">
                    {industry.caseStudy.results.map((result, index) => (
                      <li key={index} className="flex items-center gap-3">
                        <div className={`w-5 h-5 rounded-full ${industry.bgColor} flex items-center justify-center flex-shrink-0`}>
                          <Check className={`w-3 h-3 ${industry.color}`} />
                        </div>
                        <span className="text-foreground">{result}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}

function InsightsSection({ industry }: { industry: typeof industries.healthcare }) {
  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold text-foreground mb-4">Industry Insights</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Key trends and insights shaping {industry.title.toLowerCase()}
          </p>
        </motion.div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {industry.insights.map((insight, index) => {
            const Icon = insight.icon;
            return (
              <motion.div
                key={insight.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                viewport={{ once: true }}
              >
                <Card className="p-6 h-full" data-testid={`card-insight-${index}`}>
                  <div className={`w-12 h-12 rounded-lg ${industry.bgColor} flex items-center justify-center mb-4`}>
                    <Icon className={`w-6 h-6 ${industry.color}`} />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">{insight.title}</h3>
                  <p className="text-muted-foreground">{insight.description}</p>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function CTASection({ industry }: { industry: typeof industries.healthcare }) {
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
            Ready to Transform Your {industry.title.split(" ")[0]} Operations?
          </h2>
          <p className="text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
            Connect with our industry experts to discuss how AI can drive innovation and efficiency in your organization.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/#contact">
              <Button size="lg" variant="secondary" data-testid="button-contact-us">
                Contact Us
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="border-primary-foreground/30 text-primary-foreground" data-testid="button-schedule-consultation">
              Schedule Consultation
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function IndustryFooter() {
  return (
    <footer className="py-8 bg-foreground text-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-background/60 text-sm">
            2025 vanaaAI technologies. All rights reserved.
          </p>
          <Link href="/">
            <Button variant="ghost" className="text-background/70" data-testid="button-back-home">
              Back to Home
            </Button>
          </Link>
        </div>
      </div>
    </footer>
  );
}

export default function IndustryPage() {
  const { industryId } = useParams<{ industryId: string }>();
  const industry = industries[industryId as keyof typeof industries];
  
  if (!industry) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4">Industry Not Found</h1>
          <Link href="/">
            <Button data-testid="button-go-home">Go Back Home</Button>
          </Link>
        </div>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen bg-background">
      <IndustryHeader industry={industry} />
      <ChallengesSection industry={industry} />
      <SolutionsSection industry={industry} />
      <CaseStudySection industry={industry} />
      <InsightsSection industry={industry} />
      <CTASection industry={industry} />
      <IndustryFooter />
    </div>
  );
}

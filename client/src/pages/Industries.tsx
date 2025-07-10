import { useState, useEffect, useRef } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { 
  Factory, 
  Users, 
  GraduationCap, 
  Scale, 
  Shield, 
  Megaphone, 
  TrendingUp,
  ChevronRight,
  Home,
  BarChart3,
  Target,
  CheckCircle,
  ArrowRight,
  Zap,
  Clock,
  DollarSign,
  Star,
  HelpCircle
} from "lucide-react";

interface Industry {
  id: string;
  name: string;
  tagline: string;
  icon: React.ReactNode;
  description: string;
  keyBenefits: string[];
  useCases: string[];
  roi: string;
  timeToValue: string;
  successMetrics: string[];
  testimonial: {
    quote: string;
    author: string;
    company: string;
    position: string;
  };
  content: {
    title: string;
    description: string;
    keyBenefits: string[];
    automationAreas: string[];
    readinessFactors: string[];
    ctaText: string;
  };
}

const industries: Industry[] = [
  {
    id: "manufacturing",
    name: "Manufacturing",
    tagline: "Smart Factory Revolution",
    icon: <Factory className="h-6 w-6" />,
    description: "Transform your manufacturing operations with AI-powered predictive maintenance, quality control, and supply chain optimization.",
    keyBenefits: [
      "Reduce downtime by up to 50% with predictive maintenance",
      "Improve quality control accuracy by 95%",
      "Optimize supply chain efficiency by 30%",
      "Automate inspection processes with computer vision"
    ],
    useCases: [
      "Predictive Equipment Maintenance",
      "Quality Control Automation",
      "Supply Chain Optimization",
      "Production Planning & Scheduling",
      "Inventory Management"
    ],
    roi: "280%",
    timeToValue: "3-6 months",
    successMetrics: ["50% reduction in unplanned downtime", "30% improvement in OEE", "25% reduction in maintenance costs"],
    testimonial: {
      quote: "AI implementation revolutionized our production line. We've seen a 40% reduction in defects and 35% improvement in efficiency.",
      author: "Sarah Johnson",
      company: "Industrial Solutions Ltd",
      position: "Operations Director"
    },
    content: {
      title: "Manufacturing Revolution",
      description: "Turn your site into an intelligent operation that predicts problems before they happen and optimizes itself in real-time.",
      keyBenefits: ["12.5% material cost savings", "60% reduction in unplanned downtime", "18% faster cycle times"],
      automationAreas: ["Predictive maintenance", "Quality control", "Production optimization"],
      readinessFactors: ["Assess data infrastructure", "Train workforce", "Develop digital twins"],
      ctaText: "Transform Your Manufacturing Operations"
    }
  },
  {
    id: "professional-services",
    name: "Professional Services",
    tagline: "Intelligent Client Delivery",
    icon: <Users className="h-6 w-6" />,
    description: "Enhance client service delivery with AI-powered document processing, time tracking, and project management automation.",
    keyBenefits: [
      "Automate document review and analysis",
      "Improve project delivery timelines by 40%",
      "Enhance client communication with AI chatbots",
      "Streamline billing and time tracking processes"
    ],
    useCases: [
      "Document Processing & Analysis",
      "Client Communication Automation",
      "Project Management & Scheduling",
      "Billing & Time Tracking",
      "Knowledge Management Systems"
    ],
    roi: "220%",
    timeToValue: "2-4 months",
    successMetrics: ["40% faster project delivery", "60% reduction in manual tasks", "25% increase in client satisfaction"],
    testimonial: {
      quote: "Our AI-powered document analysis has transformed how we serve clients. We're delivering results 3x faster than before.",
      author: "Michael Chen",
      company: "Strategic Consulting Group",
      position: "Managing Partner"
    },
    content: {
      title: "Intelligent Client Delivery",
      description: "Automate routine tasks so your team can focus on high-value strategic work that clients actually pay for.",
      keyBenefits: ["77% productivity improvement", "Faster document generation", "24/7 client support"],
      automationAreas: ["Document generation", "Time tracking", "Client communication", "Project management"],
      readinessFactors: ["Develop AI strategy", "Digitize processes", "Automate client onboarding"],
      ctaText: "Enhance Your Service Delivery"
    }
  },
  {
    id: "education",
    name: "Education",
    tagline: "Personalized Learning at Scale",
    icon: <GraduationCap className="h-6 w-6" />,
    description: "Revolutionize education with AI-driven personalized learning, automated grading, and intelligent tutoring systems.",
    keyBenefits: [
      "Personalize learning paths for every student",
      "Automate grading and feedback processes",
      "Identify at-risk students early",
      "Optimize curriculum design with data insights"
    ],
    useCases: [
      "Personalized Learning Platforms",
      "Automated Grading Systems",
      "Intelligent Tutoring Systems",
      "Student Performance Analytics",
      "Curriculum Optimization"
    ],
    roi: "190%",
    timeToValue: "4-8 months",
    successMetrics: ["30% improvement in student outcomes", "50% reduction in grading time", "80% increase in engagement"],
    testimonial: {
      quote: "AI has helped us create truly personalized learning experiences. Student engagement and outcomes have improved dramatically.",
      author: "Dr. Emma Williams",
      company: "Cambridge Academy",
      position: "Head of Innovation"
    },
    content: {
      title: "Personalized Learning Revolution",
      description: "Create adaptive learning environments that respond to each student's unique needs and learning style in real-time.",
      keyBenefits: ["86% of students using AI tools", "50% reduction in grading time", "30% improvement in learning outcomes"],
      automationAreas: ["Personalized content delivery", "Automated assessment", "Student progress tracking", "Curriculum adaptation"],
      readinessFactors: ["Digital learning infrastructure", "Teacher training programs", "Student data privacy protocols"],
      ctaText: "Revolutionize Your Educational Institution"
    }
  },
  {
    id: "legal",
    name: "Legal",
    tagline: "Automated Legal Practice",
    icon: <Scale className="h-6 w-6" />,
    description: "Streamline legal operations with AI-powered contract analysis, legal research, and case management automation.",
    keyBenefits: [
      "Accelerate contract review by 70%",
      "Automate legal research and case analysis",
      "Improve compliance monitoring",
      "Reduce manual document processing time"
    ],
    useCases: [
      "Contract Analysis & Review",
      "Legal Research Automation",
      "Case Management Systems",
      "Compliance Monitoring",
      "Document Generation"
    ],
    roi: "310%",
    timeToValue: "3-5 months",
    successMetrics: ["70% faster contract review", "50% reduction in research time", "90% improvement in compliance"],
    testimonial: {
      quote: "AI contract analysis has transformed our practice. We're handling 3x more contracts with the same team size.",
      author: "James Patterson",
      company: "Patterson & Associates",
      position: "Senior Partner"
    },
    content: {
      title: "Automated Legal Practice",
      description: "Transform legal work from manual document review to intelligent case analysis and strategic counsel.",
      keyBenefits: ["79% of legal professionals using AI", "70% faster contract review", "50% reduction in research time"],
      automationAreas: ["Contract analysis", "Legal research", "Document drafting", "Case management"],
      readinessFactors: ["Client confidentiality protocols", "Legal AI training", "Workflow digitization"],
      ctaText: "Modernize Your Legal Practice"
    }
  },
  {
    id: "compliance",
    name: "Compliance",
    tagline: "AI-Powered Risk Management",
    icon: <Shield className="h-6 w-6" />,
    description: "Enhance compliance monitoring and risk management with AI-driven anomaly detection and automated reporting.",
    keyBenefits: [
      "Automate compliance monitoring and reporting",
      "Detect anomalies and risks in real-time",
      "Streamline audit processes",
      "Reduce regulatory compliance costs by 40%"
    ],
    useCases: [
      "Automated Compliance Monitoring",
      "Risk Assessment & Management",
      "Anomaly Detection Systems",
      "Regulatory Reporting",
      "Audit Trail Management"
    ],
    roi: "250%",
    timeToValue: "2-6 months",
    successMetrics: ["40% reduction in compliance costs", "95% faster risk detection", "60% improvement in audit efficiency"],
    testimonial: {
      quote: "Our AI compliance system has eliminated manual monitoring. We now detect issues before they become problems.",
      author: "Lisa Rodriguez",
      company: "Global Financial Services",
      position: "Chief Compliance Officer"
    },
    content: {
      title: "AI-Powered Risk Management",
      description: "Move from reactive compliance checking to proactive risk prevention with intelligent monitoring systems.",
      keyBenefits: ["62% improvement in compliance efficiency", "Real-time risk detection", "Automated regulatory reporting"],
      automationAreas: ["Compliance monitoring", "Risk assessment", "Regulatory reporting", "Audit preparation"],
      readinessFactors: ["Regulatory framework mapping", "Data governance protocols", "Compliance team training"],
      ctaText: "Strengthen Your Compliance Strategy"
    }
  },
  {
    id: "pr",
    name: "PR & Marketing",
    tagline: "Automated Draft Copywriting",
    icon: <Megaphone className="h-6 w-6" />,
    description: "Transform your PR and marketing efforts with AI-powered content generation, sentiment analysis, and campaign optimization.",
    keyBenefits: [
      "Generate high-quality content drafts in minutes",
      "Analyze sentiment and brand perception",
      "Optimize campaign performance with AI insights",
      "Personalize messaging at scale"
    ],
    useCases: [
      "Content Generation & Copywriting",
      "Sentiment Analysis & Monitoring",
      "Campaign Performance Optimization",
      "Social Media Management",
      "Brand Reputation Management"
    ],
    roi: "200%",
    timeToValue: "1-3 months",
    successMetrics: ["80% faster content creation", "45% improvement in engagement", "35% increase in campaign ROI"],
    testimonial: {
      quote: "AI has revolutionized our content creation process. We're producing 5x more content with better engagement rates.",
      author: "Mark Thompson",
      company: "Creative Communications",
      position: "Creative Director"
    },
    content: {
      title: "Automated Draft Copywriting",
      description: "Scale your content production while maintaining brand voice and quality across all marketing channels.",
      keyBenefits: ["5x faster content creation", "Consistent brand messaging", "Real-time campaign optimization"],
      automationAreas: ["Content generation", "Social media management", "Campaign optimization", "Brand monitoring"],
      readinessFactors: ["Brand voice guidelines", "Content approval workflows", "Performance metrics setup"],
      ctaText: "Amplify Your Marketing Impact"
    }
  },
  {
    id: "b2b-sales",
    name: "B2B Sales",
    tagline: "Intelligent Business Growth",
    icon: <TrendingUp className="h-6 w-6" />,
    description: "Supercharge your B2B sales with AI-powered lead scoring, sales forecasting, and automated customer relationship management.",
    keyBenefits: [
      "Improve lead qualification accuracy by 85%",
      "Increase sales conversion rates by 60%",
      "Automate sales process workflows",
      "Enhance customer relationship management"
    ],
    useCases: [
      "Lead Scoring & Qualification",
      "Sales Forecasting & Analytics",
      "Customer Relationship Management",
      "Sales Process Automation",
      "Competitive Intelligence"
    ],
    roi: "340%",
    timeToValue: "2-4 months",
    successMetrics: ["60% increase in conversion rates", "85% improvement in lead quality", "30% reduction in sales cycle"],
    testimonial: {
      quote: "AI lead scoring has transformed our sales process. We're closing deals 40% faster with higher success rates.",
      author: "David Kim",
      company: "TechSolutions Inc",
      position: "VP of Sales"
    },
    content: {
      title: "Intelligent Business Growth",
      description: "Transform your sales team from reactive order-takers to proactive revenue generators with intelligent insights.",
      keyBenefits: ["89% of B2B businesses investing in AI", "60% increase in conversion rates", "30% shorter sales cycles"],
      automationAreas: ["Lead scoring", "Sales forecasting", "Customer relationship management", "Pipeline optimization"],
      readinessFactors: ["CRM integration", "Sales process standardization", "Team AI training"],
      ctaText: "Accelerate Your Sales Growth"
    }
  }
];

// Custom hook for animated counter with intersection observer
const useAnimatedCounter = (targetValue: number, duration: number = 2000) => {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [isVisible]);

  useEffect(() => {
    if (!isVisible) return;

    const steps = 60;
    const stepTime = duration / steps;
    let currentStep = 0;

    const interval = setInterval(() => {
      currentStep++;
      const progress = currentStep / steps;
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      
      setCount(Math.floor(targetValue * easeOutQuart));

      if (currentStep >= steps) {
        clearInterval(interval);
        setCount(targetValue);
      }
    }, stepTime);

    return () => clearInterval(interval);
  }, [isVisible, targetValue, duration]);

  return { count, ref };
};

const Industries = () => {
  const [selectedIndustry, setSelectedIndustry] = useState<string>("manufacturing");
  const currentIndustry = industries.find(ind => ind.id === selectedIndustry) || industries[0];

  // Individual counter hooks for each statistic
  const manufacturingStats = useAnimatedCounter(90, 2000);
  const professionalStats = useAnimatedCounter(77, 2200);
  const educationStats = useAnimatedCounter(86, 2400);
  const legalStats = useAnimatedCounter(79, 2600);
  const complianceStats = useAnimatedCounter(62, 2800);
  const b2bStats = useAnimatedCounter(89, 3000);

  // SEO Meta Tags and Schema Markup
  useEffect(() => {
    // Update page title and meta description based on selected industry
    const baseTitle = "AI Industry Transformation 2025 | Manufacturing, Legal, Education & More";
    const industrySpecificTitle = `${currentIndustry.name} AI Transformation 2025 | ${currentIndustry.tagline}`;
    document.title = selectedIndustry ? industrySpecificTitle : baseTitle;
    
    // Update meta description based on selected industry
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      const industrySpecificDescription = `Transform your ${currentIndustry.name.toLowerCase()} business with AI. ${currentIndustry.description} Get ${currentIndustry.roi} ROI in ${currentIndustry.timeToValue}.`;
      const baseDescription = 'Discover how AI is transforming 7 key industries in 2025. Get industry-specific insights, readiness assessments, and automation strategies for Manufacturing, Legal, Education, Professional Services, Compliance, PR, and B2B Sales.';
      metaDescription.setAttribute('content', selectedIndustry ? industrySpecificDescription : baseDescription);
    }

    // Add keywords meta tag
    let metaKeywords = document.querySelector('meta[name="keywords"]');
    if (!metaKeywords) {
      metaKeywords = document.createElement('meta');
      metaKeywords.setAttribute('name', 'keywords');
      document.head.appendChild(metaKeywords);
    }
    metaKeywords.setAttribute('content', 'AI transformation, manufacturing AI, legal AI, education AI, professional services AI, compliance AI, PR automation, B2B sales AI, process automation, AI consulting, AI readiness, digital transformation');

    // Add canonical URL
    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', `${window.location.origin}/industries`);

    // Add robots meta tag
    let robotsMeta = document.querySelector('meta[name="robots"]');
    if (!robotsMeta) {
      robotsMeta = document.createElement('meta');
      robotsMeta.setAttribute('name', 'robots');
      document.head.appendChild(robotsMeta);
    }
    robotsMeta.setAttribute('content', 'index, follow');

    // Add structured data (Schema.org)
    const schemaScript = document.createElement('script');
    schemaScript.type = 'application/ld+json';
    schemaScript.innerHTML = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Service",
      "name": "AI Industry Transformation Services",
      "description": "Comprehensive AI transformation services for manufacturing, legal, education, professional services, compliance, PR, and B2B sales industries",
      "provider": {
        "@type": "Organization",
        "name": "3 Peat Limited",
        "description": "AI consultancy specializing in making SMEs AI-Ready"
      },
      "serviceType": "AI Consulting and Digital Transformation",
      "areaServed": "Global",
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "AI Industry Solutions",
        "itemListElement": industries.map(ind => ({
          "@type": "Offer",
          "name": `${ind.name} AI Transformation`,
          "description": ind.description,
          "category": ind.name
        }))
      }
    });
    
    // Remove existing schema script if present
    const existingSchema = document.querySelector('script[type="application/ld+json"]');
    if (existingSchema) {
      existingSchema.remove();
    }
    document.head.appendChild(schemaScript);

    // Cleanup function to remove meta tags when component unmounts
    return () => {
      if (metaKeywords && metaKeywords.parentNode) {
        metaKeywords.parentNode.removeChild(metaKeywords);
      }
      if (canonicalLink && canonicalLink.parentNode) {
        canonicalLink.parentNode.removeChild(canonicalLink);
      }
      if (robotsMeta && robotsMeta.parentNode) {
        robotsMeta.parentNode.removeChild(robotsMeta);
      }
      if (schemaScript && schemaScript.parentNode) {
        schemaScript.parentNode.removeChild(schemaScript);
      }
    };
  }, [selectedIndustry, currentIndustry]);

  return (
    <div className="min-h-screen bg-[#37045e]">
      {/* Page Header */}
      <section className="bg-gradient-to-r from-[#0A2342] to-[#1e3a8a] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav className="flex items-center space-x-2 text-sm mb-8">
            <Link href="/" className="flex items-center hover:text-[#2CA58D] transition-colors">
              <Home className="h-4 w-4 mr-1" />
              Home
            </Link>
            <ChevronRight className="h-4 w-4 text-gray-400" />
            <span className="text-gray-300">Industries</span>
          </nav>

          {/* Header Content */}
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              AI Industry Transformation in 2025
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-4xl mx-auto">
              Discover how AI is revolutionizing your industry and what you need to know to stay competitive.
            </p>
            <div className="flex justify-center">
              <Button 
                size="lg" 
                className="bg-[#2CA58D] hover:bg-[#238a73] text-white px-8 py-4 text-lg"
                asChild
              >
                <Link href="/ai-readiness">
                  Assess Your AI Readiness
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Industry Statistics Section */}
      <section className="py-16 bg-[#F4F6F8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#0A2342] mb-4">
              AI Adoption Across Industries
            </h2>
            <p className="text-lg text-gray-600">
              Real statistics showing AI transformation across key industries
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div ref={manufacturingStats.ref} className="text-center p-6 bg-white/10 backdrop-blur-sm rounded-lg shadow-sm hover:shadow-md transition-shadow border border-white/20">
              <div className="flex justify-center mb-4">
                <Factory className="h-8 w-8 text-[#2CA58D]" />
              </div>
              <div className="text-4xl md:text-5xl font-bold text-[#2CA58D] mb-2">
                {manufacturingStats.count}%
              </div>
              <div className="text-sm md:text-base text-gray-200">
                of manufacturers are prioritizing AI integration
              </div>
            </div>

            <div ref={professionalStats.ref} className="text-center p-6 bg-white/10 backdrop-blur-sm rounded-lg shadow-sm hover:shadow-md transition-shadow border border-white/20">
              <div className="flex justify-center mb-4">
                <Users className="h-8 w-8 text-[#2CA58D]" />
              </div>
              <div className="text-4xl md:text-5xl font-bold text-[#2CA58D] mb-2">
                {professionalStats.count}%
              </div>
              <div className="text-sm md:text-base text-gray-200">
                of professional services firms report improved productivity
              </div>
            </div>

            <div ref={educationStats.ref} className="text-center p-6 bg-white/10 backdrop-blur-sm rounded-lg shadow-sm hover:shadow-md transition-shadow border border-white/20">
              <div className="flex justify-center mb-4">
                <GraduationCap className="h-8 w-8 text-[#2CA58D]" />
              </div>
              <div className="text-4xl md:text-5xl font-bold text-[#2CA58D] mb-2">
                {educationStats.count}%
              </div>
              <div className="text-sm md:text-base text-gray-200">
                of students already use AI tools in learning
              </div>
            </div>

            <div ref={legalStats.ref} className="text-center p-6 bg-white/10 backdrop-blur-sm rounded-lg shadow-sm hover:shadow-md transition-shadow border border-white/20">
              <div className="flex justify-center mb-4">
                <Scale className="h-8 w-8 text-[#2CA58D]" />
              </div>
              <div className="text-4xl md:text-5xl font-bold text-[#2CA58D] mb-2">
                {legalStats.count}%
              </div>
              <div className="text-sm md:text-base text-gray-200">
                of legal professionals now use AI
              </div>
            </div>

            <div ref={complianceStats.ref} className="text-center p-6 bg-white/10 backdrop-blur-sm rounded-lg shadow-sm hover:shadow-md transition-shadow border border-white/20">
              <div className="flex justify-center mb-4">
                <Shield className="h-8 w-8 text-[#2CA58D]" />
              </div>
              <div className="text-4xl md:text-5xl font-bold text-[#2CA58D] mb-2">
                {complianceStats.count}%
              </div>
              <div className="text-sm md:text-base text-gray-200">
                improvement in compliance efficiency
              </div>
            </div>

            <div ref={b2bStats.ref} className="text-center p-6 bg-white/10 backdrop-blur-sm rounded-lg shadow-sm hover:shadow-md transition-shadow border border-white/20">
              <div className="flex justify-center mb-4">
                <TrendingUp className="h-8 w-8 text-[#2CA58D]" />
              </div>
              <div className="text-4xl md:text-5xl font-bold text-[#2CA58D] mb-2">
                {b2bStats.count}%
              </div>
              <div className="text-sm md:text-base text-gray-200">
                of B2B businesses are investing in AI
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Industry Selector */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Select Your Industry
            </h2>
            <p className="text-lg text-gray-200">
              Explore AI solutions tailored to your specific industry needs
            </p>
          </div>

          <Tabs value={selectedIndustry} onValueChange={setSelectedIndustry} className="w-full">
            {/* Industry Selector Tabs */}
            <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 lg:grid-cols-7 h-auto p-2 bg-gray-100 rounded-lg mb-8">
              {industries.map((industry) => (
                <TabsTrigger
                  key={industry.id}
                  value={industry.id}
                  className="flex flex-col items-center p-4 space-y-2 data-[state=active]:bg-[#2CA58D] data-[state=active]:text-white rounded-md transition-all duration-200 hover:bg-gray-200 data-[state=active]:hover:bg-[#238a73]"
                >
                  <div className="text-2xl">{industry.icon}</div>
                  <div className="text-xs font-medium text-center leading-tight">
                    {industry.name}
                  </div>
                </TabsTrigger>
              ))}
            </TabsList>

            {/* Dynamic Industry Content */}
            {industries.map((industry) => (
              <TabsContent key={industry.id} value={industry.id} className="mt-8">
                <div className="space-y-8">
                  {/* Industry Overview */}
                  <div className="text-center">
                    <div className="flex justify-center mb-4">
                      <div className="p-4 bg-[#2CA58D] rounded-full text-white text-4xl">
                        {industry.icon}
                      </div>
                    </div>
                    <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
                      {industry.name}: {industry.tagline}
                    </h3>
                    <p className="text-lg text-gray-200 max-w-4xl mx-auto">
                      {industry.description}
                    </p>
                  </div>

                  {/* Key Metrics */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <Card className="text-center p-6 border-2 border-[#2CA58D]/20">
                      <CardContent className="p-0">
                        <BarChart3 className="h-8 w-8 text-[#2CA58D] mx-auto mb-3" />
                        <div className="text-3xl font-bold text-[#0A2342] mb-2">
                          {industry.roi}
                        </div>
                        <div className="text-sm text-gray-600">Average ROI</div>
                      </CardContent>
                    </Card>
                    <Card className="text-center p-6 border-2 border-[#2CA58D]/20">
                      <CardContent className="p-0">
                        <Clock className="h-8 w-8 text-[#2CA58D] mx-auto mb-3" />
                        <div className="text-3xl font-bold text-[#0A2342] mb-2">
                          {industry.timeToValue}
                        </div>
                        <div className="text-sm text-gray-600">Time to Value</div>
                      </CardContent>
                    </Card>
                    <Card className="text-center p-6 border-2 border-[#2CA58D]/20">
                      <CardContent className="p-0">
                        <Target className="h-8 w-8 text-[#2CA58D] mx-auto mb-3" />
                        <div className="text-3xl font-bold text-[#0A2342] mb-2">
                          {industry.successMetrics.length}
                        </div>
                        <div className="text-sm text-gray-600">Success Metrics</div>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Key Benefits and Use Cases */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <Card className="p-6">
                      <CardHeader className="p-0 mb-4">
                        <CardTitle className="text-xl text-[#0A2342] flex items-center">
                          <CheckCircle className="h-5 w-5 text-[#2CA58D] mr-2" />
                          Key Benefits
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="p-0">
                        <ul className="space-y-3">
                          {industry.keyBenefits.map((benefit, index) => (
                            <li key={index} className="flex items-start">
                              <CheckCircle className="h-5 w-5 text-[#2CA58D] mr-3 mt-0.5 flex-shrink-0" />
                              <span className="text-gray-700">{benefit}</span>
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>

                    <Card className="p-6">
                      <CardHeader className="p-0 mb-4">
                        <CardTitle className="text-xl text-[#0A2342] flex items-center">
                          <Zap className="h-5 w-5 text-[#2CA58D] mr-2" />
                          Use Cases
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="p-0">
                        <div className="space-y-2">
                          {industry.useCases.map((useCase, index) => (
                            <Badge key={index} variant="outline" className="mr-2 mb-2 text-sm">
                              {useCase}
                            </Badge>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Success Metrics */}
                  <Card className="p-6">
                    <CardHeader className="p-0 mb-4">
                      <CardTitle className="text-xl text-[#0A2342] flex items-center">
                        <Star className="h-5 w-5 text-[#2CA58D] mr-2" />
                        Success Metrics
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="p-0">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {industry.successMetrics.map((metric, index) => (
                          <div key={index} className="text-center p-4 bg-[#F4F6F8] rounded-lg">
                            <div className="text-lg font-semibold text-[#0A2342]">
                              {metric}
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Testimonial */}
                  <Card className="p-6 bg-[#F4F6F8]">
                    <CardContent className="p-0">
                      <div className="flex items-start space-x-4">
                        <div className="flex-shrink-0">
                          <div className="w-12 h-12 bg-[#2CA58D] rounded-full flex items-center justify-center">
                            <Users className="h-6 w-6 text-white" />
                          </div>
                        </div>
                        <div className="flex-1">
                          <blockquote className="text-lg text-gray-700 italic mb-4">
                            "{industry.testimonial.quote}"
                          </blockquote>
                          <div className="text-sm">
                            <div className="font-semibold text-[#0A2342]">
                              {industry.testimonial.author}
                            </div>
                            <div className="text-gray-600">
                              {industry.testimonial.position}, {industry.testimonial.company}
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Dynamic Content Section */}
                  <div className="mt-12 space-y-8">
                    <div className="text-center">
                      <h3 className="text-2xl md:text-3xl font-bold text-[#0A2342] mb-4">
                        {industry.content.title}
                      </h3>
                      <p className="text-lg text-gray-600 max-w-4xl mx-auto">
                        {industry.content.description}
                      </p>
                    </div>

                    {/* Key Benefits Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      {industry.content.keyBenefits.map((benefit, index) => (
                        <Card key={index} className="p-6 text-center hover:shadow-lg transition-shadow">
                          <CardContent className="p-0">
                            <div className="text-3xl font-bold text-[#2CA58D] mb-2">
                              {benefit}
                            </div>
                            <div className="text-sm text-gray-600">
                              Key Performance Indicator
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>

                    {/* Automation Areas and Readiness Factors */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                      <Card className="p-6">
                        <CardHeader className="p-0 mb-4">
                          <CardTitle className="text-xl text-[#0A2342] flex items-center">
                            <Zap className="h-5 w-5 text-[#2CA58D] mr-2" />
                            Automation Areas
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="p-0">
                          <ul className="space-y-3">
                            {industry.content.automationAreas.map((area, index) => (
                              <li key={index} className="flex items-start">
                                <CheckCircle className="h-5 w-5 text-[#2CA58D] mr-3 mt-0.5 flex-shrink-0" />
                                <span className="text-gray-700">{area}</span>
                              </li>
                            ))}
                          </ul>
                        </CardContent>
                      </Card>

                      <Card className="p-6">
                        <CardHeader className="p-0 mb-4">
                          <CardTitle className="text-xl text-[#0A2342] flex items-center">
                            <Target className="h-5 w-5 text-[#2CA58D] mr-2" />
                            Readiness Factors
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="p-0">
                          <ul className="space-y-3">
                            {industry.content.readinessFactors.map((factor, index) => (
                              <li key={index} className="flex items-start">
                                <CheckCircle className="h-5 w-5 text-[#2CA58D] mr-3 mt-0.5 flex-shrink-0" />
                                <span className="text-gray-700">{factor}</span>
                              </li>
                            ))}
                          </ul>
                        </CardContent>
                      </Card>
                    </div>

                    {/* Industry-Specific CTA */}
                    <div className="text-center">
                      <Card className="p-8 bg-gradient-to-r from-[#0A2342] to-[#1e3a8a] text-white">
                        <CardContent className="p-0">
                          <h4 className="text-2xl font-bold mb-4">
                            Ready to Get Started?
                          </h4>
                          <p className="text-gray-300 mb-6">
                            Join industry leaders who are already transforming their operations with AI
                          </p>
                          <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Button 
                              size="lg" 
                              className="bg-[#2CA58D] hover:bg-[#238a73] text-white"
                              asChild
                            >
                              <Link href="/ai-readiness">
                                {industry.content.ctaText}
                                <ArrowRight className="ml-2 h-5 w-5" />
                              </Link>
                            </Button>
                            <Button 
                              size="lg" 
                              variant="outline" 
                              className="border-white text-white hover:bg-white hover:text-[#0A2342]"
                              asChild
                            >
                              <Link href="/contact">
                                Schedule Consultation
                                <ArrowRight className="ml-2 h-5 w-5" />
                              </Link>
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </div>
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-[#37045e]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-lg text-gray-200">
              Common questions about AI transformation across industries
            </p>
          </div>

          <div className="space-y-6">
            {[
              {
                question: "How long does AI implementation typically take?",
                answer: "Implementation timelines vary by industry and complexity. Manufacturing and Professional Services typically see results in 3-6 months, while Education and Legal sectors may take 4-8 months due to regulatory considerations. Our phased approach ensures you see value early in the process."
              },
              {
                question: "What's the average ROI for AI implementation?",
                answer: "ROI varies significantly by industry: B2B Sales sees up to 340% ROI, Legal practices achieve 310% ROI, Manufacturing averages 280% ROI, and Compliance operations see 250% ROI. These figures are based on our client implementations over the past 3 years."
              },
              {
                question: "Do I need technical expertise to implement AI?",
                answer: "No technical expertise is required. Our team handles all technical aspects while training your staff on new processes. We provide comprehensive training programs tailored to your industry and ensure smooth adoption across your organization."
              },
              {
                question: "How do you ensure data security and compliance?",
                answer: "We implement industry-specific security protocols. For Legal and Compliance sectors, we ensure attorney-client privilege protection. For Education, we comply with FERPA regulations. For Healthcare-adjacent industries, we follow HIPAA guidelines. All implementations include comprehensive data governance frameworks."
              },
              {
                question: "Can AI work with our existing systems?",
                answer: "Yes, our AI solutions integrate with existing systems including CRM platforms, ERP systems, document management tools, and industry-specific software. We conduct thorough compatibility assessments and provide custom integration solutions when needed."
              },
              {
                question: "What ongoing support do you provide?",
                answer: "We provide 24/7 technical support, regular system optimization, staff training updates, and performance monitoring. Our support includes system maintenance, feature updates, and strategic consultation to ensure your AI systems continue delivering value."
              }
            ].map((faq, index) => (
              <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
                <CardContent className="p-0">
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0 mt-1">
                      <div className="w-8 h-8 bg-[#2CA58D] rounded-full flex items-center justify-center">
                        <HelpCircle className="h-4 w-4 text-white" />
                      </div>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-[#0A2342] mb-2">
                        {faq.question}
                      </h3>
                      <p className="text-gray-600 leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Internal Links to Related Services */}
          <div className="mt-12 text-center">
            <h3 className="text-xl font-semibold text-white mb-6">
              Explore Our Related Services
            </h3>
            <div className="flex flex-wrap justify-center gap-4">
              <Button variant="outline" asChild>
                <Link href="/services">
                  AI Consulting Services
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href="/ai-readiness">
                  AI Readiness Assessment
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href="/ai-roi-calculator">
                  ROI Calculator
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href="/resources">
                  AI Resources & Guides
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-[#0A2342] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Transform Your {currentIndustry.name} Business?
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Join hundreds of companies that have already started their AI transformation journey. 
            Get your personalized AI strategy today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="bg-[#2CA58D] hover:bg-[#238a73] text-white px-8 py-4 text-lg"
              asChild
            >
              <Link href="/ai-readiness">
                Start AI Readiness Assessment
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-white text-white hover:bg-white hover:text-[#0A2342] px-8 py-4 text-lg"
              asChild
            >
              <Link href="/ai-roi-calculator">
                Calculate Your ROI
                <DollarSign className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Industries;
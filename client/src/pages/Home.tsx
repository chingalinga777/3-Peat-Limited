import { Link } from "wouter";
import { Handshake, ServerCog, TrendingUp, CheckCircle, Star, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useState, useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { z } from "zod";
import React from "react";

// Core Services Donut Component
const CoreServicesDonut = () => {
  const [hoveredService, setHoveredService] = useState(null);
  const [hoverTimeoutId, setHoverTimeoutId] = useState(null);
  
  const coreServices = [
    {
      title: "AI Readiness",
      description: "Assess your organization's current state and develop a strategic roadmap for AI implementation.",
    },
    {
      title: "Workflow Automation",
      description: "Streamline your business processes with intelligent automation solutions.",
    },
    {
      title: "AI Audit",
      description: "Evaluate your AI systems for performance, compliance, and optimization opportunities.",
    }
  ];

  const navigateToServices = () => {
    window.location.href = '/services';
  };

  const handleMouseEnter = (index) => {
    if (hoverTimeoutId) {
      clearTimeout(hoverTimeoutId);
      setHoverTimeoutId(null);
    }
    setHoveredService(index);
  };

  const handleMouseLeave = () => {
    const timeoutId = setTimeout(() => {
      setHoveredService(null);
    }, 100); // Small delay to prevent flashing
    setHoverTimeoutId(timeoutId);
  };

  const cyanShades = ['#22d3ee', '#06b6d4', '#0891b2'];

  const donutSegments = coreServices.map((service, index) => {
    const startAngle = (index * 120) - 90;
    const endAngle = ((index + 1) * 120) - 90;
    const largeArcFlag = 120 > 180 ? 1 : 0;
    
    const startAngleRad = (startAngle * Math.PI) / 180;
    const endAngleRad = (endAngle * Math.PI) / 180;
    
    const outerRadius = hoveredService === index ? 160 : 140;
    const innerRadius = 80;
    
    const offsetDistance = hoveredService === index ? 25 : 0;
    const centerAngle = (startAngle + endAngle) / 2;
    const centerAngleRad = (centerAngle * Math.PI) / 180;
    const offsetX = offsetDistance * Math.cos(centerAngleRad);
    const offsetY = offsetDistance * Math.sin(centerAngleRad);
    
    const centerX = 200 + offsetX;
    const centerY = 200 + offsetY;
    
    const x1 = centerX + outerRadius * Math.cos(startAngleRad);
    const y1 = centerY + outerRadius * Math.sin(startAngleRad);
    const x2 = centerX + outerRadius * Math.cos(endAngleRad);
    const y2 = centerY + outerRadius * Math.sin(endAngleRad);
    
    const x3 = centerX + innerRadius * Math.cos(endAngleRad);
    const y3 = centerY + innerRadius * Math.sin(endAngleRad);
    const x4 = centerX + innerRadius * Math.cos(startAngleRad);
    const y4 = centerY + innerRadius * Math.sin(startAngleRad);
    
    const pathData = [
      `M ${x1} ${y1}`,
      `A ${outerRadius} ${outerRadius} 0 ${largeArcFlag} 1 ${x2} ${y2}`,
      `L ${x3} ${y3}`,
      `A ${innerRadius} ${innerRadius} 0 ${largeArcFlag} 0 ${x4} ${y4}`,
      'Z'
    ].join(' ');
    
    return (
      <g key={index}>
        <path
          d={pathData}
          fill={cyanShades[index]}
          stroke="none"
          className="transition-all duration-500 cursor-pointer"
          style={{
            opacity: hoveredService === null || hoveredService === index ? 1 : 0.4,
            filter: hoveredService === index ? 'drop-shadow(0 10px 20px rgba(0,0,0,0.2))' : 'none'
          }}
          onMouseEnter={() => handleMouseEnter(index)}
          onMouseLeave={handleMouseLeave}
          onClick={navigateToServices}
        />
        <path
          d={pathData}
          fill="transparent"
          stroke="transparent"
          strokeWidth="20"
          className="cursor-pointer"
          onMouseEnter={() => handleMouseEnter(index)}
          onMouseLeave={handleMouseLeave}
          onClick={navigateToServices}
        />
      </g>
    );
  });

  return (
    <div className="flex flex-col items-center mb-8 relative min-h-[500px]">
      <div className="relative hidden md:block">
        <svg width="400" height="400" className="overflow-visible">
          {donutSegments}
        </svg>
        

        
        {coreServices.map((service, index) => {
          const angle = (index * 120) + 60 - 90;
          const baseRadius = 220;
          const hoverRadius = 260; // Move further out when hovered
          const radius = hoveredService === index ? hoverRadius : baseRadius;
          const x = 200 + radius * Math.cos((angle * Math.PI) / 180);
          const y = 200 + radius * Math.sin((angle * Math.PI) / 180);
          
          return (
            <div
              key={index}
              className="absolute transform -translate-x-1/2 -translate-y-1/2 text-center cursor-pointer"
              style={{ left: x, top: y }}
              onMouseEnter={() => handleMouseEnter(index)}
              onMouseLeave={handleMouseLeave}
              onClick={navigateToServices}
            >
              <div className={`px-4 py-2 rounded-lg transition-all duration-500 text-lg italic bg-transparent text-white ${
                hoveredService === index 
                  ? 'scale-110 font-bold' 
                  : 'font-semibold'
              }`}>
                {service.title}
              </div>
            </div>
          );
        })}
      </div>
      
      {/* Mobile-friendly service list */}
      <div className="md:hidden w-full max-w-md space-y-4">
        {coreServices.map((service, index) => (
          <div 
            key={index}
            className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20 cursor-pointer hover:bg-white/20 transition-all duration-300"
            onClick={navigateToServices}
          >
            <h3 className="text-lg font-bold text-white italic mb-2">{service.title}</h3>
            <p className="text-sm text-gray-200">{service.description}</p>
          </div>
        ))}
      </div>

    </div>
  );
};

// Proposal form schema
const proposalFormSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Valid email is required"),
  role: z.string().min(2, "Role is required"),
  companyName: z.string().min(2, "Company name is required"),
  companyWebsite: z.string().optional(),
  companySize: z.string().min(1, "Company size is required"),
  annualRevenue: z.string().min(1, "Annual revenue is required"),
  projectBudget: z.string().min(1, "Project budget is required"),
  interestedServices: z.array(z.string()).min(1, "At least one service must be selected")
});

type ProposalFormData = z.infer<typeof proposalFormSchema>;

const Home = () => {
  const [currentPhrase, setCurrentPhrase] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [showTranscript, setShowTranscript] = useState(false);
  const [showProposalForm, setShowProposalForm] = useState(false);
  const [proposalForm, setProposalForm] = useState<ProposalFormData>({
    name: "",
    email: "",
    role: "",
    companyName: "",
    companyWebsite: "",
    companySize: "",
    annualRevenue: "",
    projectBudget: "",
    interestedServices: []
  });
  const [formErrors, setFormErrors] = useState<string[]>([]);
  
  const phrases = ["AI Auditing", "AI Readiness", "Workflow Automation"];
  const { toast } = useToast();

  // Form submission mutation
  const proposalMutation = useMutation({
    mutationFn: async (data: ProposalFormData) => {
      return await apiRequest('/api/proposal-request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
    },
    onSuccess: () => {
      toast({
        title: "Proposal Request Sent!",
        description: "We'll get back to you within 24 hours with a customized proposal."
      });
      setShowProposalForm(false);
      setProposalForm({
        name: "",
        email: "",
        role: "",
        companyName: "",
        companyWebsite: "",
        companySize: "",
        annualRevenue: "",
        projectBudget: "",
        interestedServices: []
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to send proposal request. Please try again.",
        variant: "destructive"
      });
    }
  });

  // Handle service selection toggle
  const toggleService = (service: string) => {
    setProposalForm(prev => ({
      ...prev,
      interestedServices: prev.interestedServices.includes(service)
        ? prev.interestedServices.filter(s => s !== service)
        : [...prev.interestedServices, service]
    }));
  };

  // Handle form submission
  const handleProposalSubmit = () => {
    try {
      proposalFormSchema.parse(proposalForm);
      setFormErrors([]);
      proposalMutation.mutate(proposalForm);
    } catch (error) {
      if (error instanceof z.ZodError) {
        setFormErrors(error.errors.map(e => e.message));
      }
    }
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentPhrase((prev) => (prev + 1) % phrases.length);
        setIsAnimating(false);
      }, 200);
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-[60vh] sm:min-h-[70vh] md:min-h-screen flex items-center from-purple-900 to-purple-800 bg-[#5d1d90]">
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl pt-8 sm:pt-0 mx-auto text-center">
            <h1 className="font-bold text-4xl sm:text-5xl md:text-7xl text-white leading-tight mb-6">
              <em>We are</em>{" "}
              <span className={`text-cyan-400 transition-all duration-300 ease-in-out ${isAnimating ? 'opacity-0 transform scale-95' : 'opacity-100 transform scale-100'}`}>
                {phrases[currentPhrase]}
              </span>
            </h1>
          </div>
        </div>
      </section>
      {/* Core Services Donut Section */}
      <section className="py-20 bg-[#611e97]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-bold text-4xl md:text-5xl mb-6 text-[#ffffff]">
              Our Core Services
            </h2>
            
          </div>
          
          <CoreServicesDonut />
          
          {/* Receive a Proposal Button */}
          <div className="text-center mt-12">
            <Button 
              onClick={() => setShowProposalForm(true)}
              className="bg-[#2CA58D] hover:bg-[#249677] text-white px-8 py-4 text-lg"
            >
              Receive a Proposal
            </Button>
          </div>
        </div>
      </section>
      {/* Services Overview */}
      <section className="py-20 bg-gradient-to-br from-purple-900 to-purple-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div>
              <h2 className="font-bold text-3xl md:text-4xl text-white mb-6">
                Comprehensive AI Readiness Services
              </h2>
              <p className="text-lg text-gray-200 mb-8">
                From initial assessment to full implementation, we guide your journey to becoming AI-ready with services tailored specifically for SMEs.
              </p>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-start space-x-3">
                  <CheckCircle className="text-[#2CA58D] h-6 w-6 mt-1" />
                  <div>
                    <h4 className="font-semibold text-white">AI Readiness Assessment</h4>
                    <p className="text-gray-200">Comprehensive evaluation of your current capabilities and AI potential.</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <CheckCircle className="text-[#2CA58D] h-6 w-6 mt-1" />
                  <div>
                    <h4 className="font-semibold text-white">Strategic Implementation</h4>
                    <p className="text-gray-200">Step-by-step roadmap for integrating AI into your business processes.</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <CheckCircle className="text-[#2CA58D] h-6 w-6 mt-1" />
                  <div>
                    <h4 className="font-semibold text-white">Team Training & Support</h4>
                    <p className="text-gray-200">Ongoing education and support to ensure your team maximizes AI benefits.</p>
                  </div>
                </div>
              </div>
              
              <Link href="/services">
                <Button className="bg-[#2CA58D] text-white px-8 py-4 hover:bg-[#249677]">
                  Explore All Services
                </Button>
              </Link>
            </div>
            
            
          </div>
        </div>
      </section>
      {/* Case Study Section */}
      <section className="py-20 bg-gradient-to-br from-purple-900 to-purple-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-bold text-3xl md:text-4xl text-white mb-4">
              Case Study
            </h2>
            <p className="text-lg text-gray-200">
              Hear how we helped Essential Flavours with an AI Readiness Audit
            </p>
          </div>
          
          <div className="max-w-4xl mx-auto">
            {/* YouTube Video Embed */}
            <div className="bg-black rounded-xl overflow-hidden shadow-2xl mb-8">
              <div className="relative w-full h-0 pb-[56.25%]">
                <iframe
                  className="absolute top-0 left-0 w-full h-full"
                  src="https://www.youtube.com/embed/E1ZQEwjYl9I"
                  title="Essential Flavours AI Readiness Case Study"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                ></iframe>
              </div>
            </div>
            
            {/* Transcript Section */}
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <button
                onClick={() => setShowTranscript(!showTranscript)}
                className="flex items-center justify-between w-full text-left text-white hover:text-gray-200 transition-colors"
                aria-expanded={showTranscript}
                aria-controls="video-transcript"
              >
                <span className="text-lg font-semibold">Transcript</span>
                <div className={`transform transition-transform duration-200 ${showTranscript ? 'rotate-180' : ''}`}>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </button>
              
              {/* SEO-friendly transcript content - always in DOM but visually hidden */}
              <div 
                id="video-transcript"
                className={`mt-4 text-gray-200 leading-relaxed ${showTranscript ? 'block' : 'sr-only'}`}
                aria-hidden={!showTranscript}
              >
                <p className="mb-4">
                  <strong>Speaker:</strong> Welcome to our case study on how 3 Peat Limited helped Essential Flavours transform their business operations through a comprehensive AI Readiness Audit.
                </p>
                <p className="mb-4">
                  Essential Flavours, a leading food manufacturing company, approached us with challenges in their production efficiency and quality control processes. They were losing valuable time on manual inspections and struggling with inventory management across multiple product lines.
                </p>
                <p className="mb-4">
                  Our AI Readiness Audit revealed several key opportunities. First, we identified that their existing data infrastructure could support machine learning models for predictive maintenance. Second, we found that computer vision technology could automate their quality control processes, reducing inspection time by 75%.
                </p>
                <p className="mb-4">
                  The implementation roadmap we developed included three phases: infrastructure assessment, pilot program development, and full-scale deployment. We worked closely with their technical team to ensure seamless integration with their existing systems.
                </p>
                <p className="mb-4">
                  The results were remarkable. Within six months, Essential Flavours saw a 40% improvement in production efficiency, 60% reduction in quality control costs, and 25% decrease in waste. Their team was able to focus on strategic decision-making rather than manual processes.
                </p>
                <p>
                  This case study demonstrates how proper AI readiness assessment can unlock significant value for manufacturing SMEs. If you're ready to explore AI opportunities for your business, contact 3 Peat Limited today.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-purple-900 to-purple-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-bold text-3xl md:text-4xl text-white mb-6">
            Ready to Transform Your Business with AI?
          </h2>
          <p className="text-xl text-gray-200 mb-8 max-w-3xl mx-auto">
            Join the growing number of SMEs that have successfully implemented AI solutions. 
            Let's discuss how we can make your business AI-ready.
          </p>
          <Link href="/contact">
            <Button className="bg-[#2CA58D] text-white px-8 py-4 text-lg hover:bg-[#249677]">
              Start Your AI Journey Today
            </Button>
          </Link>
        </div>
      </section>

      {/* Proposal Form Modal */}
      {showProposalForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setShowProposalForm(false)}
          />
          
          {/* Modal */}
          <div className="relative bg-white rounded-xl shadow-2xl w-full max-w-2xl mx-4 max-h-[90vh] overflow-y-auto">
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b">
              <h2 className="text-2xl font-bold text-gray-900">Tell us where you're at</h2>
              <button
                onClick={() => setShowProposalForm(false)}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            {/* Form Content */}
            <div className="p-6 space-y-6">
              {/* Name and Email Row */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label className="text-gray-700 font-medium">What is your name?</Label>
                  <Input
                    placeholder="Name"
                    value={proposalForm.name}
                    onChange={(e) => setProposalForm({...proposalForm, name: e.target.value})}
                    className="mt-1 border-b border-gray-300 rounded-none border-t-0 border-l-0 border-r-0 focus:border-gray-500 shadow-none px-0"
                  />
                </div>
                <div>
                  <Label className="text-gray-700 font-medium">What is your email?</Label>
                  <Input
                    placeholder="Email"
                    type="email"
                    value={proposalForm.email}
                    onChange={(e) => setProposalForm({...proposalForm, email: e.target.value})}
                    className="mt-1 border-b border-gray-300 rounded-none border-t-0 border-l-0 border-r-0 focus:border-gray-500 shadow-none px-0"
                  />
                </div>
              </div>

              {/* Role */}
              <div>
                <Label className="text-gray-700 font-medium">What is your role in the company?</Label>
                <Input
                  placeholder="Enter role"
                  value={proposalForm.role}
                  onChange={(e) => setProposalForm({...proposalForm, role: e.target.value})}
                  className="mt-1 border-b border-gray-300 rounded-none border-t-0 border-l-0 border-r-0 focus:border-gray-500 shadow-none px-0"
                />
              </div>

              {/* Company Name and Website Row */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label className="text-gray-700 font-medium">Company Name</Label>
                  <Input
                    placeholder="Enter company name"
                    value={proposalForm.companyName}
                    onChange={(e) => setProposalForm({...proposalForm, companyName: e.target.value})}
                    className="mt-1 border-b border-gray-300 rounded-none border-t-0 border-l-0 border-r-0 focus:border-gray-500 shadow-none px-0"
                  />
                </div>
                <div>
                  <Label className="text-gray-700 font-medium">Company Website</Label>
                  <Input
                    placeholder="Enter company website"
                    value={proposalForm.companyWebsite}
                    onChange={(e) => setProposalForm({...proposalForm, companyWebsite: e.target.value})}
                    className="mt-1 border-b border-gray-300 rounded-none border-t-0 border-l-0 border-r-0 focus:border-gray-500 shadow-none px-0"
                  />
                </div>
              </div>

              {/* Company Size and Revenue Row */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label className="text-gray-700 font-medium">Company Size</Label>
                  <Select value={proposalForm.companySize} onValueChange={(value) => setProposalForm({...proposalForm, companySize: value})}>
                    <SelectTrigger className="mt-1 border-b border-gray-300 rounded-none border-t-0 border-l-0 border-r-0 focus:border-gray-500 shadow-none px-0">
                      <SelectValue placeholder="Select company size" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1-10">1-10 employees</SelectItem>
                      <SelectItem value="11-50">11-50 employees</SelectItem>
                      <SelectItem value="51-200">51-200 employees</SelectItem>
                      <SelectItem value="201-500">201-500 employees</SelectItem>
                      <SelectItem value="500+">500+ employees</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label className="text-gray-700 font-medium">Company's Annual Revenue</Label>
                  <Select value={proposalForm.annualRevenue} onValueChange={(value) => setProposalForm({...proposalForm, annualRevenue: value})}>
                    <SelectTrigger className="mt-1 border-b border-gray-300 rounded-none border-t-0 border-l-0 border-r-0 focus:border-gray-500 shadow-none px-0">
                      <SelectValue placeholder="Select revenue range" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="under-1m">Under $1M</SelectItem>
                      <SelectItem value="1m-5m">$1M - $5M</SelectItem>
                      <SelectItem value="5m-10m">$5M - $10M</SelectItem>
                      <SelectItem value="10m-50m">$10M - $50M</SelectItem>
                      <SelectItem value="50m+">$50M+</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Project Budget */}
              <div>
                <Label className="text-gray-700 font-medium">Project budget</Label>
                <Select value={proposalForm.projectBudget} onValueChange={(value) => setProposalForm({...proposalForm, projectBudget: value})}>
                  <SelectTrigger className="mt-1 border-b border-gray-300 rounded-none border-t-0 border-l-0 border-r-0 focus:border-gray-500 shadow-none px-0">
                    <SelectValue placeholder="Select budget range" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="under-10k">Under $10k</SelectItem>
                    <SelectItem value="10k-25k">$10k - $25k</SelectItem>
                    <SelectItem value="25k-50k">$25k - $50k</SelectItem>
                    <SelectItem value="50k-100k">$50k - $100k</SelectItem>
                    <SelectItem value="100k+">$100k+</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Services */}
              <div>
                <Label className="text-gray-700 font-medium">What services are you interested in?</Label>
                <div className="mt-3 space-y-2">
                  {['AI Readiness Assessment', 'Workflow Automation', 'AI Audit', 'Custom AI Development', 'AI Strategy Consulting'].map((service) => (
                    <label key={service} className="flex items-center space-x-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={proposalForm.interestedServices.includes(service)}
                        onChange={() => toggleService(service)}
                        className="w-4 h-4 text-[#2CA58D] border-gray-300 rounded focus:ring-[#2CA58D]"
                      />
                      <span className="text-gray-700">{service}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Error Messages */}
              {formErrors.length > 0 && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                  <ul className="text-red-600 space-y-1">
                    {formErrors.map((error, index) => (
                      <li key={index} className="text-sm">{error}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Submit Button */}
              <div className="flex justify-end pt-4">
                <Button
                  onClick={handleProposalSubmit}
                  disabled={proposalMutation.isPending}
                  className="bg-[#2CA58D] hover:bg-[#249677] text-white px-8 py-3"
                >
                  {proposalMutation.isPending ? "Sending..." : "Send Proposal Request"}
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;

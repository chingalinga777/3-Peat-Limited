import { Link } from "wouter";
import { ArrowRight, CheckCircle, Zap, Bot, Target, X } from "lucide-react";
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

const Services = () => {
  const [showProposalForm, setShowProposalForm] = useState(false);
  
  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);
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
  const { toast } = useToast();

  // Form submission mutation
  const proposalMutation = useMutation({
    mutationFn: async (data: ProposalFormData) => {
      return await apiRequest('POST', '/api/proposal-request', data);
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

  const coreServices = [
    {
      title: "AI Readiness",
      description: "What is it? 3 Peat will assess your organization's current state of operations and develop a strategic roadmap for AI implementation, only for parts where it is deemed necessary",
      features: [
        "Comprehensive AI maturity assessment",
        "Strategic roadmap development",
        "Team training and change management",
        "Technology infrastructure evaluation"
      ],
      icon: CheckCircle
    },
    {
      title: "Workflow Automation",
      description: "Workflow Automation projects investigate specific processes as requested by the client. Through 3 Peat's consulting service, automated solutions to the problem are presented.",
      features: [
        "Process analysis and optimization",
        "Custom automation development",
        "Integration with existing systems",
        "Performance monitoring and reporting"
      ],
      icon: Zap
    },
    {
      title: "AI Education",
      description: "3 Peat provides comprehensive AI educational content, from one on one C-suite consults to company wide training sessions",
      features: [
        "AI system performance analysis",
        "Risk assessment and mitigation",
        "Compliance and governance review",
        "Optimization recommendations"
      ],
      icon: Target
    }
  ];

  // Scroll to service section
  const scrollToService = (serviceIndex: number) => {
    const element = document.getElementById(`service-${serviceIndex}`);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#37045e]">
      <div className="container mx-auto px-4 py-20">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-white mb-4">Our Services</h1>
          <p className="text-xl text-gray-200 max-w-3xl mx-auto">3 Peat provides comprehensive AI solutions to transform your business operations and drive growth</p>
        </div>

        {/* What We Are / What We Are Not Section */}
        <div className="max-w-6xl mx-auto mb-16">
          <div className="grid md:grid-cols-2 gap-12">
            {/* What We Are */}
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 border border-white/20">
              <h2 className="text-2xl font-bold text-white mb-6">What We Are</h2>
              <ul className="space-y-4">
                <li className="flex items-start text-gray-200">
                  <div className="w-2 h-2 bg-[#2CA58D] rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  Real consultants with over 30 years of corporate experience
                </li>
                <li className="flex items-start text-gray-200">
                  <div className="w-2 h-2 bg-[#2CA58D] rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  Problem solvers who utilise AI technologies to help with real world challenges
                </li>
                <li className="flex items-start text-gray-200">
                  <div className="w-2 h-2 bg-[#2CA58D] rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  Business owners; we've faced the same issues as other SMEs and help others navigate the way forward
                </li>
              </ul>
            </div>

            {/* What We Are Not */}
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 border border-white/20">
              <h2 className="text-2xl font-bold text-white mb-6">What We Are Not</h2>
              <ul className="space-y-4">
                <li className="flex items-start text-gray-200">
                  <div className="w-2 h-2 bg-red-400 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  Not Software Developers: Our consultants view your organisation's issues from a business lense
                </li>
                <li className="flex items-start text-gray-200">
                  <div className="w-2 h-2 bg-red-400 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  Not affiliated to any AI tech stacks, we just focus on providing the best solutions for your business
                </li>
                <li className="flex items-start text-gray-200">
                  <div className="w-2 h-2 bg-red-400 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  Not Pie in the Sky consultants: Our engagements deliver immediate implementable actions
                </li>
              </ul>
            </div>
          </div>
        </div>

        

        {/* Mobile-friendly service navigation */}
        <div className="md:hidden flex flex-col items-center mb-16 space-y-4">
          <h2 className="text-2xl font-bold text-white mb-6">Our Core Services</h2>
          <div className="w-full max-w-md space-y-4">
            {coreServices.map((service, index) => (
              <div 
                key={index}
                className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20 cursor-pointer hover:bg-white/20 transition-all duration-300"
                onClick={() => scrollToService(index)}
              >
                <h3 className="text-lg font-bold text-white italic mb-2">{service.title}</h3>
                <p className="text-sm text-gray-200">{service.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Detailed Service Sections */}
        <div className="space-y-16 mt-20">
          {coreServices.map((service, index) => (
            <div key={index} id={`service-${index}`} className="bg-white/10 backdrop-blur-sm rounded-xl p-8">
              <div className="max-w-4xl mx-auto">
                <h2 className="text-3xl font-bold text-white mb-6">{service.title}</h2>
                <p className="text-xl text-gray-200 mb-8">{service.description}</p>
                
                {index === 0 ? (
                  // Timeline for AI Readiness service
                  <div>
                    <h3 className="text-2xl font-semibold text-white mb-8 text-center">Typical AI Readiness Consult</h3>
                    <div className="relative max-w-3xl mx-auto">
                      {/* Timeline line */}
                      <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-[#2ca58d]"></div>
                      
                      <div className="space-y-12">
                        {/* Stage 1 */}
                        <div className="relative flex items-start">
                          <div className="flex-shrink-0 w-16 h-16 bg-[#2ca58d] rounded-full flex items-center justify-center text-white font-bold text-xl">
                            1
                          </div>
                          <div className="ml-6 flex-1">
                            <h4 className="text-xl font-semibold text-white mb-2">Scoping and stakeholder interviews</h4>
                            <p className="text-[#2ca58d] font-medium mb-2">2-5 days</p>
                            <p className="text-gray-200">Initial assessment of your business needs, stakeholder alignment, and project scope definition.</p>
                          </div>
                        </div>
                        
                        {/* Stage 2 */}
                        <div className="relative flex items-start">
                          <div className="flex-shrink-0 w-16 h-16 bg-[#2ca58d] rounded-full flex items-center justify-center text-white font-bold text-xl">
                            2
                          </div>
                          <div className="ml-6 flex-1">
                            <h4 className="text-xl font-semibold text-white mb-2">Database and Systems Analysis</h4>
                            <p className="text-[#2ca58d] font-medium mb-2">4-7 days</p>
                            <p className="text-gray-200">Comprehensive evaluation of your current technology infrastructure and data readiness for AI implementation.</p>
                          </div>
                        </div>
                        
                        {/* Stage 3 */}
                        <div className="relative flex items-start">
                          <div className="flex-shrink-0 w-16 h-16 bg-[#2ca58d] rounded-full flex items-center justify-center text-white font-bold text-xl">
                            3
                          </div>
                          <div className="ml-6 flex-1">
                            <h4 className="text-xl font-semibold text-white mb-2">Strategic Roadmap and Team Training</h4>
                            <p className="text-[#2ca58d] font-medium mb-2">1-5 days</p>
                            <p className="text-gray-200">Delivery of actionable AI implementation roadmap with team training and change management support.</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : index === 1 ? (
                  // Timeline for Workflow Automation service
                  <div>
                    <h3 className="text-2xl font-semibold text-white mb-8 text-center">Typical Workflow Automation Consult</h3>
                    <div className="relative max-w-3xl mx-auto">
                      {/* Timeline line */}
                      <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-[#2ca58d]"></div>
                      
                      <div className="space-y-12">
                        {/* Stage 1 */}
                        <div className="relative flex items-start">
                          <div className="flex-shrink-0 w-16 h-16 bg-[#2ca58d] rounded-full flex items-center justify-center text-white font-bold text-xl">
                            1
                          </div>
                          <div className="ml-6 flex-1">
                            <h4 className="text-xl font-semibold text-white mb-2">Scoping and stakeholder interviews</h4>
                            <p className="text-[#2ca58d] font-medium mb-2">1-3 days</p>
                            <p className="text-gray-200">Initial assessment of your workflow processes and stakeholder alignment for automation opportunities.</p>
                          </div>
                        </div>
                        
                        {/* Stage 2 */}
                        <div className="relative flex items-start">
                          <div className="flex-shrink-0 w-16 h-16 bg-[#2ca58d] rounded-full flex items-center justify-center text-white font-bold text-xl">
                            2
                          </div>
                          <div className="ml-6 flex-1">
                            <h4 className="text-xl font-semibold text-white mb-2">Database and Systems Analysis</h4>
                            <p className="text-[#2ca58d] font-medium mb-2">2-4 days</p>
                            <p className="text-gray-200">Comprehensive evaluation of your current systems and data flow for automation readiness.</p>
                          </div>
                        </div>
                        
                        {/* Stage 3 */}
                        <div className="relative flex items-start">
                          <div className="flex-shrink-0 w-16 h-16 bg-[#2ca58d] rounded-full flex items-center justify-center text-white font-bold text-xl">
                            3
                          </div>
                          <div className="ml-6 flex-1">
                            <h4 className="text-xl font-semibold text-white mb-2">Workflow Automation Development</h4>
                            <p className="text-[#2ca58d] font-medium mb-2">2-5 days, off-site</p>
                            <p className="text-gray-200">Custom automation solution development tailored to your specific workflow requirements.</p>
                          </div>
                        </div>
                        
                        {/* Stage 4 */}
                        <div className="relative flex items-start">
                          <div className="flex-shrink-0 w-16 h-16 bg-[#2ca58d] rounded-full flex items-center justify-center text-white font-bold text-xl">
                            4
                          </div>
                          <div className="ml-6 flex-1">
                            <h4 className="text-xl font-semibold text-white mb-2">On-site testing with client</h4>
                            <p className="text-[#2ca58d] font-medium mb-2">1-2 days</p>
                            <p className="text-gray-200">Implementation and testing of automation solutions with your team in your environment.</p>
                          </div>
                        </div>
                        
                        {/* Stage 5 */}
                        <div className="relative flex items-start">
                          <div className="flex-shrink-0 w-16 h-16 bg-[#2ca58d] rounded-full flex items-center justify-center text-white font-bold text-xl">
                            5
                          </div>
                          <div className="ml-6 flex-1">
                            <h4 className="text-xl font-semibold text-white mb-2">Final Delivery</h4>
                            <p className="text-gray-200">Complete handover with documentation, training, and ongoing support setup.</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  // Types of Seminars diagram for AI Education service
                  <div>
                    <h3 className="text-2xl font-semibold text-white mb-8 text-center">Types of Seminars</h3>
                    <div className="max-w-4xl mx-auto">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Seminar Types */}
                        <div className="bg-white/5 rounded-lg p-6 border border-white/10">
                          <div className="flex items-center mb-4">
                            <div className="w-3 h-3 bg-[#2ca58d] rounded-full mr-3"></div>
                            <h4 className="text-lg font-semibold text-white">Senior Management briefing sessions</h4>
                          </div>
                          <p className="text-gray-200 text-sm">Executive-level presentations focused on AI strategy and business impact.</p>
                        </div>
                        
                        <div className="bg-white/5 rounded-lg p-6 border border-white/10">
                          <div className="flex items-center mb-4">
                            <div className="w-3 h-3 bg-[#2ca58d] rounded-full mr-3"></div>
                            <h4 className="text-lg font-semibold text-white">Fireside chats</h4>
                          </div>
                          <p className="text-gray-200 text-sm">Informal, conversational sessions for open discussion and Q&A.</p>
                        </div>
                        
                        <div className="bg-white/5 rounded-lg p-6 border border-white/10">
                          <div className="flex items-center mb-4">
                            <div className="w-3 h-3 bg-[#2ca58d] rounded-full mr-3"></div>
                            <h4 className="text-lg font-semibold text-white">One to One consults</h4>
                          </div>
                          <p className="text-gray-200 text-sm">Personalized consultations tailored to individual leadership needs.</p>
                        </div>
                        
                        <div className="bg-white/5 rounded-lg p-6 border border-white/10">
                          <div className="flex items-center mb-4">
                            <div className="w-3 h-3 bg-[#2ca58d] rounded-full mr-3"></div>
                            <h4 className="text-lg font-semibold text-white">Company wide virtual presentations</h4>
                          </div>
                          <p className="text-gray-200 text-sm">Large-scale presentations delivered to entire organizations remotely.</p>
                        </div>
                      </div>
                      
                      {/* Duration Options */}
                      <div className="mt-8 bg-white/5 rounded-lg p-6 border border-white/10">
                        <h4 className="text-lg font-semibold text-white mb-4 text-center">Program Duration Options</h4>
                        <div className="flex flex-wrap justify-center gap-4">
                          <div className="bg-[#2ca58d] text-white px-4 py-2 rounded-full text-sm font-medium">
                            1 hour programs
                          </div>
                          <div className="bg-[#2ca58d] text-white px-4 py-2 rounded-full text-sm font-medium">
                            Half-day programs
                          </div>
                          <div className="bg-[#2ca58d] text-white px-4 py-2 rounded-full text-sm font-medium">
                            Full day programs
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
                
                <div className="mt-8 text-center px-4">
                  <Button 
                    className="bg-[#2CA58D] text-white hover:bg-[#249677] text-sm sm:text-lg px-4 sm:px-8 py-3 w-full sm:w-auto whitespace-normal leading-tight min-h-[48px]"
                    onClick={() => setShowProposalForm(true)}
                  >
                    <span className="block">Learn More About {service.title}</span>
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to Transform Your Business?</h2>
          <p className="text-xl text-gray-200 mb-8">
            Let's discuss how our AI solutions can help you achieve your goals
          </p>
          <Button 
            className="bg-[#2CA58D] text-white hover:bg-[#249677] text-lg px-8 py-3"
            onClick={() => setShowProposalForm(true)}
          >
            Get Started Today
          </Button>
        </div>

        {/* Proposal Form Modal */}
        {showProposalForm && (
          <div className="fixed inset-0 z-50 flex items-center justify-center">
            {/* Backdrop */}
            <div 
              className="absolute inset-0 bg-black/50 backdrop-blur-sm"
              onClick={() => setShowProposalForm(false)}
            />
            
            {/* Modal */}
            <div className="relative bg-white rounded-xl shadow-2xl w-[90%] max-w-2xl mx-4 max-h-[90vh] overflow-y-auto">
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
                      <SelectTrigger className="mt-1 border-b border-gray-300 rounded-none border-t-0 border-l-0 border-r-0 focus:border-gray-500 shadow-none px-0 text-black">
                        <SelectValue placeholder="Select company size" />
                      </SelectTrigger>
                      <SelectContent className="text-black">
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
                      <SelectTrigger className="mt-1 border-b border-gray-300 rounded-none border-t-0 border-l-0 border-r-0 focus:border-gray-500 shadow-none px-0 text-black">
                        <SelectValue placeholder="Select revenue range" />
                      </SelectTrigger>
                      <SelectContent className="text-black">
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
                    {['AI Readiness Assessment', 'Workflow Automation', 'AI Education', 'Custom AI Development', 'AI Strategy Consulting'].map((service) => (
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
    </div>
  );
};

export default Services;
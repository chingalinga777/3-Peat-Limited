import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Calculator, TrendingUp, Clock, DollarSign, Target, BarChart3, ArrowRight, CheckCircle } from "lucide-react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { z } from "zod";

// Define the calculation data structure
interface CalculationInputs {
  industry: string;
  processName: string;
  timePerProcess: number;
  frequency: string;
  employeesInvolved: number;
  averageHourlyWage: number;
  currentErrorRate: number;
  implementationCost: number;
  maintenanceCost: number;
  automationLevel: number;
  errorReduction: number;
  speedImprovement: number;
}

interface CalculationResults {
  roiPercentage: number;
  paybackPeriodMonths: number;
  totalAnnualSavings: number;
  threeYearNetBenefit: number;
  hoursSavedPerWeek: number;
  processSpeedImprovement: number;
  employeeProductivityIncrease: number;
  industryBenchmark: string;
}

interface LeadCaptureData {
  name: string;
  company: string;
  email: string;
}

// Lead capture schema
const leadCaptureSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  company: z.string().min(2, "Company name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address")
});

const AIROICalculator = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [calculationInputs, setCalculationInputs] = useState<CalculationInputs>({
    industry: "",
    processName: "",
    timePerProcess: 0,
    frequency: "",
    employeesInvolved: 1,
    averageHourlyWage: 25,
    currentErrorRate: 0,
    implementationCost: 0,
    maintenanceCost: 0,
    automationLevel: 0,
    errorReduction: 0,
    speedImprovement: 0
  });
  const [leadData, setLeadData] = useState<LeadCaptureData>({
    name: "",
    company: "",
    email: ""
  });
  const [calculationResults, setCalculationResults] = useState<CalculationResults | null>(null);
  const [errors, setErrors] = useState<string[]>([]);
  
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Industry benchmarks
  const industryBenchmarks = {
    "Manufacturing": "150-300%",
    "Financial Services": "200-400%",
    "Healthcare": "100-250%",
    "Retail": "120-280%",
    "Professional Services": "180-320%",
    "Technology": "200-350%",
    "Other": "150-300%"
  };

  // Calculate ROI
  const calculateROI = (inputs: CalculationInputs): CalculationResults => {
    // Frequency conversion
    const frequencyMultipliers = {
      "Daily": 260,
      "Weekly": 52,
      "Monthly": 12,
      "Quarterly": 4
    };
    
    const frequencyMultiplier = frequencyMultipliers[inputs.frequency as keyof typeof frequencyMultipliers] || 1;
    
    // Current costs
    const annualProcessExecutions = frequencyMultiplier;
    const currentAnnualHours = inputs.timePerProcess * annualProcessExecutions * inputs.employeesInvolved;
    const currentAnnualLaborCost = currentAnnualHours * inputs.averageHourlyWage;
    
    // Post-AI costs
    const totalAIInvestment = inputs.implementationCost + inputs.maintenanceCost;
    const annualHoursAfterAI = currentAnnualHours * (1 - (inputs.automationLevel / 100));
    const postAILaborCost = annualHoursAfterAI * inputs.averageHourlyWage;
    const annualLaborSavings = currentAnnualLaborCost - postAILaborCost;
    
    // ROI metrics
    const roiPercentage = totalAIInvestment > 0 ? (annualLaborSavings / totalAIInvestment) * 100 : 0;
    const paybackPeriodMonths = annualLaborSavings > 0 ? (totalAIInvestment / annualLaborSavings) * 12 : 0;
    const threeYearNetBenefit = (annualLaborSavings * 3) - totalAIInvestment;
    
    // Operational metrics
    const hoursSavedPerWeek = (currentAnnualHours - annualHoursAfterAI) / 52;
    const employeeProductivityIncrease = annualHoursAfterAI > 0 ? ((currentAnnualHours / annualHoursAfterAI) - 1) * 100 : 0;
    
    return {
      roiPercentage: Math.round(roiPercentage),
      paybackPeriodMonths: Math.round(paybackPeriodMonths * 10) / 10,
      totalAnnualSavings: Math.round(annualLaborSavings),
      threeYearNetBenefit: Math.round(threeYearNetBenefit),
      hoursSavedPerWeek: Math.round(hoursSavedPerWeek * 10) / 10,
      processSpeedImprovement: inputs.speedImprovement,
      employeeProductivityIncrease: Math.round(employeeProductivityIncrease),
      industryBenchmark: industryBenchmarks[inputs.industry as keyof typeof industryBenchmarks] || "150-300%"
    };
  };

  // Validate current step
  const validateCurrentStep = (): boolean => {
    const newErrors: string[] = [];
    
    switch (currentStep) {
      case 1:
        if (!calculationInputs.industry) newErrors.push("Please select an industry");
        if (!calculationInputs.processName.trim()) newErrors.push("Please enter a process name");
        break;
      case 2:
        if (calculationInputs.timePerProcess <= 0) newErrors.push("Time per process must be greater than 0");
        if (!calculationInputs.frequency) newErrors.push("Please select a frequency");
        if (calculationInputs.employeesInvolved <= 0) newErrors.push("Number of employees must be greater than 0");
        if (calculationInputs.averageHourlyWage <= 0) newErrors.push("Average hourly wage must be greater than 0");
        break;
      case 3:
        if (calculationInputs.implementationCost <= 0) newErrors.push("Implementation cost must be greater than 0");
        if (calculationInputs.maintenanceCost < 0) newErrors.push("Maintenance cost cannot be negative");
        break;
      case 4:
        if (!leadData.name.trim()) newErrors.push("Please enter your name");
        if (!leadData.company.trim()) newErrors.push("Please enter your company name");
        if (!leadData.email.trim()) newErrors.push("Please enter your email");
        
        try {
          leadCaptureSchema.parse(leadData);
        } catch (error) {
          if (error instanceof z.ZodError) {
            newErrors.push(...error.errors.map(e => e.message));
          }
        }
        break;
    }
    
    setErrors(newErrors);
    return newErrors.length === 0;
  };

  // Handle next step
  const handleNextStep = () => {
    if (validateCurrentStep()) {
      if (currentStep === 4) {
        // Calculate results and show them
        const results = calculateROI(calculationInputs);
        setCalculationResults(results);
        setCurrentStep(5);
      } else {
        setCurrentStep(currentStep + 1);
      }
    }
  };

  // Handle previous step
  const handlePreviousStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
      setErrors([]);
    }
  };

  const progress = ((currentStep + 1) / 6) * 100;

  const steps = [
    {
      title: "Welcome",
      description: "Calculate the ROI of Your AI Investment"
    },
    {
      title: "Company Profile",
      description: "Tell us about your business"
    },
    {
      title: "Current Process",
      description: "Analyze your existing workflow"
    },
    {
      title: "AI Investment",
      description: "Estimate costs and improvements"
    },
    {
      title: "Contact Details",
      description: "Get your personalized results"
    },
    {
      title: "Results",
      description: "Your ROI analysis"
    }
  ];

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0
    }).format(amount);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 to-purple-800">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-900 to-purple-800 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Calculator className="mx-auto h-16 w-16 text-[#2CA58D] mb-6" />
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            AI ROI Calculator
          </h1>
          <p className="text-xl text-gray-200 max-w-2xl mx-auto">
            Calculate the return on investment for your AI implementation and discover the potential savings for your business
          </p>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="bg-white/10 backdrop-blur-sm">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm text-white">Step {currentStep + 1} of 6</span>
            <span className="text-sm text-white">{Math.round(progress)}% Complete</span>
          </div>
          <Progress value={progress} className="h-2" />
          <div className="mt-2 text-center">
            <h3 className="text-lg font-semibold text-white">{steps[currentStep].title}</h3>
            <p className="text-sm text-gray-200">{steps[currentStep].description}</p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Card className="bg-white/10 backdrop-blur-sm border-white/20">
          <CardContent className="p-8">
            {/* Step 0: Welcome */}
            {currentStep === 0 && (
              <div className="text-center">
                <TrendingUp className="mx-auto h-16 w-16 text-[#2CA58D] mb-6" />
                <h2 className="text-3xl font-bold text-white mb-4">
                  Calculate the ROI of Your AI Investment
                </h2>
                <p className="text-lg text-gray-200 mb-8 max-w-2xl mx-auto">
                  Answer a few questions about your business process to see the potential savings and efficiency gains from AI automation.
                </p>
                <Button 
                  onClick={() => setCurrentStep(1)}
                  className="bg-[#2CA58D] hover:bg-[#249677] text-white px-8 py-4 text-lg"
                >
                  Start Calculation
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </div>
            )}

            {/* Step 1: Company & Process Profile */}
            {currentStep === 1 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold text-white mb-6">Company & Process Profile</h2>
                  
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="industry" className="text-white">Industry Sector</Label>
                      <Select value={calculationInputs.industry} onValueChange={(value) => 
                        setCalculationInputs({...calculationInputs, industry: value})
                      }>
                        <SelectTrigger className="bg-white/10 border-white/20 text-white [&>span]:text-white">
                          <SelectValue placeholder="Select your industry" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Manufacturing">Manufacturing</SelectItem>
                          <SelectItem value="Financial Services">Financial Services</SelectItem>
                          <SelectItem value="Healthcare">Healthcare</SelectItem>
                          <SelectItem value="Retail">Retail</SelectItem>
                          <SelectItem value="Professional Services">Professional Services</SelectItem>
                          <SelectItem value="Technology">Technology</SelectItem>
                          <SelectItem value="Other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label htmlFor="processName" className="text-white">Process to Analyze</Label>
                      <Input
                        id="processName"
                        placeholder="e.g., Invoice Processing, Customer Support Tickets, Data Entry"
                        value={calculationInputs.processName}
                        onChange={(e) => setCalculationInputs({...calculationInputs, processName: e.target.value})}
                        className="bg-white/10 border-white/20 text-white placeholder:text-white/80"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Current Process Analysis */}
            {currentStep === 2 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold text-white mb-6">Current Process Analysis</h2>
                  
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="timePerProcess" className="text-white">Time per Process (Hours)</Label>
                      <Input
                        id="timePerProcess"
                        type="number"
                        step="0.1"
                        min="0"
                        value={calculationInputs.timePerProcess}
                        onChange={(e) => setCalculationInputs({...calculationInputs, timePerProcess: parseFloat(e.target.value) || 0})}
                        className="bg-white/10 border-white/20 text-white"
                      />
                    </div>

                    <div>
                      <Label htmlFor="frequency" className="text-white">Frequency of Execution</Label>
                      <Select value={calculationInputs.frequency} onValueChange={(value) => 
                        setCalculationInputs({...calculationInputs, frequency: value})
                      }>
                        <SelectTrigger className="bg-white/10 border-white/20 text-white [&>span]:text-white">
                          <SelectValue placeholder="Select frequency" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Daily">Daily</SelectItem>
                          <SelectItem value="Weekly">Weekly</SelectItem>
                          <SelectItem value="Monthly">Monthly</SelectItem>
                          <SelectItem value="Quarterly">Quarterly</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label htmlFor="employeesInvolved" className="text-white">Number of Employees Involved</Label>
                      <Input
                        id="employeesInvolved"
                        type="number"
                        min="1"
                        value={calculationInputs.employeesInvolved}
                        onChange={(e) => setCalculationInputs({...calculationInputs, employeesInvolved: parseInt(e.target.value) || 1})}
                        className="bg-white/10 border-white/20 text-white"
                      />
                    </div>

                    <div>
                      <Label htmlFor="averageHourlyWage" className="text-white">Average Hourly Wage ($)</Label>
                      <Input
                        id="averageHourlyWage"
                        type="number"
                        min="0"
                        value={calculationInputs.averageHourlyWage}
                        onChange={(e) => setCalculationInputs({...calculationInputs, averageHourlyWage: parseFloat(e.target.value) || 0})}
                        className="bg-white/10 border-white/20 text-white"
                      />
                    </div>

                    <div>
                      <Label className="text-white">Current Error Rate: {calculationInputs.currentErrorRate}%</Label>
                      <Slider
                        value={[calculationInputs.currentErrorRate]}
                        onValueChange={(value) => setCalculationInputs({...calculationInputs, currentErrorRate: value[0]})}
                        max={50}
                        step={1}
                        className="mt-2"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Investment & AI Solution */}
            {currentStep === 3 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold text-white mb-6">Investment & AI Solution</h2>
                  
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="implementationCost" className="text-white">Estimated AI Implementation Cost ($)</Label>
                      <Input
                        id="implementationCost"
                        type="number"
                        min="0"
                        value={calculationInputs.implementationCost}
                        onChange={(e) => setCalculationInputs({...calculationInputs, implementationCost: parseFloat(e.target.value) || 0})}
                        className="bg-white/10 border-white/20 text-white"
                      />
                    </div>

                    <div>
                      <Label htmlFor="maintenanceCost" className="text-white">Annual AI Maintenance Cost ($)</Label>
                      <Input
                        id="maintenanceCost"
                        type="number"
                        min="0"
                        value={calculationInputs.maintenanceCost}
                        onChange={(e) => setCalculationInputs({...calculationInputs, maintenanceCost: parseFloat(e.target.value) || 0})}
                        className="bg-white/10 border-white/20 text-white"
                      />
                    </div>

                    <div>
                      <Label className="text-white">Expected Automation Level: {calculationInputs.automationLevel}%</Label>
                      <Slider
                        value={[calculationInputs.automationLevel]}
                        onValueChange={(value) => setCalculationInputs({...calculationInputs, automationLevel: value[0]})}
                        max={100}
                        step={5}
                        className="mt-2"
                      />
                    </div>

                    <div>
                      <Label className="text-white">Expected Error Reduction: {calculationInputs.errorReduction}%</Label>
                      <Slider
                        value={[calculationInputs.errorReduction]}
                        onValueChange={(value) => setCalculationInputs({...calculationInputs, errorReduction: value[0]})}
                        max={100}
                        step={5}
                        className="mt-2"
                      />
                    </div>

                    <div>
                      <Label className="text-white">Expected Speed Improvement: {calculationInputs.speedImprovement}%</Label>
                      <Slider
                        value={[calculationInputs.speedImprovement]}
                        onValueChange={(value) => setCalculationInputs({...calculationInputs, speedImprovement: value[0]})}
                        max={500}
                        step={10}
                        className="mt-2"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 4: Lead Capture */}
            {currentStep === 4 && (
              <div className="space-y-6">
                <div className="text-center mb-6">
                  <Target className="mx-auto h-16 w-16 text-[#2CA58D] mb-4" />
                  <h2 className="text-2xl font-bold text-white mb-4">Your ROI Analysis is Ready!</h2>
                  <p className="text-lg text-gray-200">
                    Enter your details to view your results and receive a detailed analysis.
                  </p>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="name" className="text-white">Name</Label>
                    <Input
                      id="name"
                      value={leadData.name}
                      onChange={(e) => setLeadData({...leadData, name: e.target.value})}
                      className="bg-white/10 border-white/20 text-white"
                    />
                  </div>

                  <div>
                    <Label htmlFor="company" className="text-white">Company Name</Label>
                    <Input
                      id="company"
                      value={leadData.company}
                      onChange={(e) => setLeadData({...leadData, company: e.target.value})}
                      className="bg-white/10 border-white/20 text-white"
                    />
                  </div>

                  <div>
                    <Label htmlFor="email" className="text-white">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={leadData.email}
                      onChange={(e) => setLeadData({...leadData, email: e.target.value})}
                      className="bg-white/10 border-white/20 text-white"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Step 5: Results Dashboard */}
            {currentStep === 5 && calculationResults && (
              <div className="space-y-8">
                <div className="text-center mb-8">
                  <CheckCircle className="mx-auto h-16 w-16 text-[#2CA58D] mb-4" />
                  <h2 className="text-3xl font-bold text-white mb-4">
                    Your AI ROI Analysis Results
                  </h2>
                  <p className="text-lg text-gray-200">
                    Based on your inputs, here's what AI could mean for your business
                  </p>
                </div>

                {/* Financial Metrics */}
                <div>
                  <h3 className="text-xl font-semibold text-white mb-4 flex items-center">
                    <DollarSign className="h-6 w-6 text-[#2CA58D] mr-2" />
                    Financial Metrics
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                      <div className="text-2xl font-bold text-[#2CA58D]">{calculationResults.roiPercentage}%</div>
                      <div className="text-sm text-gray-200">ROI Percentage</div>
                    </div>
                    <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                      <div className="text-2xl font-bold text-[#2CA58D]">{calculationResults.paybackPeriodMonths} months</div>
                      <div className="text-sm text-gray-200">Payback Period</div>
                    </div>
                    <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                      <div className="text-2xl font-bold text-[#2CA58D]">{formatCurrency(calculationResults.totalAnnualSavings)}</div>
                      <div className="text-sm text-gray-200">Total Annual Savings</div>
                    </div>
                    <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                      <div className="text-2xl font-bold text-[#2CA58D]">{formatCurrency(calculationResults.threeYearNetBenefit)}</div>
                      <div className="text-sm text-gray-200">3-Year Net Benefit</div>
                    </div>
                  </div>
                </div>

                {/* Operational Metrics */}
                <div>
                  <h3 className="text-xl font-semibold text-white mb-4 flex items-center">
                    <Clock className="h-6 w-6 text-[#2CA58D] mr-2" />
                    Operational Metrics
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                      <div className="text-2xl font-bold text-[#2CA58D]">{calculationResults.hoursSavedPerWeek}</div>
                      <div className="text-sm text-gray-200">Hours Saved per Week</div>
                    </div>
                    <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                      <div className="text-2xl font-bold text-[#2CA58D]">{calculationResults.processSpeedImprovement}%</div>
                      <div className="text-sm text-gray-200">Process Speed Improvement</div>
                    </div>
                    <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                      <div className="text-2xl font-bold text-[#2CA58D]">{calculationResults.employeeProductivityIncrease}%</div>
                      <div className="text-sm text-gray-200">Employee Productivity Increase</div>
                    </div>
                  </div>
                </div>

                {/* Industry Benchmark */}
                <div>
                  <h3 className="text-xl font-semibold text-white mb-4 flex items-center">
                    <BarChart3 className="h-6 w-6 text-[#2CA58D] mr-2" />
                    Industry Benchmark
                  </h3>
                  <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                    <p className="text-gray-200">
                      Your calculated ROI of <span className="font-bold text-[#2CA58D]">{calculationResults.roiPercentage}%</span> compares to an average of{" "}
                      <span className="font-bold text-[#2CA58D]">{calculationResults.industryBenchmark}</span> for the {calculationInputs.industry} sector.
                    </p>
                  </div>
                </div>

                {/* CTA */}
                <div className="text-center pt-8">
                  <Button className="bg-[#2CA58D] hover:bg-[#249677] text-white px-8 py-4 text-lg">
                    Book a Free Strategy Call to Discuss Your Results
                  </Button>
                </div>
              </div>
            )}

            {/* Error Messages */}
            {errors.length > 0 && (
              <div className="bg-red-500/20 border border-red-500/50 rounded-lg p-4 mt-4">
                <ul className="text-red-200 space-y-1">
                  {errors.map((error, index) => (
                    <li key={index}>{error}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* Navigation Buttons */}
            {currentStep > 0 && currentStep < 5 && (
              <div className="flex justify-between mt-8">
                <Button
                  onClick={handlePreviousStep}
                  className="bg-purple-800 hover:bg-purple-700 text-white border border-white"
                >
                  Previous
                </Button>
                <Button
                  onClick={handleNextStep}
                  className="bg-[#2CA58D] hover:bg-[#249677] text-white"
                >
                  {currentStep === 4 ? "Calculate & View My ROI" : "Next"}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AIROICalculator;
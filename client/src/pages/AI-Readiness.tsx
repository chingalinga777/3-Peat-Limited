import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { CheckCircle, ArrowRight, ArrowLeft, Target, TrendingUp, Users, Settings, Shield, RefreshCw } from "lucide-react";

// Quiz questions organized by dimensions
const quizQuestions = {
  strategy: [
    "Our organization has a clearly defined and communicated AI strategy.",
    "Our executive team actively sponsors and provides resources for AI initiatives.",
    "We have identified specific business problems that AI can solve for us.",
    "Our AI initiatives are aligned with our overall business objectives and priorities."
  ],
  data: [
    "We have high-quality, accessible, and centralized data suitable for AI applications.",
    "Our IT infrastructure is modern and scalable enough to support AI and machine learning workloads.",
    "We have established data governance practices and understand our data landscape.",
    "Our data is properly cleaned, labeled, and prepared for AI use cases."
  ],
  people: [
    "Our employees have the necessary skills, or we have a plan to train them, for working with AI.",
    "Our company culture is open to change and embraces new technologies like AI.",
    "We have dedicated resources (people, budget, time) allocated for AI initiatives.",
    "Our leadership team understands the potential and limitations of AI technology."
  ],
  processes: [
    "We have well-documented business processes, making it easy to identify automation opportunities.",
    "We have clear metrics to measure the impact and ROI of new technology implementations.",
    "Our organization is agile and can adapt quickly to integrate new AI solutions.",
    "We have established workflows for testing and deploying new AI applications."
  ],
  governance: [
    "We have established policies for the ethical and responsible use of AI.",
    "We are aware of and prepared for the regulatory and compliance requirements related to AI in our industry.",
    "We have data privacy and security measures in place to protect sensitive information.",
    "We have considered the potential risks and biases associated with AI implementation."
  ],
  change: [
    "We have a formal process for managing the changes that new technology brings to employee roles and workflows.",
    "We effectively communicate the benefits and impact of new technology initiatives to all stakeholders.",
    "Our organization has successfully implemented major technology changes in the past.",
    "We have change management expertise and resources to support AI adoption."
  ]
};

const dimensionInfo = {
  strategy: { title: "Strategy & Leadership", weight: 0.20, icon: Target },
  data: { title: "Data & Infrastructure", weight: 0.25, icon: TrendingUp },
  people: { title: "People & Skills", weight: 0.20, icon: Users },
  processes: { title: "Processes & Operations", weight: 0.15, icon: Settings },
  governance: { title: "Governance & Compliance", weight: 0.10, icon: Shield },
  change: { title: "Change Management", weight: 0.10, icon: RefreshCw }
};

const scaleOptions = [
  { value: 1, label: "Strongly Disagree" },
  { value: 2, label: "Disagree" },
  { value: 3, label: "Neutral" },
  { value: 4, label: "Agree" },
  { value: 5, label: "Strongly Agree" }
];

const leadCaptureSchema = z.object({
  name: z.string().min(1, "Name is required"),
  company: z.string().min(1, "Company name is required"),
  email: z.string().email("Please enter a valid email address"),
});

type LeadCaptureData = z.infer<typeof leadCaptureSchema>;

const AIReadiness = () => {
  const [currentStep, setCurrentStep] = useState<'start' | 'quiz' | 'leadCapture' | 'results'>('start');
  const [currentDimensionIndex, setCurrentDimensionIndex] = useState(0);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [leadData, setLeadData] = useState<LeadCaptureData | null>(null);
  const [quizResult, setQuizResult] = useState<any>(null);
  const { toast } = useToast();

  const form = useForm<LeadCaptureData>({
    resolver: zodResolver(leadCaptureSchema),
    defaultValues: {
      name: "",
      company: "",
      email: "",
    },
  });

  const saveQuizResultMutation = useMutation({
    mutationFn: async (data: any) => {
      return await apiRequest("/api/quiz-result", {
        method: "POST",
        body: JSON.stringify(data),
      });
    },
    onSuccess: () => {
      toast({
        title: "Results Saved",
        description: "Your AI readiness assessment has been saved successfully!",
      });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: "Failed to save results. Please try again.",
        variant: "destructive",
      });
    },
  });

  const dimensions = Object.keys(quizQuestions) as Array<keyof typeof quizQuestions>;
  const currentDimension = dimensions[currentDimensionIndex];
  const currentDimensionQuestions = quizQuestions[currentDimension];
  const totalQuestions = Object.values(quizQuestions).flat().length;
  const currentQuestionNumber = currentDimensionIndex * 4 + currentQuestionIndex + 1;

  const calculateResults = () => {
    const dimensionAverages: Record<string, number> = {};
    
    Object.entries(quizQuestions).forEach(([dimension, questions]) => {
      const dimensionAnswers = questions.map((_, index) => 
        answers[`${dimension}-${index}`] !== undefined ? answers[`${dimension}-${index}`] : 3
      );
      const average = dimensionAnswers.reduce((sum, val) => sum + val, 0) / questions.length;
      dimensionAverages[dimension] = average;
    });

    const finalScore = Math.round(
      (dimensionAverages.strategy * 0.20 +
       dimensionAverages.data * 0.25 +
       dimensionAverages.people * 0.20 +
       dimensionAverages.processes * 0.15 +
       dimensionAverages.governance * 0.10 +
       dimensionAverages.change * 0.10) * 20
    );

    let readinessLevel = "";
    let interpretation = "";

    if (finalScore <= 40) {
      readinessLevel = "Beginner";
      interpretation = "Your organization is at the beginning of its AI journey. Focus on building foundational data practices and strategic alignment.";
    } else if (finalScore <= 60) {
      readinessLevel = "Developing";
      interpretation = "You've made some progress, but AI efforts may be fragmented. It's time to formalize your strategy and build team skills.";
    } else if (finalScore <= 80) {
      readinessLevel = "Proficient";
      interpretation = "Your organization is effectively using AI and seeing results. The next step is to scale successful initiatives and optimize for greater ROI.";
    } else {
      readinessLevel = "Advanced";
      interpretation = "Your organization is a leader in AI adoption. Focus on continuous innovation and integrating AI across all business functions.";
    }

    return {
      finalScore,
      readinessLevel,
      interpretation,
      dimensionScores: {
        strategy: Math.round(dimensionAverages.strategy * 20),
        data: Math.round(dimensionAverages.data * 20),
        people: Math.round(dimensionAverages.people * 20),
        processes: Math.round(dimensionAverages.processes * 20),
        governance: Math.round(dimensionAverages.governance * 20),
        change: Math.round(dimensionAverages.change * 20),
      }
    };
  };

  const handleAnswer = (value: number) => {
    const key = `${currentDimension}-${currentQuestionIndex}`;
    setAnswers(prev => ({
      ...prev,
      [key]: value
    }));
  };

  // Get current answer or default to neutral (3)
  const getCurrentAnswer = () => {
    const key = `${currentDimension}-${currentQuestionIndex}`;
    return answers[key] !== undefined ? answers[key] : 3;
  };

  const nextQuestion = () => {
    if (currentQuestionIndex < currentDimensionQuestions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else if (currentDimensionIndex < dimensions.length - 1) {
      setCurrentDimensionIndex(prev => prev + 1);
      setCurrentQuestionIndex(0);
    } else {
      setCurrentStep('leadCapture');
    }
  };

  const prevQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    } else if (currentDimensionIndex > 0) {
      setCurrentDimensionIndex(prev => prev - 1);
      setCurrentQuestionIndex(quizQuestions[dimensions[currentDimensionIndex - 1]].length - 1);
    }
  };

  const handleLeadCapture = async (data: LeadCaptureData) => {
    setLeadData(data);
    const results = calculateResults();
    setQuizResult(results);
    
    // Save to database
    await saveQuizResultMutation.mutateAsync({
      ...data,
      finalScore: results.finalScore,
      readinessLevel: results.readinessLevel,
      strategyScore: results.dimensionScores.strategy,
      dataScore: results.dimensionScores.data,
      peopleScore: results.dimensionScores.people,
      processesScore: results.dimensionScores.processes,
      governanceScore: results.dimensionScores.governance,
      changeScore: results.dimensionScores.change,
    });
    
    setCurrentStep('results');
  };

  const currentAnswer = getCurrentAnswer();
  const canProceed = true; // Always allow proceeding since we default to neutral

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 to-purple-800">
      <div className="container mx-auto px-4 py-8">
        {/* Start Screen */}
        {currentStep === 'start' && (
          <div className="max-w-4xl mx-auto text-center">
            <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 md:p-16 shadow-2xl">
              <h1 className="font-bold text-4xl md:text-6xl text-white mb-6">
                Is Your Business Ready for AI?
              </h1>
              <p className="text-xl md:text-2xl text-white/90 mb-8">
                Take our 2-minute assessment to discover your AI readiness score and unlock a personalized action plan.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
                <div className="flex items-center gap-2 text-white/80">
                  <CheckCircle className="w-5 h-5" />
                  <span>Only 24 questions</span>
                </div>
                <div className="flex items-center gap-2 text-white/80">
                  <CheckCircle className="w-5 h-5" />
                  <span>Instant results</span>
                </div>
                <div className="flex items-center gap-2 text-white/80">
                  <CheckCircle className="w-5 h-5" />
                  <span>Personalized recommendations</span>
                </div>
              </div>
              <Button 
                onClick={() => setCurrentStep('quiz')}
                className="bg-[#2CA58D] hover:bg-[#249677] text-white px-8 py-4 text-lg font-semibold rounded-full transition-all duration-300 transform hover:scale-105"
              >
                Start the Quiz
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </div>
          </div>
        )}

        {/* Quiz Screen */}
        {currentStep === 'quiz' && (
          <div className="max-w-4xl mx-auto">
            <Card className="bg-white/10 backdrop-blur-sm border-0 shadow-2xl">
              <CardHeader className="text-center">
                <div className="flex items-center justify-center gap-2 mb-4">
                  {(() => {
                    const Icon = dimensionInfo[currentDimension].icon;
                    return <Icon className="w-8 h-8 text-[#2CA58D]" />;
                  })()}
                  <h2 className="text-2xl font-bold text-white">
                    {dimensionInfo[currentDimension].title}
                  </h2>
                </div>
                <Progress 
                  value={(currentQuestionNumber / totalQuestions) * 100} 
                  className="w-full h-2 bg-white/20"
                />
                <p className="text-white/80 mt-2">
                  Question {currentQuestionNumber} of {totalQuestions}
                </p>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="text-center">
                  <h3 className="text-xl font-semibold text-white mb-6">
                    {currentDimensionQuestions[currentQuestionIndex]}
                  </h3>
                  
                  <RadioGroup 
                    value={currentAnswer.toString()} 
                    onValueChange={(value) => handleAnswer(parseInt(value))}
                    className="space-y-4"
                  >
                    {scaleOptions.map((option) => (
                      <div key={option.value} className="flex items-center space-x-2 p-4 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
                        <RadioGroupItem 
                          value={option.value.toString()} 
                          id={`option-${option.value}`} 
                          className="border-white text-white data-[state=checked]:bg-white data-[state=checked]:text-purple-900"
                        />
                        <Label htmlFor={`option-${option.value}`} className="text-white cursor-pointer flex-1 text-left">
                          {option.label}
                        </Label>
                      </div>
                    ))}
                  </RadioGroup>
                </div>

                <div className="flex justify-between pt-6">
                  <Button 
                    onClick={prevQuestion}
                    disabled={currentDimensionIndex === 0 && currentQuestionIndex === 0}
                    variant="outline"
                    className="bg-white/10 border-white/20 text-white hover:bg-white/20"
                  >
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Previous
                  </Button>
                  
                  <Button 
                    onClick={nextQuestion}
                    disabled={!canProceed}
                    className="bg-[#2CA58D] hover:bg-[#249677] text-white"
                  >
                    Next
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Lead Capture Screen */}
        {currentStep === 'leadCapture' && (
          <div className="max-w-2xl mx-auto">
            <Card className="bg-white/10 backdrop-blur-sm border-0 shadow-2xl">
              <CardHeader className="text-center">
                <CardTitle className="text-3xl font-bold text-white mb-4">
                  Get Your Full Report & Personalized Recommendations!
                </CardTitle>
                <p className="text-white/80">
                  Just a few details to receive your comprehensive AI readiness assessment.
                </p>
              </CardHeader>
              <CardContent>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(handleLeadCapture)} className="space-y-6">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-white">Full Name</FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="Enter your full name" 
                              {...field} 
                              className="bg-white/10 border-white/20 text-white placeholder:text-white/50"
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
                          <FormLabel className="text-white">Company Name</FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="Enter your company name" 
                              {...field} 
                              className="bg-white/10 border-white/20 text-white placeholder:text-white/50"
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
                          <FormLabel className="text-white">Email Address</FormLabel>
                          <FormControl>
                            <Input 
                              type="email"
                              placeholder="Enter your email address" 
                              {...field} 
                              className="bg-white/10 border-white/20 text-white placeholder:text-white/50"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <Button 
                      type="submit" 
                      className="w-full bg-[#2CA58D] hover:bg-[#249677] text-white py-3 text-lg font-semibold"
                      disabled={saveQuizResultMutation.isPending}
                    >
                      {saveQuizResultMutation.isPending ? "Processing..." : "See My Results"}
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Results Screen */}
        {currentStep === 'results' && quizResult && (
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-8">
              <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
                Your AI Readiness Score
              </h1>
              <div className="relative w-48 h-48 mx-auto mb-6">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                  <circle
                    cx="50"
                    cy="50"
                    r="45"
                    fill="none"
                    stroke="rgba(255,255,255,0.2)"
                    strokeWidth="8"
                  />
                  <circle
                    cx="50"
                    cy="50"
                    r="45"
                    fill="none"
                    stroke="#2CA58D"
                    strokeWidth="8"
                    strokeDasharray={`${(quizResult.finalScore / 100) * 283} 283`}
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-4xl font-bold text-white">{quizResult.finalScore}</div>
                    <div className="text-sm text-white/80">out of 100</div>
                  </div>
                </div>
              </div>
              <h2 className="text-2xl font-bold text-[#2CA58D] mb-4">
                {quizResult.readinessLevel}
              </h2>
              <p className="text-lg text-white/90 max-w-2xl mx-auto">
                {quizResult.interpretation}
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {Object.entries(dimensionInfo).map(([key, info]) => {
                const score = quizResult.dimensionScores[key as keyof typeof quizResult.dimensionScores];
                const Icon = info.icon;
                return (
                  <Card key={key} className="bg-white/10 backdrop-blur-sm border-0">
                    <CardContent className="p-6">
                      <div className="flex items-center gap-3 mb-4">
                        <Icon className="w-6 h-6 text-[#2CA58D]" />
                        <h3 className="font-semibold text-white">{info.title}</h3>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="flex-1 bg-white/20 rounded-full h-2">
                          <div 
                            className="bg-[#2CA58D] h-2 rounded-full transition-all duration-1000"
                            style={{ width: `${score}%` }}
                          />
                        </div>
                        <span className="text-white font-semibold">{score}</span>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            <div className="text-center">
              <Button 
                onClick={() => window.location.href = '/contact'}
                className="bg-[#2CA58D] hover:bg-[#249677] text-white px-8 py-4 text-lg font-semibold rounded-full"
              >
                Book a Free AI Strategy Call
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AIReadiness;
import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";

const Resources = () => {
  const [email, setEmail] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const { toast } = useToast();

  const newsletterMutation = useMutation({
    mutationFn: async (email: string) => {
      return apiRequest("POST", "/api/newsletter", { email });
    },
    onSuccess: () => {
      toast({
        title: "Success!",
        description: "Successfully subscribed to our newsletter!",
      });
      setEmail("");
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to subscribe",
        variant: "destructive",
      });
    },
  });

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      newsletterMutation.mutate(email);
    }
  };

  const categories = [
    { id: "all", label: "All Articles" },
    { id: "guides", label: "Guides" },
    { id: "case-studies", label: "Case Studies" },
    { id: "trends", label: "Industry Trends" },
    { id: "tips", label: "Tips & Best Practices" }
  ];

  const articles = [
    {
      category: "guides",
      title: "How to Prepare Your Data for AI Implementation",
      description: "Learn the essential steps to clean, organize, and structure your business data for successful AI integration.",
      date: "March 10, 2024",
      image: "https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=250",
      alt: "Team planning AI implementation with documents and laptops"
    },
    {
      category: "case-studies",
      title: "How Mitchell Manufacturing Increased Efficiency by 35%",
      description: "Discover how a 50-employee manufacturing company used AI to optimize their production processes and reduce waste.",
      date: "March 5, 2024",
      image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=250",
      alt: "Modern manufacturing facility with workers and machinery"
    },
    {
      category: "trends",
      title: "AI Trends Every SME Should Watch in 2024",
      description: "Stay ahead of the curve with these emerging AI technologies that are becoming accessible to smaller businesses.",
      date: "February 28, 2024",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=250",
      alt: "Modern office with digital displays and technology"
    },
    {
      category: "tips",
      title: "5 Ways to Get Your Team Excited About AI",
      description: "Overcome resistance and build enthusiasm for AI adoption with these proven change management strategies.",
      date: "February 25, 2024",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=250",
      alt: "Professional training session with team members learning"
    },
    {
      category: "case-studies",
      title: "TechServe Solutions: AI-Powered Customer Support Success",
      description: "Learn how a tech services company improved response times by 60% while maintaining personal touch.",
      date: "February 20, 2024",
      image: "https://images.unsplash.com/photo-1556761175-4b46a572b786?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=250",
      alt: "Customer service team working at computers in modern office"
    },
    {
      category: "guides",
      title: "Budgeting for AI: A Realistic Planning Guide for SMEs",
      description: "Understand the true costs of AI implementation and how to budget effectively for your AI journey.",
      date: "February 15, 2024",
      image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=250",
      alt: "Financial planning session with charts, calculator and documents"
    }
  ];

  const filteredArticles = activeCategory === "all" 
    ? articles 
    : articles.filter(article => article.category === activeCategory);

  const getCategoryLabel = (category: string) => {
    const categoryColors = {
      guides: "text-[hsl(164,35%,46%)]",
      "case-studies": "text-purple-600",
      trends: "text-blue-600",
      tips: "text-green-600"
    };
    return categoryColors[category as keyof typeof categoryColors] || "text-[hsl(164,35%,46%)]";
  };

  const getCategoryName = (category: string) => {
    const names = {
      guides: "GUIDE",
      "case-studies": "CASE STUDY",
      trends: "TRENDS",
      tips: "TIPS"
    };
    return names[category as keyof typeof names] || "ARTICLE";
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="font-bold text-4xl md:text-5xl text-[hsl(207,90%,14%)] mb-6">
            Resources & Insights
          </h1>
          <p className="text-xl text-[hsl(0,0%,20%)] max-w-3xl mx-auto">
            Stay informed with our latest insights, guides, and case studies on AI implementation for SMEs. 
            Learn from our experience and the success stories of our clients.
          </p>
        </div>

        {/* Featured Article */}
        <div className="bg-[hsl(213,27%,96%)] p-8 rounded-xl mb-16">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <img 
                src="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=500" 
                alt="Business professionals in meeting discussing strategy with charts" 
                className="rounded-lg w-full h-auto"
              />
            </div>
            <div>
              <div className="bg-[hsl(164,35%,46%)] text-white px-3 py-1 rounded-full text-sm font-semibold mb-4 inline-block">Featured</div>
              <h2 className="font-bold text-2xl text-[hsl(207,90%,14%)] mb-4">
                The SME Guide to AI Implementation: 5 Steps to Success
              </h2>
              <p className="text-[hsl(0,0%,20%)] mb-6">
                Discover our proven methodology for successful AI adoption in small and medium enterprises. 
                This comprehensive guide covers everything from initial assessment to long-term optimization.
              </p>
              <div className="flex items-center text-sm text-gray-600 mb-6">
                <span>Published: March 15, 2024</span>
                <span className="mx-2">•</span>
                <span>8 min read</span>
              </div>
              <Button className="bg-[hsl(164,35%,46%)] text-white hover:bg-[hsl(164,35%,36%)]">
                Read Full Article
              </Button>
            </div>
          </div>
        </div>

        {/* Article Categories */}
        <div className="flex flex-wrap gap-4 mb-12 justify-center">
          {categories.map((category) => (
            <Button
              key={category.id}
              variant={activeCategory === category.id ? "default" : "secondary"}
              onClick={() => setActiveCategory(category.id)}
              className={activeCategory === category.id 
                ? "bg-[hsl(164,35%,46%)] text-white hover:bg-[hsl(164,35%,36%)]" 
                : "bg-gray-200 text-[hsl(0,0%,20%)] hover:bg-gray-300"
              }
            >
              {category.label}
            </Button>
          ))}
        </div>

        {/* Articles Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredArticles.map((article, index) => (
            <article key={index} className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg transition-shadow duration-300">
              <img 
                src={article.image} 
                alt={article.alt} 
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <div className={`${getCategoryLabel(article.category)} text-sm font-semibold mb-2`}>
                  {getCategoryName(article.category)}
                </div>
                <h3 className="font-semibold text-lg text-[hsl(207,90%,14%)] mb-3">
                  {article.title}
                </h3>
                <p className="text-[hsl(0,0%,20%)] text-sm mb-4">
                  {article.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-gray-500 text-xs">{article.date}</span>
                  <span className="text-[hsl(164,35%,46%)] text-sm hover:underline cursor-pointer">Read More →</span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Newsletter Signup */}
        <div className="bg-[hsl(207,90%,14%)] p-8 rounded-xl text-center mt-16">
          <h2 className="font-bold text-2xl text-white mb-4">Stay Updated</h2>
          <p className="text-gray-200 mb-6">
            Get the latest AI insights and SME success stories delivered to your inbox monthly.
          </p>
          <form onSubmit={handleNewsletterSubmit} className="max-w-md mx-auto flex gap-4">
            <Input 
              type="email" 
              placeholder="Enter your email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1"
              required
            />
            <Button 
              type="submit"
              className="bg-[hsl(164,35%,46%)] text-white hover:bg-[hsl(164,35%,36%)]"
              disabled={newsletterMutation.isPending}
            >
              {newsletterMutation.isPending ? "Subscribing..." : "Subscribe"}
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Resources;

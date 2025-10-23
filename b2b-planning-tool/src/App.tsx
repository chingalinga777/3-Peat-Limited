import { useState } from 'react';
import Sidebar from './components/layout/Sidebar';
import { Sparkles, TrendingUp, Users, Target, ArrowRight } from 'lucide-react';

function App() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-50">
      <Sidebar collapsed={sidebarCollapsed} onToggle={() => setSidebarCollapsed(!sidebarCollapsed)} />

      {/* Main Content */}
      <main className={`transition-all duration-300 ${sidebarCollapsed ? 'ml-20' : 'ml-64'}`}>
        {/* Hero Section */}
        <div className="min-h-screen flex flex-col items-center justify-center px-8 py-16">
          {/* Floating Background Elements */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute top-20 left-1/4 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute bottom-40 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
            <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-accent/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
          </div>

          {/* Content */}
          <div className="relative z-10 text-center max-w-5xl animate-fade-in">
            {/* Badge */}
            <div className="inline-flex items-center space-x-2 bg-white/80 backdrop-blur-md px-6 py-3 rounded-full shadow-lg border border-white/20 mb-8">
              <Sparkles className="w-5 h-5 text-accent" />
              <span className="text-sm font-medium text-gray-700">Enterprise-Grade Planning Platform</span>
            </div>

            {/* Main Heading */}
            <h1 className="text-6xl md:text-7xl font-extrabold mb-6 bg-gradient-to-r from-primary via-primary-700 to-secondary bg-clip-text text-transparent leading-tight">
              Essential Customer
              <br />
              Planning Tool
            </h1>

            {/* Tagline */}
            <p className="text-2xl md:text-3xl text-gray-600 font-light mb-12">
              Strategic Account Management, Simplified
            </p>

            {/* Description */}
            <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-12 leading-relaxed">
              Empower your sales teams with intelligent insights, streamlined workflows, and data-driven strategies
              to maximize customer lifetime value and accelerate revenue growth.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
              <button className="btn-primary flex items-center space-x-2 text-lg px-8 py-4">
                <span>Get Started</span>
                <ArrowRight className="w-5 h-5" />
              </button>
              <button className="btn-outline text-lg px-8 py-4">
                Watch Demo
              </button>
            </div>

            {/* Feature Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-20">
              {/* Card 1 */}
              <div className="glass p-8 rounded-2xl shadow-glass hover:shadow-elevation-4 transition-all duration-300 hover:-translate-y-1 group">
                <div className="w-14 h-14 bg-gradient-to-br from-primary to-primary-700 rounded-xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <TrendingUp className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Revenue Growth</h3>
                <p className="text-gray-600 leading-relaxed">
                  Identify upsell opportunities and optimize account strategies with AI-powered insights.
                </p>
              </div>

              {/* Card 2 */}
              <div className="glass p-8 rounded-2xl shadow-glass hover:shadow-elevation-4 transition-all duration-300 hover:-translate-y-1 group">
                <div className="w-14 h-14 bg-gradient-to-br from-secondary to-secondary-700 rounded-xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <Users className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Team Collaboration</h3>
                <p className="text-gray-600 leading-relaxed">
                  Align your teams with centralized account plans and real-time collaboration tools.
                </p>
              </div>

              {/* Card 3 */}
              <div className="glass p-8 rounded-2xl shadow-glass hover:shadow-elevation-4 transition-all duration-300 hover:-translate-y-1 group">
                <div className="w-14 h-14 bg-gradient-to-br from-accent to-accent-700 rounded-xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <Target className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Strategic Planning</h3>
                <p className="text-gray-600 leading-relaxed">
                  Build comprehensive account strategies with customizable templates and frameworks.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;

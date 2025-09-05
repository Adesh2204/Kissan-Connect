import React from 'react';
import { Link } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { 
  Dna, 
  Building2, 
  TrendingUp, 
  Droplets, 
  ArrowRight,
  Activity,
  Users,
  Globe,
  Zap
} from 'lucide-react';

const Dashboard = () => {
  const tools = [
    {
      id: 'disease-detection',
      icon: Dna,
      title: 'Disease Detection',
      description: 'Upload crop images for instant AI-powered disease analysis',
      gradient: 'gradient-success',
      route: '/disease-detection',
      preview: '94% accuracy',
      status: 'active'
    },
    {
      id: 'government-schemes',
      icon: Building2,
      title: 'Government Schemes',
      description: 'Find and apply for agricultural schemes and subsidies',
      gradient: 'gradient-hero',
      route: '/government-schemes',
      preview: '200+ schemes',
      status: 'active'
    },
    {
      id: 'market-analysis',
      icon: TrendingUp,
      title: 'Market Analysis',
      description: 'Real-time crop prices and market trend analysis',
      gradient: 'gradient-warm',
      route: '/market-analysis',
      preview: 'Live prices',
      status: 'active'
    },
    {
      id: 'water-calculator',
      icon: Droplets,
      title: 'Water Calculator',
      description: 'Calculate optimal water requirements for your crops',
      gradient: 'gradient-success',
      route: '/water-calculator',
      preview: '30% savings',
      status: 'active'
    },
  ];

  const stats = [
    { icon: Users, value: '10,000+', label: 'Farmers Helped', change: '+12%' },
    { icon: Globe, value: '4', label: 'Languages', change: 'Stable' },
    { icon: Activity, value: '38', label: 'Crops Supported', change: '+3' },
    { icon: Zap, value: '94%', label: 'AI Accuracy', change: '+2%' },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Dashboard Header */}
      <section className="pt-24 pb-12 gradient-subtle">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-6 animate-fade-in-up">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
              AI-Powered <span className="text-gradient-hero">Dashboard</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Access all your farming tools in one place. Get instant insights, 
              real-time data, and AI-powered recommendations.
            </p>
          </div>
          
          {/* Stats Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                className="bg-white rounded-3xl p-6 shadow-soft hover:shadow-elegant transition-all duration-300 hover-lift animate-scale-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 gradient-hero rounded-2xl">
                    <stat.icon className="h-6 w-6 text-white" />
                  </div>
                  <div className="text-xs font-medium text-secondary">
                    {stat.change}
                  </div>
                </div>
                <div className="space-y-1">
                  <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dashboard Tools */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
              Interactive <span className="text-gradient-hero">AI Tools</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Click on any tool below to start using our AI-powered agricultural solutions.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {tools.map((tool, index) => (
              <Link
                key={tool.id}
                to={tool.route}
                className="group block animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="bg-white rounded-3xl p-8 shadow-soft hover:shadow-elegant transition-all duration-500 hover-lift">
                  {/* Tool Header */}
                  <div className="flex items-start justify-between mb-6">
                    <div className="flex items-center space-x-4">
                      <div className={`${tool.gradient} p-4 rounded-2xl shadow-soft group-hover:shadow-glow transition-all duration-300`}>
                        <tool.icon className="h-8 w-8 text-white" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                          {tool.title}
                        </h3>
                        <div className="flex items-center space-x-2 mt-1">
                          <div className="w-2 h-2 bg-secondary rounded-full animate-pulse"></div>
                          <span className="text-sm text-secondary font-medium">{tool.status.toUpperCase()}</span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-primary">{tool.preview}</div>
                      <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all ml-auto mt-1" />
                    </div>
                  </div>

                  {/* Tool Description */}
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {tool.description}
                  </p>

                  {/* Mock Preview */}
                  <div className="bg-muted/30 rounded-2xl p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-muted-foreground">Preview</span>
                      <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
                    </div>
                    
                    <div className="space-y-2">
                      {[75, 88, 92].map((width, i) => (
                        <div key={i} className="bg-muted rounded-full h-2">
                          <div 
                            className="bg-primary rounded-full h-2 transition-all duration-1000 delay-300"
                            style={{ width: `${width}%` }}
                          ></div>
                        </div>
                      ))}
                    </div>
                    
                    <div className="bg-white rounded-xl p-3 border border-border/50">
                      <div className="text-sm text-foreground">
                        {tool.id === 'disease-detection' && '🔍 Ready to analyze crop images...'}
                        {tool.id === 'government-schemes' && '📋 Search from 200+ available schemes...'}
                        {tool.id === 'market-analysis' && '📊 Live market data streaming...'}
                        {tool.id === 'water-calculator' && '💧 Calculate water requirements...'}
                      </div>
                    </div>
                  </div>

                  {/* Launch Button */}
                  <div className="mt-6">
                    <Button className="w-full group-hover:scale-105 transition-transform" size="lg">
                      Launch {tool.title}
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Actions */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-8">
            <div className="space-y-4">
              <h2 className="text-3xl font-bold text-foreground">
                Quick <span className="text-gradient-hero">Actions</span>
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Common tasks made simple with one-click access.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: 'Upload Crop Image', action: 'disease-detection', icon: '📸' },
                { label: 'Check Schemes', action: 'government-schemes', icon: '🏛️' },
                { label: 'View Prices', action: 'market-analysis', icon: '💰' },
                { label: 'Calculate Water', action: 'water-calculator', icon: '💧' },
              ].map((action, index) => (
                <Link
                  key={action.label}
                  to={`/${action.action}`}
                  className="group"
                >
                  <div className="bg-white rounded-2xl p-6 shadow-soft hover:shadow-elegant transition-all duration-300 hover-lift animate-scale-in"
                       style={{ animationDelay: `${index * 0.1}s` }}>
                    <div className="text-center space-y-3">
                      <div className="text-3xl group-hover:scale-110 transition-transform">
                        {action.icon}
                      </div>
                      <p className="font-medium text-foreground group-hover:text-primary transition-colors">
                        {action.label}
                      </p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Dashboard;

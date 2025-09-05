import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { 
  Dna, 
  Building2, 
  TrendingUp, 
  Droplets, 
  ArrowRight,
  Upload,
  Search,
  BarChart,
  Calculator
} from 'lucide-react';

const Features = () => {
  const features = [
    {
      icon: Dna,
      title: 'Crop Disease Detection',
      description: 'AI-powered disease detection for 38+ crops with multi-language support and treatment recommendations.',
      highlights: ['Image Upload & Analysis', 'Real-time Disease Identification', 'Treatment Suggestions', 'Hotspot Mapping'],
      gradient: 'gradient-success',
      demoIcon: Upload,
      route: '/disease-detection',
    },
    {
      icon: Building2,
      title: 'Government Schemes',
      description: 'Access government agricultural schemes with eligibility checker and benefits calculator.',
      highlights: ['Scheme Database', 'Eligibility Checker', 'Status Tracking', 'Multi-language Support'],
      gradient: 'gradient-hero',
      demoIcon: Search,
      route: '/government-schemes',
    },
    {
      icon: TrendingUp,
      title: 'Market Analysis',
      description: 'Real-time crop prices, historical trends, and market insights to maximize your profits.',
      highlights: ['Live Price Updates', 'Trend Visualization', 'Regional Comparisons', 'Export Insights'],
      gradient: 'gradient-warm',
      demoIcon: BarChart,
      route: '/market-analysis',
    },
    {
      icon: Droplets,
      title: 'Water Footprint Calculator',
      description: 'ML-powered water requirement prediction with irrigation optimization recommendations.',
      highlights: ['Smart Water Calculation', 'Crop-specific Requirements', 'Irrigation Tips', 'Climate Adjustment'],
      gradient: 'gradient-success',
      demoIcon: Calculator,
      route: '/water-calculator',
    },
  ];

  return (
    <section id="features" className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center space-y-4 mb-16 animate-fade-in-up">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground">
            Powerful <span className="text-gradient-hero">AI Features</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Comprehensive agricultural solutions powered by cutting-edge AI technology, 
            designed specifically for Indian farmers and agricultural practices.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="group bg-card rounded-3xl p-8 shadow-soft hover:shadow-elegant transition-all duration-500 hover-lift animate-fade-in-up border border-border/50"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Feature Header */}
              <div className="flex items-start space-x-4 mb-6">
                <div className={`${feature.gradient} p-4 rounded-2xl shadow-soft group-hover:shadow-glow transition-all duration-300`}>
                  <feature.icon className="h-8 w-8 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-foreground mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>

              {/* Feature Highlights */}
              <div className="grid grid-cols-2 gap-3 mb-6">
                {feature.highlights.map((highlight) => (
                  <div key={highlight} className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span className="text-sm text-muted-foreground">{highlight}</span>
                  </div>
                ))}
              </div>

              {/* Demo Button */}
              <Link to={feature.route}>
                <Button 
                  variant="outline" 
                  className="w-full group-hover:border-primary group-hover:text-primary transition-colors"
                >
                  <feature.demoIcon className="mr-2 h-4 w-4" />
                  Try Interactive Demo
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </div>
          ))}
        </div>

        {/* Technology Showcase */}
        <div className="text-center space-y-8 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-foreground">Powered by Advanced Technology</h3>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Built with cutting-edge AI models, real-time APIs, and modern web technologies 
              for the best farming experience.
            </p>
          </div>

          {/* Tech Stack */}
          <div className="flex flex-wrap justify-center items-center gap-6">
            {[
              { name: 'React', color: 'text-blue-500' },
              { name: 'TensorFlow', color: 'text-orange-500' },
              { name: 'FastAPI', color: 'text-green-500' },
              { name: 'Machine Learning', color: 'text-purple-500' },
              { name: 'Real-time APIs', color: 'text-red-500' },
              { name: 'Cloud AI', color: 'text-indigo-500' },
            ].map((tech) => (
              <div
                key={tech.name}
                className="px-4 py-2 rounded-full bg-muted/50 hover:bg-muted transition-colors hover-bounce"
              >
                <span className={`font-medium ${tech.color}`}>{tech.name}</span>
              </div>
            ))}
          </div>

          {/* AI Badge */}
          <div className="inline-flex items-center space-x-2 px-6 py-3 gradient-hero text-white rounded-full shadow-elegant pulse-glow">
            <div className="w-3 h-3 bg-white rounded-full animate-pulse"></div>
            <span className="font-semibold">Powered by AI</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
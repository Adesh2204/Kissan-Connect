import React from 'react';
import { Link } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { 
  DiseaseDetectionChart,
  GovernmentSchemesChart,
  MarketAnalysisChart,
  WaterCalculatorChart
} from '@/components/FeatureCharts';
import { 
  Dna, 
  Building2, 
  TrendingUp, 
  Droplets, 
  ArrowRight,
  Upload,
  Search,
  BarChart,
  Calculator,
  CheckCircle
} from 'lucide-react';

const Features = () => {
  const features = [
    {
      id: 'disease-detection',
      icon: Dna,
      title: 'Crop Disease Detection',
      description: 'AI-powered disease detection for 38+ crops with multi-language support and treatment recommendations using advanced machine learning models.',
      highlights: [
        'Image Upload & Analysis',
        'Real-time Disease Identification', 
        'Treatment Suggestions',
        'Hotspot Mapping with DBSCAN',
        'Multi-language Support',
        'Historical Disease Tracking'
      ],
      gradient: 'gradient-success',
      demoIcon: Upload,
      route: '/disease-detection',
      stats: { accuracy: '94%', crops: '38+', languages: '4' }
    },
    {
      id: 'government-schemes',
      icon: Building2,
      title: 'Government Schemes',
      description: 'Access comprehensive government agricultural schemes with smart eligibility checker and automated benefits calculator.',
      highlights: [
        'Complete Scheme Database',
        'Smart Eligibility Checker',
        'Application Status Tracking',
        'Benefits Calculator',
        'Multi-language Descriptions',
        'Document Assistance'
      ],
      gradient: 'gradient-hero',
      demoIcon: Search,
      route: '/government-schemes',
      stats: { schemes: '200+', states: '28', success: '87%' }
    },
    {
      id: 'market-analysis',
      icon: TrendingUp,
      title: 'Market Analysis',
      description: 'Real-time crop prices, historical trends, and comprehensive market insights to maximize your agricultural profits.',
      highlights: [
        'Live Price Updates',
        'Advanced Trend Visualization',
        'Regional Price Comparisons',
        'Export/Import Insights',
        'Price Alerts',
        'Market Forecasting'
      ],
      gradient: 'gradient-warm',
      demoIcon: BarChart,
      route: '/market-analysis',
      stats: { markets: '500+', accuracy: '92%', crops: '50+' }
    },
    {
      id: 'water-calculator',
      icon: Droplets,
      title: 'Water Footprint Calculator',
      description: 'ML-powered water requirement prediction with precise irrigation optimization recommendations for sustainable farming.',
      highlights: [
        'Smart Water Calculation',
        'Crop-specific Requirements',
        'Climate-based Adjustments',
        'Irrigation Optimization Tips',
        'Water Conservation Strategies',
        'Seasonal Planning'
      ],
      gradient: 'gradient-success',
      demoIcon: Calculator,
      route: '/water-calculator',
      stats: { savings: '30%', precision: '95%', regions: '25+' }
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-24 pb-16 gradient-subtle">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-6 animate-fade-in-up">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
              Powerful <span className="text-gradient-hero">AI Features</span> for Smart Farming
            </h1>
            <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
              Comprehensive agricultural solutions powered by cutting-edge AI technology, 
              designed specifically for Indian farmers to increase productivity and sustainability.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/dashboard">
                <Button variant="hero" size="xl">
                  Explore Features
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12">
            {features.map((feature, index) => (
              <div
                key={feature.id}
                className={`grid lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''
                }`}
              >
                {/* Feature Content */}
                <div className={`space-y-8 animate-fade-in-up ${index % 2 === 1 ? 'lg:col-start-2' : ''}`}>
                  <div className="space-y-4">
                    <div className="flex items-center space-x-4">
                      <div className={`${feature.gradient} p-4 rounded-2xl shadow-soft`}>
                        <feature.icon className="h-8 w-8 text-white" />
                      </div>
                      <div>
                        <h2 className="text-3xl font-bold text-foreground">
                          {feature.title}
                        </h2>
                        <div className="flex items-center space-x-4 mt-2">
                          {Object.entries(feature.stats).map(([key, value]) => (
                            <div key={key} className="text-sm text-muted-foreground">
                              <span className="font-semibold text-primary">{value}</span> {key}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                    <p className="text-lg text-muted-foreground leading-relaxed">
                      {feature.description}
                    </p>
                  </div>

                  {/* Feature Highlights */}
                  <div className="space-y-6">
                    <h3 className="text-2xl font-bold text-foreground">{feature.title}</h3>
                    <p className="text-muted-foreground">{feature.description}</p>
                    
                    <ul className="space-y-2">
                      {feature.highlights.map((highlight, i) => (
                        <li key={i} className="flex items-start">
                          <CheckCircle className="h-5 w-5 text-primary mt-0.5 mr-2 flex-shrink-0" />
                          <span className="text-foreground">{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Feature Visualization */}
                <div className={`animate-scale-in ${index % 2 === 1 ? 'lg:col-start-1' : ''}`}>
                  <div className="relative">
                    <div className="bg-white rounded-3xl p-6 shadow-elegant hover:shadow-glow transition-all duration-500 border border-border/50">
                      {/* Chart based on feature type */}
                      {feature.id === 'disease-detection' && <DiseaseDetectionChart />}
                      {feature.id === 'government-schemes' && <GovernmentSchemesChart />}
                      {feature.id === 'market-analysis' && <MarketAnalysisChart />}
                      {feature.id === 'water-calculator' && <WaterCalculatorChart />}
                      
                      {/* Action Button */}
                      <div className="mt-6 text-center">
                        <Link to={feature.route}>
                          <Button variant="outline" className="w-full">
                            Try {feature.title.split(' ')[0]}
                            <ArrowRight className="ml-2 h-4 w-4" />
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Features;
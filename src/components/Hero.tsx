import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowRight, Play, TrendingUp, Users, Globe } from 'lucide-react';

const Hero = () => {
  const [typedText, setTypedText] = useState('');
  const fullText = '🌾 Kisaan Connect – Empowering Farmers with AI';

  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      if (index < fullText.length) {
        setTypedText(fullText.slice(0, index + 1));
        index++;
      } else {
        clearInterval(timer);
      }
    }, 100);

    return () => clearInterval(timer);
  }, []);

  const stats = [
    { icon: TrendingUp, value: 'AI', label: 'Integration' },
    { icon: Globe, value: '4', label: 'Languages' },
    { icon: TrendingUp, value: '38', label: 'Crops Supported' },
  ];

  return (
    <section id="home" className="relative min-h-screen flex items-center gradient-subtle overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-16 h-16 rounded-full bg-primary animate-float"></div>
        <div className="absolute top-40 right-20 w-12 h-12 rounded-full bg-secondary animate-float" style={{ animationDelay: '2s' }}></div>
        <div className="absolute bottom-40 left-20 w-20 h-20 rounded-full bg-accent animate-float" style={{ animationDelay: '4s' }}></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8 animate-fade-in-up">
            {/* Typewriter Heading */}
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
                <span className="text-gradient-hero">
                  {typedText}
                  <span className="animate-pulse">|</span>
                </span>
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Your AI-powered farming companion for smarter agriculture. 
                Get crop disease detection, government schemes, market analysis, 
                and water footprint calculations - all in one platform.
              </p>
            </div>

            {/* Call to Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-8">
              <Link to="/dashboard">
                <Button variant="hero" size="xl" className="w-full sm:w-auto">
                  Try AI Dashboard
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Button variant="outline" size="xl" className="w-full sm:w-auto">
                <Play className="mr-2 h-5 w-5" />
                Watch Demo
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center space-y-2 hover-bounce">
                  <div className="flex justify-center">
                    <div className="p-3 rounded-2xl bg-primary/10">
                      <stat.icon className="h-6 w-6 text-primary" />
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

          {/* Hero Image */}
          <div className="relative w-full h-full min-h-[500px] animate-scale-in" style={{ animationDelay: '0.3s' }}>
            <div className="relative w-full h-full rounded-3xl overflow-hidden shadow-elegant hover:shadow-glow transition-all duration-500 hover-lift">
              <img
                src="src/Cover-23-AI-in-agriculture.webp"
                alt="Indian farmer using AI technology in agricultural field"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/10 to-transparent"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
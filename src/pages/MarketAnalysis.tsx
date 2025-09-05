import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { TrendingUp, BarChart, DollarSign } from 'lucide-react';

const MarketAnalysis = () => {
  const prices = [
    { crop: 'Wheat', price: '₹2,150/quintal', change: '+5%', trend: 'up' },
    { crop: 'Rice', price: '₹1,980/quintal', change: '+2%', trend: 'up' },
    { crop: 'Cotton', price: '₹5,800/quintal', change: '-3%', trend: 'down' }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <section className="pt-24 pb-12 gradient-subtle">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-6 animate-fade-in-up">
            <div className="flex items-center justify-center space-x-3">
              <div className="gradient-warm p-3 rounded-2xl">
                <TrendingUp className="h-8 w-8 text-white" />
              </div>
              <h1 className="text-4xl sm:text-5xl font-bold text-foreground">
                <span className="text-gradient-hero">Market</span> Analysis
              </h1>
            </div>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Real-time crop prices and market insights
            </p>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="bg-white rounded-3xl p-8 shadow-elegant">
              <h2 className="text-2xl font-bold text-foreground mb-6 text-center">Live Market Prices</h2>
              <div className="grid gap-4">
                {prices.map((item) => (
                  <div key={item.crop} className="flex items-center justify-between p-4 bg-muted/30 rounded-2xl">
                    <div className="flex items-center space-x-4">
                      <div className="gradient-warm p-2 rounded-xl">
                        <BarChart className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <h3 className="font-bold text-foreground">{item.crop}</h3>
                        <p className="text-sm text-muted-foreground">Current Market Rate</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-foreground">{item.price}</p>
                      <p className={`text-sm font-medium ${item.trend === 'up' ? 'text-secondary' : 'text-destructive'}`}>
                        {item.change}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default MarketAnalysis;
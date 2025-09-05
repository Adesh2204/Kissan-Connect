import React, { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Droplets, Calculator } from 'lucide-react';

interface WaterResult {
  daily: string;
  weekly: string;
  savings: string;
}

const WaterCalculator = () => {
  const [selectedCrop, setSelectedCrop] = useState('');
  const [result, setResult] = useState<WaterResult | null>(null);

  const crops = ['Wheat', 'Rice', 'Cotton', 'Sugarcane', 'Tomato'];

  const calculate = () => {
    setResult({
      daily: '450 liters',
      weekly: '3,150 liters',
      savings: '30% reduction possible'
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <section className="pt-24 pb-12 gradient-subtle">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-6 animate-fade-in-up">
            <div className="flex items-center justify-center space-x-3">
              <div className="gradient-success p-3 rounded-2xl">
                <Droplets className="h-8 w-8 text-white" />
              </div>
              <h1 className="text-4xl sm:text-5xl font-bold text-foreground">
                <span className="text-gradient-hero">Water</span> Calculator
              </h1>
            </div>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Calculate optimal water requirements for your crops
            </p>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-3xl p-8 shadow-elegant space-y-6">
              <h2 className="text-2xl font-bold text-foreground text-center">Calculate Water Needs</h2>
              
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">Select Crop</label>
                  <Select value={selectedCrop} onValueChange={setSelectedCrop}>
                    <SelectTrigger className="rounded-2xl">
                      <SelectValue placeholder="Choose your crop" />
                    </SelectTrigger>
                    <SelectContent>
                      {crops.map((crop) => (
                        <SelectItem key={crop} value={crop.toLowerCase()}>
                          {crop}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <Button onClick={calculate} className="w-full" size="lg" disabled={!selectedCrop}>
                  <Calculator className="mr-2 h-4 w-4" />
                  Calculate Water Requirements
                </Button>
              </div>

              {result && (
                <div className="bg-primary/5 rounded-2xl p-6 space-y-4">
                  <h3 className="font-bold text-foreground">Water Requirements</h3>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="font-medium">Daily:</p>
                      <p className="text-primary font-bold">{result.daily}</p>
                    </div>
                    <div>
                      <p className="font-medium">Weekly:</p>
                      <p className="text-primary font-bold">{result.weekly}</p>
                    </div>
                  </div>
                  <div className="bg-secondary/10 rounded-xl p-3">
                    <p className="text-sm text-secondary font-medium">💡 {result.savings}</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default WaterCalculator;
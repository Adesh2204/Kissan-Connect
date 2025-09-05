import React, { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Building2, Search, CheckCircle, ArrowRight, Users, DollarSign } from 'lucide-react';

const GovernmentSchemes = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const schemes = [
    {
      name: 'PM-KISAN',
      eligibility: 'All landholding farmers',
      benefits: '₹6,000 per year',
      status: 'Active',
      applicants: '11 Cr+'
    },
    {
      name: 'Crop Insurance',
      eligibility: 'All farmers',
      benefits: 'Up to 90% premium subsidy',
      status: 'Active',
      applicants: '5.5 Cr+'
    },
    {
      name: 'Soil Health Card',
      eligibility: 'All farmers',
      benefits: 'Free soil testing',
      status: 'Active',
      applicants: '22 Cr+'
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <section className="pt-24 pb-12 gradient-subtle">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-6 animate-fade-in-up">
            <div className="flex items-center justify-center space-x-3">
              <div className="gradient-hero p-3 rounded-2xl">
                <Building2 className="h-8 w-8 text-white" />
              </div>
              <h1 className="text-4xl sm:text-5xl font-bold text-foreground">
                <span className="text-gradient-hero">Government</span> Schemes
              </h1>
            </div>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Access 200+ government agricultural schemes with smart eligibility checker
            </p>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="bg-white rounded-3xl p-8 shadow-elegant">
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-foreground text-center">Search Schemes</h2>
                <div className="flex gap-4">
                  <Input
                    placeholder="Search by scheme name, crop, or state..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="rounded-2xl"
                  />
                  <Button size="lg">
                    <Search className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>

            <div className="grid gap-6">
              {schemes.map((scheme) => (
                <div key={scheme.name} className="bg-white rounded-3xl p-6 shadow-soft hover:shadow-elegant transition-all duration-300">
                  <div className="flex items-center justify-between">
                    <div className="space-y-2">
                      <h3 className="text-xl font-bold text-foreground">{scheme.name}</h3>
                      <p className="text-muted-foreground">{scheme.eligibility}</p>
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center space-x-2">
                          <DollarSign className="h-4 w-4 text-primary" />
                          <span className="text-sm font-medium">{scheme.benefits}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Users className="h-4 w-4 text-secondary" />
                          <span className="text-sm">{scheme.applicants}</span>
                        </div>
                      </div>
                    </div>
                    <Button>
                      Apply Now
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default GovernmentSchemes;
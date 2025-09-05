import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { 
  Heart,
  Target,
  Users,
  Award,
  Lightbulb,
  Shield,
  ArrowRight,
  CheckCircle,
  Globe,
  Zap
} from 'lucide-react';

const About = () => {

  const team = [
    {
      name: 'Samarth Sawhney'
    },
    {
      name: 'Adesh Shukla'
    },
    {
      name: 'Lakshya Pallwal'
    },
    {
      name: 'Kintan Jain'
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-24 pb-16 gradient-subtle">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-8 animate-fade-in-up">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
              About <span className="text-gradient-hero">Kisaan Connect</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
              Kisaan Connect is an AI-powered farming companion designed to make agriculture smarter, simpler, and more profitable for farmers. Our platform brings together tools for crop disease detection, market price insights, government schemes, and water & soil advisory – all in one place.
            </p>
            
            <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed mt-6">
              With Kisaan Connect, farmers can take better decisions, increase yield, and reduce risks, while embracing modern technology in a simple and accessible way.
            </p>
          </div>
        </div>
      </section>



      {/* Team Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
              Meet Our <span className="text-gradient-hero">Team</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Passionate experts combining deep agricultural knowledge with cutting-edge technology.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div
                key={member.name}
                className="bg-white rounded-3xl p-8 shadow-soft hover:shadow-elegant transition-all duration-300 hover-lift"
              >
                <div className="text-center space-y-4">
                  <div className="w-24 h-24 rounded-full bg-gradient-to-r from-primary to-secondary mx-auto flex items-center justify-center text-white text-2xl font-bold">
                    {member.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <h3 className="text-xl font-bold text-foreground">{member.name}</h3>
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

export default About;

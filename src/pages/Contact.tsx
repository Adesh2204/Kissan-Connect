import React, { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { 
  Mail,
  Phone,
  MapPin,
  Clock,
  MessageSquare,
  Send,
  CheckCircle,
  Globe,
  Headphones,
  Users
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const contactInfo = [
    {
      icon: Mail,
      title: 'Email Support',
      info: 'support@kisaanconnect.ai',
      description: '24/7 email support in multiple languages',
      gradient: 'gradient-hero'
    },
    {
      icon: Phone,
      title: 'Phone Support',
      info: '+91 1800-KISAAN',
      description: 'Toll-free helpline (9 AM - 6 PM IST)',
      gradient: 'gradient-success'
    },
    {
      icon: MapPin,
      title: 'Head Office',
      info: 'Bangalore, Karnataka',
      description: 'Innovation Hub, Electronic City',
      gradient: 'gradient-warm'
    },
    {
      icon: Clock,
      title: 'Support Hours',
      info: '24/7 Available',
      description: 'Round-the-clock AI-powered assistance',
      gradient: 'gradient-hero'
    }
  ];

  const supportOptions = [
    {
      icon: MessageSquare,
      title: 'General Inquiry',
      description: 'Questions about our platform and services'
    },
    {
      icon: Headphones,
      title: 'Technical Support',
      description: 'Help with using our AI tools and features'
    },
    {
      icon: Users,
      title: 'Partnership',
      description: 'Collaboration and business partnerships'
    },
    {
      icon: Globe,
      title: 'Media & Press',
      description: 'Press inquiries and media requests'
    }
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    toast({
      title: "Message Sent Successfully! 🌾",
      description: "Thank you for contacting Kisaan Connect. We'll get back to you within 24 hours.",
    });
    
    setIsSubmitting(false);
    
    // Reset form
    const form = e.target as HTMLFormElement;
    form.reset();
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-24 pb-16 gradient-subtle">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-6 animate-fade-in-up">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
              Get in <span className="text-gradient-hero">Touch</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Have questions about our AI farming solutions? Need technical support? 
              Want to partner with us? We're here to help every step of the way.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {contactInfo.map((contact, index) => (
              <div
                key={contact.title}
                className="bg-white rounded-3xl p-6 shadow-soft hover:shadow-elegant transition-all duration-300 hover-lift animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="text-center space-y-4">
                  <div className={`${contact.gradient} p-4 rounded-2xl w-fit mx-auto`}>
                    <contact.icon className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-foreground">{contact.title}</h3>
                    <p className="text-lg font-semibold text-primary mt-1">{contact.info}</p>
                    <p className="text-sm text-muted-foreground mt-2">{contact.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Support Options */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="animate-fade-in-up">
              <div className="bg-white rounded-3xl p-8 shadow-elegant">
                <div className="space-y-6">
                  <div className="text-center space-y-3">
                    <h2 className="text-2xl font-bold text-foreground">Send us a Message</h2>
                    <p className="text-muted-foreground">
                      Fill out the form below and we'll get back to you as soon as possible.
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-foreground">
                          Full Name *
                        </label>
                        <Input
                          type="text"
                          placeholder="Enter your full name"
                          required
                          className="rounded-2xl"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-foreground">
                          Phone Number
                        </label>
                        <Input
                          type="tel"
                          placeholder="+91 XXXXX XXXXX"
                          className="rounded-2xl"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">
                        Email Address *
                      </label>
                      <Input
                        type="email"
                        placeholder="your.email@example.com"
                        required
                        className="rounded-2xl"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">
                        Subject *
                      </label>
                      <Input
                        type="text"
                        placeholder="What's this about?"
                        required
                        className="rounded-2xl"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">
                        Message *
                      </label>
                      <Textarea
                        placeholder="Tell us more about your inquiry..."
                        rows={5}
                        required
                        className="rounded-2xl resize-none"
                      />
                    </div>

                    <Button
                      type="submit"
                      className="w-full"
                      size="lg"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        <>
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                          Sending Message...
                        </>
                      ) : (
                        <>
                          <Send className="mr-2 h-4 w-4" />
                          Send Message
                        </>
                      )}
                    </Button>

                    <p className="text-xs text-muted-foreground text-center">
                      By submitting this form, you agree to our privacy policy. 
                      We'll never share your information with third parties.
                    </p>
                  </form>
                </div>
              </div>
            </div>

            {/* Support Options */}
            <div className="space-y-8 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              <div className="space-y-4">
                <h2 className="text-2xl font-bold text-foreground">How can we help?</h2>
                <p className="text-muted-foreground">
                  Choose the type of support you need, and we'll connect you with the right team.
                </p>
              </div>

              <div className="space-y-4">
                {supportOptions.map((option, index) => (
                  <div
                    key={option.title}
                    className="bg-white rounded-2xl p-6 shadow-soft hover:shadow-elegant transition-all duration-300 hover-lift cursor-pointer group"
                  >
                    <div className="flex items-start space-x-4">
                      <div className="gradient-hero p-3 rounded-2xl group-hover:shadow-glow transition-all duration-300">
                        <option.icon className="h-5 w-5 text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                          {option.title}
                        </h3>
                        <p className="text-muted-foreground mt-1">{option.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* FAQ Link */}
              <div className="bg-primary/5 rounded-2xl p-6 border border-primary/10">
                <div className="flex items-start space-x-4">
                  <div className="bg-primary/10 p-3 rounded-2xl">
                    <CheckCircle className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground">Quick Answers</h3>
                    <p className="text-muted-foreground mt-1 mb-3">
                      Looking for immediate help? Check out our comprehensive FAQ section 
                      for instant answers to common questions.
                    </p>
                    <Button variant="outline" size="sm">
                      Visit FAQ Section
                    </Button>
                  </div>
                </div>
              </div>

              {/* Emergency Support */}
              <div className="bg-accent/5 rounded-2xl p-6 border border-accent/10">
                <div className="flex items-start space-x-4">
                  <div className="bg-accent/10 p-3 rounded-2xl">
                    <Phone className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground">Emergency Support</h3>
                    <p className="text-muted-foreground mt-1 mb-3">
                      Critical issue affecting your crops? Call our emergency helpline 
                      for immediate assistance from agricultural experts.
                    </p>
                    <Button variant="warm" size="sm">
                      <Phone className="mr-2 h-4 w-4" />
                      Call Emergency Line
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Response Time */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-8 animate-fade-in-up">
            <div className="space-y-4">
              <h2 className="text-3xl font-bold text-foreground">
                Our <span className="text-gradient-hero">Response Promise</span>
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                We understand that in agriculture, timing is everything. 
                Here's what you can expect when you reach out to us.
              </p>
            </div>

            <div className="grid sm:grid-cols-3 gap-8 max-w-4xl mx-auto">
              {[
                {
                  icon: MessageSquare,
                  title: 'Email Inquiries',
                  time: 'Within 24 hours',
                  description: 'Comprehensive response to your questions'
                },
                {
                  icon: Phone,
                  title: 'Phone Support',
                  time: 'Immediate',
                  description: 'Live support during business hours'
                },
                {
                  icon: Headphones,
                  title: 'Technical Issues',
                  time: 'Within 4 hours',
                  description: 'Priority support for platform issues'
                }
              ].map((promise, index) => (
                <div
                  key={promise.title}
                  className="bg-white rounded-3xl p-6 shadow-soft hover:shadow-elegant transition-all duration-300 hover-lift"
                >
                  <div className="text-center space-y-4">
                    <div className="gradient-hero p-4 rounded-2xl w-fit mx-auto">
                      <promise.icon className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-foreground">{promise.title}</h3>
                      <p className="text-xl font-bold text-primary mt-1">{promise.time}</p>
                      <p className="text-sm text-muted-foreground mt-2">{promise.description}</p>
                    </div>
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

export default Contact;
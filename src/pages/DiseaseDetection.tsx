import React, { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { FileUpload } from '@/components/ui/file-upload';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  Dna,
  Camera,
  CheckCircle,
  AlertTriangle,
  MapPin,
  Clock,
  TrendingUp,
  ArrowRight,
  Download,
  Share,
  Loader
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface AnalysisResult {
  disease: string;
  confidence: number;
  severity: string;
  crop: string;
  recommendations: string[];
  treatment: {
    chemical: string;
    dosage: string;
    frequency: string;
    precautions: string;
  };
  prevention: string[];
}

const DiseaseDetection = () => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [selectedLanguage, setSelectedLanguage] = useState('english');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const { toast } = useToast();

  const languages = [
    { value: 'english', label: 'English' },
    { value: 'hindi', label: 'हिंदी (Hindi)' },
    { value: 'punjabi', label: 'ਪੰਜਾਬੀ (Punjabi)' },
    { value: 'kannada', label: 'ಕನ್ನಡ (Kannada)' },
  ];

  const cropTypes = [
    'Wheat', 'Rice', 'Maize', 'Cotton', 'Sugarcane', 'Tomato', 
    'Potato', 'Onion', 'Soybean', 'Groundnut'
  ];

  const handleFileSelect = (file: File) => {
    setSelectedFile(file);
    setAnalysisResult(null);
  };

  const handleAnalyze = async () => {
    if (!selectedFile) {
      toast({
        title: "Please select an image",
        description: "Upload a crop image to start the analysis.",
        variant: "destructive"
      });
      return;
    }

    setIsAnalyzing(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 3000));

    // Mock analysis result
    const mockResult = {
      disease: 'Leaf Blight',
      confidence: 94,
      severity: 'Moderate',
      crop: 'Wheat',
      recommendations: [
        'Apply copper-based fungicide immediately',
        'Improve field drainage to reduce moisture',
        'Remove and destroy infected plant debris',
        'Monitor weather conditions for humidity spikes'
      ],
      treatment: {
        chemical: 'Copper Oxychloride (50% WP)',
        dosage: '2g per liter of water',
        frequency: 'Every 7-10 days',
        precautions: 'Spray during early morning or evening'
      },
      prevention: [
        'Use disease-resistant varieties',
        'Maintain proper plant spacing',
        'Ensure good air circulation',
        'Practice crop rotation'
      ]
    };

    setAnalysisResult(mockResult);
    setIsAnalyzing(false);

    toast({
      title: "Analysis Complete! 🔬",
      description: `Disease detected: ${mockResult.disease} (${mockResult.confidence}% confidence)`,
    });
  };

  const handleNewAnalysis = () => {
    setSelectedFile(null);
    setAnalysisResult(null);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-24 pb-12 gradient-subtle">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-6 animate-fade-in-up">
            <div className="flex items-center justify-center space-x-3">
              <div className="gradient-success p-3 rounded-2xl">
                <Dna className="h-8 w-8 text-white" />
              </div>
              <h1 className="text-4xl sm:text-5xl font-bold text-foreground">
                <span className="text-gradient-hero">AI Disease</span> Detection
              </h1>
            </div>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Upload crop images for instant AI-powered disease analysis. 
              Get accurate diagnosis with treatment recommendations in your preferred language.
            </p>
          </div>
        </div>
      </section>

      {/* Main Interface */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            
            {/* Upload Section */}
            <div className="space-y-8 animate-fade-in-up">
              <div className="bg-white rounded-3xl p-8 shadow-elegant">
                <div className="space-y-6">
                  <div className="text-center space-y-3">
                    <h2 className="text-2xl font-bold text-foreground">Upload Crop Image</h2>
                    <p className="text-muted-foreground">
                      Take a clear photo of the affected crop leaves or plants
                    </p>
                  </div>

                  {/* Language Selection */}
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">
                      Select Language / भाषा चुनें
                    </label>
                    <Select value={selectedLanguage} onValueChange={setSelectedLanguage}>
                      <SelectTrigger className="rounded-2xl">
                        <SelectValue placeholder="Choose language" />
                      </SelectTrigger>
                      <SelectContent>
                        {languages.map((lang) => (
                          <SelectItem key={lang.value} value={lang.value}>
                            {lang.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* File Upload */}
                  <FileUpload
                    onFileSelect={handleFileSelect}
                    accept="image/*"
                    maxSize={10}
                    disabled={isAnalyzing}
                  />

                  {/* Image Preview */}
                  {selectedFile && (
                    <div className="space-y-4">
                      <div className="relative rounded-2xl overflow-hidden">
                        <img
                          src={URL.createObjectURL(selectedFile)}
                          alt="Crop preview"
                          className="w-full h-64 object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-end">
                          <div className="p-4 text-white">
                            <p className="font-medium">{selectedFile.name}</p>
                            <p className="text-sm opacity-90">
                              {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Analyze Button */}
                  <Button
                    onClick={handleAnalyze}
                    disabled={!selectedFile || isAnalyzing}
                    className="w-full"
                    size="lg"
                  >
                    {isAnalyzing ? (
                      <>
                        <Loader className="mr-2 h-5 w-5 animate-spin" />
                        Analyzing Image...
                      </>
                    ) : (
                      <>
                        <Camera className="mr-2 h-5 w-5" />
                        Start AI Analysis
                      </>
                    )}
                  </Button>

                  {/* Processing Indicators */}
                  {isAnalyzing && (
                    <div className="space-y-4">
                      <div className="text-center">
                        <p className="text-sm text-muted-foreground">AI is analyzing your image...</p>
                      </div>
                      <div className="space-y-2">
                        {['Loading image...', 'Identifying crop type...', 'Detecting diseases...', 'Generating recommendations...'].map((step, index) => (
                          <div key={step} className="flex items-center space-x-3">
                            <div className={`w-2 h-2 rounded-full ${index < 2 ? 'bg-primary' : 'bg-muted animate-pulse'}`}></div>
                            <span className="text-sm text-muted-foreground">{step}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Feature Highlights */}
              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: TrendingUp, title: '94% Accuracy', desc: 'Industry-leading precision' },
                  { icon: Clock, title: 'Instant Results', desc: 'Analysis in seconds' },
                  { icon: MapPin, title: '38+ Crops', desc: 'Comprehensive coverage' },
                  { icon: CheckCircle, title: 'Multi-language', desc: 'Local language support' }
                ].map((feature, index) => (
                  <div key={feature.title} className="bg-white rounded-2xl p-4 shadow-soft text-center">
                    <feature.icon className="h-6 w-6 text-primary mx-auto mb-2" />
                    <p className="font-semibold text-sm text-foreground">{feature.title}</p>
                    <p className="text-xs text-muted-foreground">{feature.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Results Section */}
            <div className="animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              {!analysisResult ? (
                <div className="bg-muted/30 rounded-3xl p-8 text-center space-y-6 h-full flex flex-col justify-center">
                  <div className="gradient-success p-6 rounded-full w-fit mx-auto">
                    <Dna className="h-12 w-12 text-white" />
                  </div>
                  <div className="space-y-3">
                    <h3 className="text-xl font-bold text-foreground">AI Analysis Results</h3>
                    <p className="text-muted-foreground">
                      Upload a crop image to get instant disease detection results, 
                      treatment recommendations, and prevention tips.
                    </p>
                  </div>
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-foreground">What you'll get:</p>
                    <div className="space-y-1 text-sm text-muted-foreground">
                      <p>• Disease identification with confidence level</p>
                      <p>• Detailed treatment recommendations</p>
                      <p>• Prevention strategies</p>
                      <p>• Multi-language support</p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="bg-white rounded-3xl p-8 shadow-elegant space-y-8">
                  {/* Results Header */}
                  <div className="text-center space-y-4">
                    <div className="flex items-center justify-center space-x-3">
                      <div className={`p-3 rounded-2xl ${analysisResult.severity === 'Moderate' ? 'bg-amber-500' : 'bg-red-500'}`}>
                        <AlertTriangle className="h-6 w-6 text-white" />
                      </div>
                      <div className="text-left">
                        <h3 className="text-xl font-bold text-foreground">{analysisResult.disease} Detected</h3>
                        <p className="text-sm text-muted-foreground">
                          {analysisResult.confidence}% confidence • {analysisResult.severity} severity
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Disease Info */}
                  <div className="space-y-6">
                    <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4">
                      <h4 className="font-semibold text-amber-800 mb-2">Disease Information</h4>
                      <p className="text-amber-700 text-sm">
                        {analysisResult.disease} is a common fungal disease affecting {analysisResult.crop.toLowerCase()} crops. 
                        It typically occurs in humid conditions and can significantly impact yield if left untreated.
                      </p>
                    </div>

                    {/* Treatment */}
                    <div className="space-y-4">
                      <h4 className="text-lg font-semibold text-foreground">Treatment Recommendations</h4>
                      <div className="grid gap-3">
                        {analysisResult.recommendations.map((recommendation: string, index: number) => (
                          <div key={index} className="flex items-start space-x-3">
                            <CheckCircle className="h-5 w-5 text-secondary mt-0.5 flex-shrink-0" />
                            <span className="text-sm text-foreground">{recommendation}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Chemical Treatment */}
                    <div className="bg-primary/5 border border-primary/20 rounded-2xl p-4">
                      <h4 className="font-semibold text-primary mb-3">Chemical Treatment</h4>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <p className="font-medium text-foreground">Chemical:</p>
                          <p className="text-muted-foreground">{analysisResult.treatment.chemical}</p>
                        </div>
                        <div>
                          <p className="font-medium text-foreground">Dosage:</p>
                          <p className="text-muted-foreground">{analysisResult.treatment.dosage}</p>
                        </div>
                        <div>
                          <p className="font-medium text-foreground">Frequency:</p>
                          <p className="text-muted-foreground">{analysisResult.treatment.frequency}</p>
                        </div>
                        <div>
                          <p className="font-medium text-foreground">Best Time:</p>
                          <p className="text-muted-foreground">{analysisResult.treatment.precautions}</p>
                        </div>
                      </div>
                    </div>

                    {/* Prevention */}
                    <div className="space-y-4">
                      <h4 className="text-lg font-semibold text-foreground">Prevention Tips</h4>
                      <div className="grid gap-3">
                        {analysisResult.prevention.map((tip: string, index: number) => (
                          <div key={index} className="flex items-start space-x-3">
                            <div className="w-2 h-2 bg-secondary rounded-full mt-2 flex-shrink-0"></div>
                            <span className="text-sm text-foreground">{tip}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-col sm:flex-row gap-3 pt-4">
                      <Button className="flex-1" size="lg">
                        <Download className="mr-2 h-4 w-4" />
                        Download Report
                      </Button>
                      <Button variant="outline" className="flex-1" size="lg">
                        <Share className="mr-2 h-4 w-4" />
                        Share Results
                      </Button>
                    </div>

                    <Button
                      onClick={handleNewAnalysis}
                      variant="secondary"
                      className="w-full"
                      size="lg"
                    >
                      Analyze New Image
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Tips Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl font-bold text-foreground">
              Tips for <span className="text-gradient-hero">Better Results</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Camera,
                title: 'Clear Photography',
                tips: ['Take photos in good lighting', 'Focus on affected areas', 'Avoid blurry images', 'Include multiple angles']
              },
              {
                icon: MapPin,
                title: 'Crop Information',
                tips: ['Specify crop type accurately', 'Note growth stage', 'Mention recent weather', 'Include soil conditions']
              },
              {
                icon: Clock,
                title: 'Early Detection',
                tips: ['Monitor crops regularly', 'Check after rain/humidity', 'Look for early symptoms', 'Act on first signs']
              }
            ].map((tip, index) => (
              <div key={tip.title} className="bg-white rounded-3xl p-6 shadow-soft hover:shadow-elegant transition-all duration-300">
                <div className="text-center space-y-4">
                  <div className="gradient-success p-4 rounded-2xl w-fit mx-auto">
                    <tip.icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-foreground">{tip.title}</h3>
                  <div className="space-y-2">
                    {tip.tips.map((tipText, tipIndex) => (
                      <div key={tipIndex} className="flex items-center space-x-2 text-sm text-muted-foreground">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full flex-shrink-0"></div>
                        <span>{tipText}</span>
                      </div>
                    ))}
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

export default DiseaseDetection;
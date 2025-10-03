import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen bg-black text-white overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/30 rounded-full blur-2xl animate-pulse"></div>
        <div className="absolute top-1/3 right-1/3 w-64 h-64 bg-primary/40 rounded-full blur-xl animate-spin" style={{animationDuration: '20s'}}></div>
        <div className="absolute bottom-1/4 left-1/3 w-80 h-80 bg-accent/25 rounded-full blur-2xl animate-bounce" style={{animationDuration: '15s'}}></div>
        <div className="absolute top-1/2 left-1/2 w-72 h-72 bg-primary/30 rounded-full blur-xl animate-pulse" style={{animationDuration: '25s'}}></div>
        <div className="absolute bottom-1/3 right-1/4 w-56 h-56 bg-accent/35 rounded-full blur-2xl animate-spin" style={{animationDuration: '30s', animationDirection: 'reverse'}}></div>
        
        {/* Geometric shapes */}
        <div className="absolute top-1/5 right-1/5 w-32 h-32 border-2 border-accent/40 rotate-45 animate-spin" style={{animationDuration: '40s'}}></div>
        <div className="absolute bottom-1/5 left-1/5 w-24 h-24 border-2 border-primary/40 rotate-12 animate-pulse" style={{animationDuration: '18s'}}></div>
        <div className="absolute top-2/3 right-2/3 w-40 h-40 border-2 border-accent/30 rounded-full animate-spin" style={{animationDuration: '35s', animationDirection: 'reverse'}}></div>
      </div>
      
      {/* Main Content */}
      <div className="relative z-10 flex items-center justify-center min-h-screen">
        <div className="container text-center max-w-6xl mx-auto mobile-padding">
          <div className="animate-fade-in">
            {/* Certification Badges */}
            <div className="mb-8 md:mb-10 animate-slide-up">
              <div className="flex flex-wrap items-center justify-center gap-3 md:gap-4 px-4">
                <div className="inline-flex items-center gap-2 px-4 md:px-5 py-2.5 bg-gradient-to-r from-white/10 to-white/5 backdrop-blur-md border border-white/30 rounded-lg shadow-lg hover:border-accent/50 transition-all duration-300">
                  <svg className="w-4 h-4 md:w-5 md:h-5 text-accent" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  <span className="text-xs md:text-sm text-white font-semibold tracking-wide">
                    ISO 27001 Ready
                  </span>
                </div>
                
                <div className="inline-flex items-center gap-2 px-4 md:px-5 py-2.5 bg-gradient-to-r from-white/10 to-white/5 backdrop-blur-md border border-white/30 rounded-lg shadow-lg hover:border-accent/50 transition-all duration-300">
                  <svg className="w-4 h-4 md:w-5 md:h-5 text-accent" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-xs md:text-sm text-white font-semibold tracking-wide">
                    Microsoft Partner
                  </span>
                </div>
                
                <div className="inline-flex items-center gap-2 px-4 md:px-5 py-2.5 bg-gradient-to-r from-white/10 to-white/5 backdrop-blur-md border border-white/30 rounded-lg shadow-lg hover:border-accent/50 transition-all duration-300">
                  <svg className="w-4 h-4 md:w-5 md:h-5 text-accent" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-xs md:text-sm text-white font-semibold tracking-wide">
                    MSME Registered
                  </span>
                </div>
              </div>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white mb-6 md:mb-8 text-balance leading-tight px-4">
              <span className="text-accent">Innovate. Secure. Scale.</span>
            </h1>
            
            {/* Services Line */}
            <div className="max-w-4xl mx-auto mb-6 md:mb-8 animate-slide-up px-4">
              <p className="text-base md:text-lg lg:text-xl text-white/90 font-medium leading-relaxed">
                IT Solutions | Cloud | Digital Marketing | Cybersecurity | Managed IT
              </p>
            </div>

            {/* Tagline */}
            <div className="max-w-3xl mx-auto mb-10 md:mb-12 animate-slide-up px-4">
              <p className="text-base md:text-lg lg:text-xl text-white/80 leading-relaxed">
                Your Trusted Technology Partner for IT Infrastructure, Cloud Services, Cybersecurity, and Digital Marketing — Globally.
              </p>
            </div>
            
            {/* CTA Button */}
            <div className="animate-slide-up">
              <Link to="/contact">
              <Button 
                size="lg" 
                className="bg-accent hover:bg-accent/90 text-white px-6 md:px-8 py-4 md:py-6 text-base md:text-lg font-semibold touch-target group border-2 border-accent hover:border-accent/90 w-auto"
                data-testid="button-get-free-consultation"
              >
                Get Free Consultation
                <ArrowRight className="ml-2 h-4 w-4 md:h-5 md:w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/30 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
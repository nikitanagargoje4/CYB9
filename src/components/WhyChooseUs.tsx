import { CheckCircle, Clock, User, Users, TrendingUp, ChevronLeft, ChevronRight } from "lucide-react";
import useEmblaCarousel from "embla-carousel-react";
import { useCallback, useEffect, useState } from "react";

const WhyChooseUs = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "start",
    slidesToScroll: 1,
  });

  const [isHovered, setIsHovered] = useState(false);

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;

    const autoplayInterval = setInterval(() => {
      if (!isHovered && emblaApi) {
        emblaApi.scrollNext();
      }
    }, 3000);

    return () => clearInterval(autoplayInterval);
  }, [emblaApi, isHovered]);

  const reasons = [
    {
      icon: CheckCircle,
      title: "10+ Global Service Verticals",
      description: "Comprehensive IT solutions covering all your business needs from cloud to cybersecurity",
      badge: "14 Core Services",
    },
    {
      icon: Clock,
      title: "24/7 Support & Remote Monitoring",
      description: "Round-the-clock technical support and proactive monitoring across all time zones",
      badge: "99.9% Uptime",
    },
    {
      icon: User,
      title: "Certified Experts",
      description: "Cloud, Cybersecurity, and Microsoft 365 certified professionals at your service",
      badge: "50+ Certifications",
    },
    {
      icon: Users,
      title: "50+ Successful Projects",
      description: "Delivered globally across startups, SMEs, and enterprise clients worldwide",
      badge: "10+ Countries",
    },
    {
      icon: TrendingUp,
      title: "Proven ROI-Driven Campaigns",
      description: "Digital marketing campaigns that deliver measurable results and business growth",
      badge: "300%+ ROI Average",
    },
  ];

  return (
    <section className="relative bg-black py-16 md:py-24 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-primary/5 pointer-events-none"></div>
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
            Why Choose Us
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto mb-6"></div>
          <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto">
            Trusted by businesses worldwide for our expertise, reliability, and results-driven approach
          </p>
        </div>

        <div className="relative max-w-7xl mx-auto">
          <button
            onClick={scrollPrev}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 lg:-translate-x-6 z-20 w-10 h-10 md:w-12 md:h-12 rounded-full bg-primary/20 border border-primary/50 backdrop-blur-sm flex items-center justify-center transition-all duration-300 opacity-100 hover:bg-primary/30 hover:scale-110 cursor-pointer shadow-lg shadow-primary/20"
            aria-label="Previous slide"
          >
            <ChevronLeft className="w-5 h-5 md:w-6 md:h-6 text-white" />
          </button>

          <button
            onClick={scrollNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 lg:translate-x-6 z-20 w-10 h-10 md:w-12 md:h-12 rounded-full bg-primary/20 border border-primary/50 backdrop-blur-sm flex items-center justify-center transition-all duration-300 opacity-100 hover:bg-primary/30 hover:scale-110 cursor-pointer shadow-lg shadow-primary/20"
            aria-label="Next slide"
          >
            <ChevronRight className="w-5 h-5 md:w-6 md:h-6 text-white" />
          </button>

          <div 
            className="overflow-hidden px-2" 
            ref={emblaRef}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            <div className="flex -ml-4">
              {reasons.map((reason, index) => {
                const IconComponent = reason.icon;
                return (
                  <div
                    key={index}
                    className="pl-4 w-full md:w-1/2 lg:w-1/3 flex-shrink-0"
                  >
                    <div className="group relative h-full p-6 md:p-8 lg:p-10 rounded-xl bg-gradient-to-br from-[#1e3a5f] to-[#142a47] border border-blue-900/50 transition-all duration-500 hover:border-blue-500/70 hover:shadow-2xl hover:shadow-blue-500/30 hover:-translate-y-2 cursor-pointer backdrop-blur-sm">
                      <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-blue-500/0 to-blue-500/0 group-hover:from-blue-500/5 group-hover:to-purple-500/5 transition-all duration-500"></div>
                      
                      <div className="relative z-10">
                        <div className="mb-6">
                          <div className="inline-flex items-center justify-center w-16 h-16 rounded-xl bg-gradient-to-br from-primary/30 to-blue-600/30 border border-primary/40 transition-all duration-500 group-hover:bg-gradient-to-br group-hover:from-primary/50 group-hover:to-blue-500/50 group-hover:scale-110 group-hover:rotate-3 shadow-lg shadow-primary/20">
                            <IconComponent className="w-8 h-8 text-primary transition-all duration-500 group-hover:text-blue-200 group-hover:scale-110" />
                          </div>
                        </div>

                        <h3 className="text-xl md:text-2xl font-bold text-white mb-4 group-hover:text-blue-300 transition-colors duration-300">
                          {reason.title}
                        </h3>

                        <p className="text-gray-400 text-base leading-relaxed mb-6 group-hover:text-gray-300 transition-colors duration-300">
                          {reason.description}
                        </p>

                        <div className="inline-block">
                          <span className="px-4 py-2 rounded-full bg-primary/10 border border-primary/30 text-sm font-semibold text-primary group-hover:bg-primary/20 group-hover:text-blue-200 group-hover:border-primary/50 transition-all duration-300">
                            {reason.badge}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex justify-center gap-2 mt-8">
            {reasons.map((_, index) => (
              <button
                key={index}
                onClick={() => emblaApi?.scrollTo(index)}
                className="w-2 h-2 rounded-full bg-primary/30 hover:bg-primary/60 transition-all duration-300 cursor-pointer"
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;

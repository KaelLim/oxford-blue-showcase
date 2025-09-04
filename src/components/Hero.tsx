import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
import heroCampus from "@/assets/hero-campus.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Enhanced Background with Parallax Effect */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-oxford-blue-dark via-oxford-blue to-oxford-blue-light opacity-95"></div>
        <img 
          src={heroCampus} 
          alt="Academic campus with historic buildings and students" 
          className="w-full h-full object-cover mix-blend-overlay"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20"></div>
        
        {/* Geometric Overlay */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 border border-white/20 rotate-45 transform"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 border border-white/10 rotate-12 transform"></div>
        </div>
      </div>

      {/* Professional Content Layout */}
      <div className="relative z-20 text-center text-white px-6 max-w-6xl mx-auto">
        <div className="mb-8">
          <div className="inline-flex items-center px-4 py-2 rounded-full glass-morphism mb-6">
            <span className="text-sm font-medium tracking-wide">OXFORD ACADEMIC INSTITUTE</span>
          </div>
          
          <h1 className="text-6xl md:text-8xl font-bold mb-6 tracking-tight leading-tight">
            Excellence in
            <span className="block text-gradient bg-gradient-to-r from-oxford-gold to-oxford-cream"> Academic Research</span>
          </h1>
        </div>
        
        <p className="text-xl md:text-2xl mb-12 text-white/90 leading-relaxed max-w-3xl mx-auto font-light">
          推動知識前沿，培育學術菁英，致力於創造改變世界的研究成果
          <span className="block mt-2 text-lg text-white/75 italic">
            Advancing the frontiers of knowledge and cultivating academic excellence
          </span>
        </p>

        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
          <Button size="lg" className="professional-button px-10 py-4 text-lg font-semibold bg-oxford-gold hover:bg-oxford-gold/90 text-oxford-blue border-0 shadow-elegant">
            探索研究領域
          </Button>
          <Button size="lg" variant="outline" className="professional-button glass-morphism px-10 py-4 text-lg font-semibold text-white border-white/30 hover:bg-white/10">
            最新活動資訊
          </Button>
        </div>

        {/* Professional Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto mb-16">
          <div className="text-center">
            <div className="text-3xl font-bold text-oxford-gold mb-2">50+</div>
            <div className="text-sm text-white/80 uppercase tracking-wide">Research Projects</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-oxford-gold mb-2">15+</div>
            <div className="text-sm text-white/80 uppercase tracking-wide">Publications</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-oxford-gold mb-2">30+</div>
            <div className="text-sm text-white/80 uppercase tracking-wide">Years Experience</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-oxford-gold mb-2">10+</div>
            <div className="text-sm text-white/80 uppercase tracking-wide">Global Partners</div>
          </div>
        </div>

        {/* Enhanced Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
          <div className="flex flex-col items-center animate-bounce">
            <span className="text-xs text-white/60 mb-2 uppercase tracking-wider">Scroll to explore</span>
            <ChevronDown size={28} className="text-white/70" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
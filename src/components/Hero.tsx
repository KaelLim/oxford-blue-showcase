import { Button } from "@/components/ui/button";
import { ChevronDown, BookOpen, Award, Globe, GraduationCap, Loader2 } from "lucide-react";
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { supabase } from "@/utils/supabase";
import heroCampus from "@/assets/hero-campus.jpg";

interface HeroData {
  tagline: string;
  name: string;
  name_english?: string;
  name_chinese?: string;
  position: string;
  research_focus: string;
  cta_primary: string;
  cta_secondary: string;
  scroll_text: string;
  stats: {
    books: { number: string; label: string };
    experience: { number: string; label: string };
    lectures: { number: string; label: string };
    education: { number: string; label: string };
  };
}

const Hero = () => {
  const { i18n } = useTranslation();
  const [heroData, setHeroData] = useState<HeroData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchHeroData();
  }, []);

  const fetchHeroData = async () => {
    try {
      setLoading(true);
      
      const { data, error } = await supabase
        .from('site_settings')
        .select('data_zh, data_en')
        .eq('section', 'hero')
        .single();

      if (error) {
        throw error;
      }

      // Get data based on current language
      const selectedData = i18n.language === 'en' ? data.data_en : data.data_zh;
      setHeroData(selectedData as HeroData);
      
    } catch (error) {
      console.error('Error fetching hero data:', error);
      
      // Fallback data
      const fallbackData: HeroData = {
        tagline: i18n.language === 'en' ? 'Scholar · Author · Educator' : '學者 · 作家 · 教育家',
        name: i18n.language === 'en' ? 'Dr. Rey-Sheng Her' : '何日生 博士',
        position: i18n.language === 'en' 
          ? 'Associate Professor at Tzu Chi University · Deputy CEO of Tzu Chi Foundation'
          : '慈濟大學副教授 · 慈濟基金會副執行長',
        research_focus: i18n.language === 'en'
          ? 'Specializing in Religious Sociology, Altruism and Social Innovation'
          : '專研宗教社會學、利他主義與社會創新',
        cta_primary: i18n.language === 'en' ? 'Get to Know Dr. Her' : '認識何博士',
        cta_secondary: i18n.language === 'en' ? 'Works & Research' : '著作與研究',
        scroll_text: i18n.language === 'en' ? 'Scroll Down' : '向下瀏覽',
        stats: {
          books: { 
            number: "20+", 
            label: i18n.language === 'en' ? "Academic Works" : "學術著作" 
          },
          experience: { 
            number: "30+", 
            label: i18n.language === 'en' ? "Years of Research Experience" : "年研究經驗" 
          },
          lectures: { 
            number: "50+", 
            label: i18n.language === 'en' ? "International Lectures" : "國際演講" 
          },
          education: { 
            number: i18n.language === 'en' ? "Oxford" : "牛津", 
            label: i18n.language === 'en' ? "PhD Graduate" : "大學博士" 
          }
        }
      };
      setHeroData(fallbackData);
    } finally {
      setLoading(false);
    }
  };

  // Refetch data when language changes
  useEffect(() => {
    if (heroData) {
      fetchHeroData();
    }
  }, [i18n.language]);

  if (loading) {
    return (
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-br from-oxford-blue-dark via-oxford-blue to-oxford-blue-light opacity-95"></div>
        </div>
        <div className="relative z-20 text-center text-white">
          <Loader2 className="w-12 h-12 mx-auto animate-spin mb-4" />
          <p className="text-lg">載入中...</p>
        </div>
      </section>
    );
  }

  if (!heroData) {
    return null;
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Enhanced Background with Parallax Effect */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-oxford-blue-dark via-oxford-blue to-oxford-blue-light opacity-95"></div>
        <img 
          src={heroCampus} 
          alt="Academic background" 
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
            <span className="text-sm font-medium tracking-wide">{heroData.tagline}</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight leading-tight">
            {heroData.name}
            {heroData.name_english && (
              <span className="block text-3xl md:text-4xl mt-4 font-normal text-oxford-gold">
                {heroData.name_english}
              </span>
            )}
            {heroData.name_chinese && (
              <span className="block text-3xl md:text-4xl mt-4 font-normal text-oxford-gold">
                {heroData.name_chinese}
              </span>
            )}
          </h1>
        </div>
        
        <p className="text-xl md:text-2xl mb-12 text-white/90 leading-relaxed max-w-3xl mx-auto font-light">
          {heroData.position}
          <span className="block mt-2 text-lg text-white/75">
            {heroData.research_focus}
          </span>
        </p>

        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
          <Button 
            size="lg" 
            className="professional-button px-10 py-4 text-lg font-semibold bg-oxford-gold hover:bg-oxford-gold/90 text-oxford-blue border-0 shadow-elegant"
            onClick={() => document.getElementById('about-section')?.scrollIntoView({ behavior: 'smooth' })}
          >
            {heroData.cta_primary}
          </Button>
          <Button 
            size="lg" 
            variant="outline" 
            className="professional-button glass-morphism px-10 py-4 text-lg font-semibold text-white border-white/30 hover:bg-white/10"
            onClick={() => window.location.href = '/publications'}
          >
            {heroData.cta_secondary}
          </Button>
        </div>

        {/* Professional Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto mb-16">
          <div className="text-center group hover:scale-105 transition-transform">
            <BookOpen className="w-8 h-8 mx-auto mb-2 text-oxford-gold" />
            <div className="text-3xl font-bold text-oxford-gold mb-2">{heroData.stats.books.number}</div>
            <div className="text-sm text-white/80 uppercase tracking-wide">{heroData.stats.books.label}</div>
          </div>
          <div className="text-center group hover:scale-105 transition-transform">
            <Award className="w-8 h-8 mx-auto mb-2 text-oxford-gold" />
            <div className="text-3xl font-bold text-oxford-gold mb-2">{heroData.stats.experience.number}</div>
            <div className="text-sm text-white/80 uppercase tracking-wide">{heroData.stats.experience.label}</div>
          </div>
          <div className="text-center group hover:scale-105 transition-transform">
            <Globe className="w-8 h-8 mx-auto mb-2 text-oxford-gold" />
            <div className="text-3xl font-bold text-oxford-gold mb-2">{heroData.stats.lectures.number}</div>
            <div className="text-sm text-white/80 uppercase tracking-wide">{heroData.stats.lectures.label}</div>
          </div>
          <div className="text-center group hover:scale-105 transition-transform">
            <GraduationCap className="w-8 h-8 mx-auto mb-2 text-oxford-gold" />
            <div className="text-3xl font-bold text-oxford-gold mb-2">{heroData.stats.education.number}</div>
            <div className="text-sm text-white/80 uppercase tracking-wide">{heroData.stats.education.label}</div>
          </div>
        </div>

        {/* Enhanced Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
          <div className="flex flex-col items-center animate-bounce">
            <span className="text-xs text-white/60 mb-2 uppercase tracking-wider">{heroData.scroll_text}</span>
            <ChevronDown size={28} className="text-white/70" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from 'react-i18next';
import LanguageSwitcher from "./LanguageSwitcher";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { t } = useTranslation();

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <header className="academic-hero sticky top-0 z-50 backdrop-blur-sm">
      <div className="container mx-auto px-6 py-5 relative z-10">
        <div className="flex items-center justify-between">
          {/* Enhanced Professional Logo */}
          <Link to="/" className="flex items-center space-x-4 group">
            <div className="relative">
              <div className="w-14 h-14 glass-morphism rounded-full flex items-center justify-center border border-white/30 group-hover:border-oxford-gold/50 transition-all duration-300">
                <span className="text-white font-bold text-xl tracking-tight">何</span>
              </div>
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-oxford-gold rounded-full border-2 border-white opacity-90"></div>
            </div>
            <div className="text-white">
              <h1 className="text-xl font-bold tracking-tight group-hover:text-oxford-gold transition-colors">何日生博士</h1>
              <p className="text-xs text-white/80 uppercase tracking-wider font-medium">Dr. Rey-Sheng Her</p>
            </div>
          </Link>

          {/* Professional Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            <Link 
              to="/about" 
              className="relative text-white/90 hover:text-white transition-all duration-300 font-medium tracking-wide group cursor-pointer"
            >
              <span>{t('nav.about')}</span>
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-oxford-gold transition-all duration-300 group-hover:w-full"></span>
            </Link>
            <a 
              href="#news" 
              className="relative text-white/90 hover:text-white transition-all duration-300 font-medium tracking-wide group cursor-pointer"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('news')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              <span>{t('nav.activities')}</span>
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-oxford-gold transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a 
              href="#media" 
              className="relative text-white/90 hover:text-white transition-all duration-300 font-medium tracking-wide group cursor-pointer"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('media')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              <span>{t('nav.videos')}</span>
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-oxford-gold transition-all duration-300 group-hover:w-full"></span>
            </a>
            <Link 
              to="/publications" 
              className="relative text-white/90 hover:text-white transition-all duration-300 font-medium tracking-wide group cursor-pointer"
            >
              <span>{t('nav.publications')}</span>
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-oxford-gold transition-all duration-300 group-hover:w-full"></span>
            </Link>
            <a 
              href="#contact" 
              className="relative text-white/90 hover:text-white transition-all duration-300 font-medium tracking-wide group cursor-pointer"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              <span>{t('nav.contact')}</span>
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-oxford-gold transition-all duration-300 group-hover:w-full"></span>
            </a>
            <LanguageSwitcher variant="ghost" size="sm" />
            <Button className="professional-button ml-2 bg-oxford-gold hover:bg-oxford-gold/90 text-oxford-blue font-semibold px-6 py-2 shadow-elegant border-0">
              {t('nav.contactMe')}
            </Button>
          </nav>

          {/* Enhanced Mobile Menu Button */}
          <button 
            onClick={toggleMenu}
            className="lg:hidden glass-morphism p-3 rounded-lg border border-white/30 hover:border-oxford-gold/50 transition-all duration-300"
          >
            <div className="relative w-6 h-6">
              <span className={`absolute left-0 top-1 w-6 h-0.5 bg-white transition-all duration-300 ${isMenuOpen ? 'rotate-45 top-3' : ''}`}></span>
              <span className={`absolute left-0 top-3 w-6 h-0.5 bg-white transition-all duration-300 ${isMenuOpen ? 'opacity-0' : ''}`}></span>
              <span className={`absolute left-0 top-5 w-6 h-0.5 bg-white transition-all duration-300 ${isMenuOpen ? '-rotate-45 top-3' : ''}`}></span>
            </div>
          </button>
        </div>

        {/* Enhanced Mobile Navigation */}
        <div className={`lg:hidden transition-all duration-300 overflow-hidden ${isMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
          <nav className="mt-6 pt-6 border-t border-white/20">
            <div className="flex flex-col space-y-6">
              <Link to="/about" className="text-white/90 hover:text-oxford-gold transition-colors py-2 font-medium tracking-wide cursor-pointer">關於我</Link>
              <a 
                href="#news" 
                className="text-white/90 hover:text-oxford-gold transition-colors py-2 font-medium tracking-wide cursor-pointer"
                onClick={(e) => {
                  e.preventDefault();
                  setIsMenuOpen(false);
                  document.getElementById('news')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >學術活動</a>
              <a 
                href="#media" 
                className="text-white/90 hover:text-oxford-gold transition-colors py-2 font-medium tracking-wide cursor-pointer"
                onClick={(e) => {
                  e.preventDefault();
                  setIsMenuOpen(false);
                  document.getElementById('media')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >演講影片</a>
              <Link to="/publications" className="text-white/90 hover:text-oxford-gold transition-colors py-2 font-medium tracking-wide cursor-pointer">出版著作</Link>
              <a 
                href="#contact" 
                className="text-white/90 hover:text-oxford-gold transition-colors py-2 font-medium tracking-wide cursor-pointer"
                onClick={(e) => {
                  e.preventDefault();
                  setIsMenuOpen(false);
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >聯絡資訊</a>
              <Button className="professional-button self-start mt-4 bg-oxford-gold hover:bg-oxford-gold/90 text-oxford-blue font-semibold px-6 py-2 shadow-elegant border-0">
                聯絡我
              </Button>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <header className="academic-hero sticky top-0 z-50">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center border border-white/20">
              <span className="text-white font-bold text-xl">OA</span>
            </div>
            <div className="text-white">
              <h1 className="text-xl font-bold">Oxford Academic</h1>
              <p className="text-xs text-white/80">Institute of Excellence</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link to="/about" className="text-white/90 hover:text-white transition-colors">關於我們</Link>
            <a href="#news" className="text-white/90 hover:text-white transition-colors">活動訊息</a>
            <a href="#media" className="text-white/90 hover:text-white transition-colors">影音視頻</a>
            <Link to="/publications" className="text-white/90 hover:text-white transition-colors">出版著作</Link>
            <a href="#contact" className="text-white/90 hover:text-white transition-colors">聯絡我們</a>
            <Button variant="secondary" size="sm" className="ml-4">
              活動報名
            </Button>
          </nav>

          {/* Mobile Menu Button */}
          <button 
            onClick={toggleMenu}
            className="md:hidden text-white p-2"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden mt-4 pt-4 border-t border-white/20">
            <div className="flex flex-col space-y-4">
              <Link to="/about" className="text-white/90 hover:text-white transition-colors py-2">關於我們</Link>
              <a href="#news" className="text-white/90 hover:text-white transition-colors py-2">活動訊息</a>
              <a href="#media" className="text-white/90 hover:text-white transition-colors py-2">影音視頻</a>
              <Link to="/publications" className="text-white/90 hover:text-white transition-colors py-2">出版著作</Link>
              <a href="#contact" className="text-white/90 hover:text-white transition-colors py-2">聯絡我們</a>
              <Button variant="secondary" size="sm" className="self-start mt-2">
                活動報名
              </Button>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
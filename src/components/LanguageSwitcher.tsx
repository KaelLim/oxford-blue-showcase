import { Button } from "@/components/ui/button";
import { useTranslation } from 'react-i18next';
import { useState } from 'react';

const LanguageSwitcher = ({ variant = "ghost", size = "sm" }: { variant?: "outline" | "ghost" | "default", size?: "sm" | "default" }) => {
  const { i18n } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);

  const languages = [
    { code: 'zh', name: '中文', flag: '🇹🇼' },
    { code: 'en', name: 'EN', flag: '🇺🇸' }
  ];

  const currentLanguage = languages.find(lang => lang.code === i18n.language) || languages[0];

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
    // localStorage saving is handled by i18n event listener
    setIsOpen(false);
  };

  return (
    <div className="relative">
      <Button 
        variant={variant} 
        size={size} 
        className="text-white hover:text-oxford-gold transition-colors"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="text-sm">{currentLanguage.flag} {currentLanguage.name}</span>
      </Button>
      
      {isOpen && (
        <>
          {/* Backdrop */}
          <div 
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          />
          
          {/* Dropdown Content */}
          <div className="absolute right-0 top-full mt-2 z-50 min-w-[120px] overflow-hidden rounded-md border bg-white shadow-lg">
            {languages.map((language) => (
              <button
                key={language.code}
                onClick={() => changeLanguage(language.code)}
                className={`w-full flex items-center px-3 py-2 text-sm text-left transition-colors hover:bg-gray-100 ${
                  i18n.language === language.code 
                    ? 'bg-oxford-gold/10 text-oxford-blue font-medium' 
                    : 'text-gray-700'
                }`}
              >
                <span className="mr-2">{language.flag}</span>
                <span>{language.name}</span>
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default LanguageSwitcher;
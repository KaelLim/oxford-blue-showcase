import { useTranslation } from 'react-i18next';

const About = () => {
  const { t } = useTranslation();

  return (
    <section id="about-section" className="professional-section bg-gradient-subtle">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-12 max-w-4xl mx-auto">
          
          <h2 className="text-5xl lg:text-6xl font-display font-bold mb-6 text-oxford-blue">
            {t('about.title')}
            <span className="block text-2xl lg:text-3xl font-normal text-oxford-blue-muted mt-4 font-academic">
              {t('about.subtitle')}
            </span>
          </h2>
          
          <div className="space-y-6">
            <p className="text-xl lg:text-2xl text-oxford-charcoal leading-relaxed font-light">
              {t('about.intro1')}
            </p>
            <p className="text-lg text-oxford-blue-muted leading-relaxed">
              {t('about.intro2')}
            </p>
          </div>

          {/* Call to Action Buttons - Centered */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-12">
            <button 
              className="professional-button px-8 py-4 bg-oxford-blue text-white rounded-xl font-semibold shadow-elegant hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
              onClick={() => window.location.href = '/about'}
            >
              {t('about.fullBio')}
            </button>
            <button 
              className="professional-button px-8 py-4 border-2 border-oxford-blue text-oxford-blue rounded-xl font-semibold hover:bg-oxford-blue hover:text-white transition-all duration-300"
              onClick={() => window.location.href = '/publications'}
            >
              {t('about.academicWorks')}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
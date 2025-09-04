import { Card, CardContent } from "@/components/ui/card";
import { BookOpen, Users, Award, Globe } from "lucide-react";
import aboutScholars from "@/assets/about-scholars.jpg";

const About = () => {
  const features = [
    {
      icon: <BookOpen className="w-8 h-8 text-accent" />,
      title: "學術研究",
      description: "致力於前沿學術研究，推動知識創新與學科發展，培養具有國際視野的研究人才。"
    },
    {
      icon: <Users className="w-8 h-8 text-accent" />,
      title: "國際合作",
      description: "與全球頂尖學術機構建立合作關係，促進國際學術交流與文化理解。"
    },
    {
      icon: <Award className="w-8 h-8 text-accent" />,
      title: "卓越成就",
      description: "我們的研究成果獲得國際認可，多項研究計畫獲得重要獎項與資助。"
    },
    {
      icon: <Globe className="w-8 h-8 text-accent" />,
      title: "社會影響",
      description: "運用學術研究成果解決實際問題，為社會進步與人類福祉做出貢獻。"
    }
  ];

  return (
    <section id="about" className="professional-section bg-gradient-subtle">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center px-6 py-3 rounded-full glass-morphism mb-8">
            <span className="text-sm font-semibold tracking-wider text-oxford-blue uppercase">About Us</span>
          </div>
          
          <h2 className="text-5xl lg:text-6xl font-display font-bold mb-6 text-oxford-blue">
            關於我們
            <span className="block text-2xl lg:text-3xl font-normal text-oxford-blue-muted mt-4 font-academic">
              About Oxford Academic Institute
            </span>
          </h2>
          
          <div className="max-w-4xl mx-auto">
            <p className="text-xl lg:text-2xl text-oxford-charcoal leading-relaxed font-light">
              Oxford Academic Institute 是一所致力於推動學術卓越與知識創新的頂尖研究機構
            </p>
            <p className="text-lg text-oxford-blue-muted mt-4 leading-relaxed">
              我們秉承著嚴謹的學術精神，致力於培養下一代學術領袖，並透過跨學科的研究合作，解決當今世界面臨的複雜挑戰
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-20 items-center">
          {/* Enhanced Image Section */}
          <div className="relative lg:order-2">
            <div className="relative">
              <div className="academic-card rounded-3xl overflow-hidden shadow-elegant">
                <img 
                  src={aboutScholars} 
                  alt="Academic scholars in discussion at the institute" 
                  className="w-full h-[500px] object-cover transform hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-oxford-blue/20 to-transparent"></div>
              </div>
              
              {/* Professional Decorative Elements */}
              <div className="absolute -top-8 -right-8 w-32 h-32 bg-oxford-gold/20 rounded-full blur-xl"></div>
              <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-oxford-blue/20 rounded-full"></div>
              
              {/* Achievement Badge */}
              <div className="absolute top-6 left-6 glass-morphism rounded-2xl p-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-oxford-blue mb-1">30+</div>
                  <div className="text-xs text-oxford-blue-muted uppercase tracking-wide">Years Excellence</div>
                </div>
              </div>
            </div>
          </div>

          {/* Enhanced Content Section */}
          <div className="lg:order-1">
            <div className="grid gap-8">
              {features.map((feature, index) => (
                <div 
                  key={index} 
                  className="group academic-card p-8 rounded-2xl border-none bg-white/80 backdrop-blur-sm hover:bg-white transition-all duration-500"
                >
                  <div className="flex items-start space-x-6">
                    <div className="flex-shrink-0 p-3 rounded-xl bg-oxford-gold/10 group-hover:bg-oxford-gold/20 transition-colors duration-300">
                      {feature.icon}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-oxford-blue mb-3 group-hover:text-oxford-blue-light transition-colors">
                        {feature.title}
                      </h3>
                      <p className="text-oxford-charcoal leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Call to Action */}
            <div className="mt-12 pt-8 border-t border-oxford-stone">
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="professional-button px-8 py-4 bg-oxford-blue text-white rounded-xl font-semibold shadow-elegant hover:shadow-2xl hover:-translate-y-1 transition-all duration-300">
                  了解更多
                </button>
                <button className="professional-button px-8 py-4 border-2 border-oxford-blue text-oxford-blue rounded-xl font-semibold hover:bg-oxford-blue hover:text-white transition-all duration-300">
                  聯絡我們
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
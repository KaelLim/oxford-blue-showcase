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
    <section id="about" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-primary">
              關於我們
              <span className="block text-2xl font-normal text-muted-foreground mt-2">
                About Oxford Academic Institute
              </span>
            </h2>
            
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Oxford Academic Institute 是一所致力於推動學術卓越與知識創新的頂尖研究機構。我們秉承著嚴謹的學術精神，致力於培養下一代學術領袖，並透過跨學科的研究合作，解決當今世界面臨的複雜挑戰。
            </p>

            <div className="grid sm:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <Card key={index} className="academic-card p-6 border-none">
                  <CardContent className="p-0">
                    <div className="flex items-start space-x-4">
                      <div className="flex-shrink-0">
                        {feature.icon}
                      </div>
                      <div>
                        <h3 className="font-semibold text-primary mb-2">{feature.title}</h3>
                        <p className="text-sm text-muted-foreground">{feature.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="academic-card rounded-2xl overflow-hidden">
              <img 
                src={aboutScholars} 
                alt="Academic scholars in discussion at the institute" 
                className="w-full h-96 object-cover"
              />
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-accent/20 rounded-full"></div>
            <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-primary/20 rounded-full"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { Mail, Phone, MapPin, ExternalLink, BookOpen, Users, Calendar } from "lucide-react";

const Footer = () => {
  const quickLinks = [
    { name: "關於我們", href: "#about" },
    { name: "活動訊息", href: "#news" },
    { name: "影音視頻", href: "#media" },
    { name: "出版著作", href: "#publications" },
    { name: "活動報名", href: "#registration" },
    { name: "聯絡我們", href: "#contact" }
  ];

  const academicLinks = [
    { name: "研究中心", href: "#", icon: <BookOpen className="w-4 h-4" /> },
    { name: "學術期刊", href: "#", icon: <ExternalLink className="w-4 h-4" /> },
    { name: "國際合作", href: "#", icon: <Users className="w-4 h-4" /> },
    { name: "學術會議", href: "#", icon: <Calendar className="w-4 h-4" /> }
  ];

  const partnerUniversities = [
    "Oxford University",
    "Harvard University", 
    "Cambridge University",
    "Stanford University",
    "MIT",
    "台灣大學"
  ];

  return (
    <footer className="academic-hero text-white">
      <div className="container mx-auto px-6 py-16">
        <div className="grid lg:grid-cols-4 gap-12">
          {/* Institution Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center border border-white/20">
                <span className="text-white font-bold text-xl">OA</span>
              </div>
              <div>
                <h3 className="text-xl font-bold">Oxford Academic</h3>
                <p className="text-sm text-white/80">Institute of Excellence</p>
              </div>
            </div>
            
            <p className="text-white/90 leading-relaxed mb-6">
              致力於推動學術卓越與知識創新的頂尖研究機構，培養下一代學術領袖，解決當今世界面臨的複雜挑戶。
            </p>

            <div className="space-y-3 text-sm">
              <div className="flex items-center text-white/80">
                <MapPin className="w-4 h-4 mr-3 flex-shrink-0" />
                <span>台北市大安區學術路123號</span>
              </div>
              <div className="flex items-center text-white/80">
                <Phone className="w-4 h-4 mr-3 flex-shrink-0" />
                <span>+886-2-1234-5678</span>
              </div>
              <div className="flex items-center text-white/80">
                <Mail className="w-4 h-4 mr-3 flex-shrink-0" />
                <span>info@oxfordacademic.edu.tw</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6">快速導覽</h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a 
                    href={link.href} 
                    className="text-white/80 hover:text-white transition-colors text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Academic Resources */}
          <div>
            <h4 className="text-lg font-semibold mb-6">學術資源</h4>
            <ul className="space-y-3">
              {academicLinks.map((link, index) => (
                <li key={index}>
                  <a 
                    href={link.href} 
                    className="flex items-center text-white/80 hover:text-white transition-colors text-sm group"
                  >
                    <span className="mr-2 group-hover:text-accent transition-colors">
                      {link.icon}
                    </span>
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <h5 className="font-medium mb-4 text-white">合作夥伴</h5>
              <div className="grid grid-cols-2 gap-2 text-xs text-white/70">
                {partnerUniversities.map((university, index) => (
                  <div key={index} className="truncate">
                    {university}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Newsletter & Social */}
          <div>
            <h4 className="text-lg font-semibold mb-6">訂閱通訊</h4>
            <p className="text-white/80 text-sm mb-4">
              訂閱我們的電子報，獲得最新學術資訊與活動通知。
            </p>
            
            <div className="space-y-3">
              <div className="flex">
                <input 
                  type="email" 
                  placeholder="請輸入您的電子信箱"
                  className="flex-1 px-3 py-2 text-sm bg-white/10 border border-white/20 rounded-l-md text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-accent"
                />
                <Button 
                  size="sm" 
                  className="bg-accent hover:bg-accent/90 text-primary rounded-l-none"
                >
                  訂閱
                </Button>
              </div>
            </div>

            <div className="mt-8">
              <h5 className="font-medium mb-4 text-white">相關連結</h5>
              <div className="flex flex-wrap gap-2">
                <Button variant="outline" size="sm" className="text-xs bg-white/10 border-white/20 text-white hover:bg-white/20">
                  學術倫理
                </Button>
                <Button variant="outline" size="sm" className="text-xs bg-white/10 border-white/20 text-white hover:bg-white/20">
                  隱私政策
                </Button>
                <Button variant="outline" size="sm" className="text-xs bg-white/10 border-white/20 text-white hover:bg-white/20">
                  使用條款
                </Button>
                <Button variant="outline" size="sm" className="text-xs bg-white/10 border-white/20 text-white hover:bg-white/20">
                  網站地圖
                </Button>
              </div>
            </div>
          </div>
        </div>

        <Separator className="my-12 bg-white/20" />

        <div className="flex flex-col md:flex-row items-center justify-between">
          <p className="text-white/70 text-sm">
            © 2024 Oxford Academic Institute. All rights reserved.
          </p>
          <div className="flex items-center space-x-6 mt-4 md:mt-0">
            <span className="text-white/70 text-sm">
              Follow us:
            </span>
            <div className="flex space-x-4">
              <Button variant="ghost" size="sm" className="text-white/70 hover:text-white p-2">
                <ExternalLink className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="sm" className="text-white/70 hover:text-white p-2">
                <Mail className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="sm" className="text-white/70 hover:text-white p-2">
                <BookOpen className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
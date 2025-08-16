import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Mail, Phone, GraduationCap, Award, BookOpen, Users, Globe, Building, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

const About = () => {
  const positions = [
    "浙江大學善文明中心聯席主任",
    "南京大學哲學院客座教授", 
    "北京大學世界善文明研究項目共同發起人",
    "哈佛大學文理學院CAMLab特聘學者",
    "加州大學柏克利分校HAAS商學院資深顧問",
    "慈濟基金會副執行長"
  ];

  const visitingScholar = [
    "哈佛大學甘迺迪學院",
    "牛津大學",
    "劍橋大學", 
    "哥倫比亞大學"
  ];

  const researchAreas = [
    "善經濟",
    "善治理", 
    "利他心靈",
    "善文明",
    "佛教哲學"
  ];

  const collaboratingUniversities = [
    "哈佛大學", "牛津大學", "劍橋大學", "北京大學", "普林斯頓大學",
    "倫敦大學", "日本東京大學", "加州大學伯克利分校", "南京大學",
    "英屬哥倫比亞大學", "法國東方語言文化學院", "台灣大學"
  ];

  const publications = [
    "《善經濟》", "《善治理》", "《利他到覺悟》", "《證嚴上人佛教思想研究》",
    "《建構式新聞》", "《慈濟學概論》", "《一個詩人的誕生》", "《一念間》",
    "《慈濟實踐美學》", "《清水之愛：見證骨髓移植發展史》"
  ];

  const awards = [
    {
      book: "《善經濟》",
      awards: [
        "中國「社會企業論壇」年度特殊研究獎（2020）",
        "第45屆台灣金鼎獎優良出版品（2021）", 
        "美國捨衛國基金會首屆人文獎（2022）",
        "溫暖滿人間信仰力量獎（2023）"
      ]
    }
  ];

  const contactInfo = [
    { icon: <Mail className="w-4 h-4" />, label: "Email", value: "reyrsh@gmail.com" },
    { icon: <Mail className="w-4 h-4" />, label: "Tzu Chi", value: "rey_her@tzuchi.org.tw" },
    { icon: <Mail className="w-4 h-4" />, label: "Harvard", value: "reysheng_her@fas.harvard.edu" },
    { icon: <Phone className="w-4 h-4" />, label: "Mobile", value: "+886-931-044-728" }
  ];

  return (
    <div className="min-h-screen bg-secondary/20">
      {/* Header */}
      <div className="academic-hero">
        <div className="container mx-auto px-6 py-8">
          <div className="flex items-center justify-between text-white">
            <div>
              <Button variant="ghost" size="sm" className="text-white/90 hover:text-white mb-4" asChild>
                <Link to="/">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  返回首頁
                </Link>
              </Button>
              <h1 className="text-4xl md:text-5xl font-bold mb-2">關於我們</h1>
              <p className="text-xl text-white/90">About Our Leadership</p>
            </div>
            <div className="hidden md:block w-24 h-24 bg-white/10 rounded-full border border-white/20 flex items-center justify-center">
              <GraduationCap className="w-12 h-12 text-white" />
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-16">
        {/* Main Profile Section */}
        <div className="grid lg:grid-cols-3 gap-12 mb-16">
          {/* Profile Image and Basic Info */}
          <div className="lg:col-span-1">
            <Card className="academic-card">
              <CardContent className="p-8 text-center">
                <div className="w-48 h-48 mx-auto mb-6 bg-muted rounded-lg flex items-center justify-center">
                  <div className="text-center text-muted-foreground">
                    <Users className="w-16 h-16 mx-auto mb-2" />
                    <p className="text-sm">Profile Photo</p>
                  </div>
                </div>
                
                <h2 className="text-2xl font-bold text-primary mb-2">何日生博士</h2>
                <p className="text-lg text-muted-foreground mb-4">Dr. Rey Sheng Her</p>
                
                <div className="space-y-2 mb-6">
                  <Badge variant="secondary" className="block w-full py-2">
                    <GraduationCap className="w-4 h-4 mr-2" />
                    北京大學哲學博士
                  </Badge>
                </div>

                {/* Contact Information */}
                <div className="space-y-3 text-sm">
                  {contactInfo.map((contact, index) => (
                    <div key={index} className="flex items-center justify-center space-x-2 text-muted-foreground">
                      {contact.icon}
                      <span className="font-medium">{contact.label}:</span>
                      <span>{contact.value}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Bio Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Current Positions */}
            <Card className="academic-card">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Building className="w-5 h-5 mr-2 text-accent" />
                  現任職位
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-3">
                  {positions.map((position, index) => (
                    <div key={index} className="flex items-start space-x-2">
                      <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-sm text-muted-foreground">{position}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Visiting Scholar Experience */}
            <Card className="academic-card">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Globe className="w-5 h-5 mr-2 text-accent" />
                  訪問學者經歷
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {visitingScholar.map((institution, index) => (
                    <Badge key={index} variant="outline" className="px-3 py-1">
                      {institution}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Research Areas */}
            <Card className="academic-card">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <BookOpen className="w-5 h-5 mr-2 text-accent" />
                  研究領域
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  從事「善經濟」、「善治理」、「利他心靈」、「善文明」與「佛教哲學」的理論研究、論述與實踐；
                  長年致力善文明、人文傳播、慈善實踐、非營利組織、與宗教哲學之學術研究與實務工作。
                </p>
                <div className="flex flex-wrap gap-2">
                  {researchAreas.map((area, index) => (
                    <Badge key={index} variant="secondary" className="px-3 py-1">
                      {area}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        <Separator className="my-16" />

        {/* Academic Initiatives */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-primary mb-8 text-center">學術倡議與合作</h3>
          
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="academic-card">
              <CardHeader>
                <CardTitle className="text-xl">重要倡議</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-semibold text-primary mb-2">發起項目：</h4>
                  <ul className="space-y-1 text-muted-foreground">
                    <li>• 全球共善學思會</li>
                    <li>• 慈濟論壇</li>
                    <li>• 印證佛學講座</li>
                  </ul>
                </div>
                
                <div>
                  <h4 className="font-semibold text-primary mb-2">國際合作：</h4>
                  <ul className="space-y-1 text-muted-foreground text-sm">
                    <li>• 與加州大學柏克萊分校HASS商學院共同推動「開放式論壇及善經濟BIF&EOG」</li>
                    <li>• 支持及參與哈佛大學宗教學院發展佛教利他研究</li>
                    <li>• 與牛津大學John Hoffmire教授推動善經濟圓桌論壇</li>
                    <li>• 支持哈佛大學文理學院FAS媒體藝術實驗室CAMLab沈浸式體驗專案</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            <Card className="academic-card">
              <CardHeader>
                <CardTitle className="text-xl">合作院校</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  與世界著名大學聯合組織"印證佛學講座"，推動當代佛教之研究：
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {collaboratingUniversities.map((university, index) => (
                    <div key={index} className="text-xs text-muted-foreground flex items-center">
                      <div className="w-1 h-1 bg-accent rounded-full mr-2"></div>
                      {university}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        <Separator className="my-16" />

        {/* Publications and Awards */}
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Publications */}
          <div>
            <h3 className="text-3xl font-bold text-primary mb-8">出版著作</h3>
            
            <Card className="academic-card mb-6">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <BookOpen className="w-5 h-5 mr-2 text-accent" />
                  專書著作
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-2">
                  {publications.map((book, index) => (
                    <div key={index} className="flex items-center space-x-2 py-1">
                      <div className="w-2 h-2 bg-accent rounded-full flex-shrink-0"></div>
                      <span className="text-sm text-muted-foreground">{book}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="academic-card">
              <CardHeader>
                <CardTitle>國際合著</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm text-muted-foreground">
                  <p>• 與華爾街日報資深撰述Kazer, William合著 "Co-Existing with the Earth"</p>
                  <p>• 策劃編著《敘愛》、《慈濟宗門的普世價值》、《環境與宗教的對話》等書</p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Awards and Recognition */}
          <div>
            <h3 className="text-3xl font-bold text-primary mb-8">獲獎榮譽</h3>
            
            <Card className="academic-card mb-6">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Award className="w-5 h-5 mr-2 text-accent" />
                  《善經濟》獲獎紀錄
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {awards[0].awards.map((award, index) => (
                    <div key={index} className="flex items-start space-x-3 p-3 bg-accent/5 rounded-lg">
                      <Award className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-muted-foreground">{award}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="academic-card">
              <CardHeader>
                <CardTitle>媒體與影視成就</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-semibold text-primary mb-2">專業背景：</h4>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    <li>• 資深媒體人，新聞素養學成於美國南加大傳播研究所</li>
                    <li>• 電視主播與製作人</li>
                    <li>• 多次榮獲台灣電視金鐘獎</li>
                  </ul>
                </div>
                
                <div className="p-4 bg-accent/5 rounded-lg">
                  <h4 className="font-semibold text-primary mb-2">國際艾美獎入選作品：</h4>
                  <p className="text-sm text-muted-foreground">
                    所製作之《清水之愛-Great Love as a Running Water》世界骨髓移植紀錄片，
                    入選2014年國際艾美獎（Emmy Award, International）亞非地區最佳新聞紀錄片。
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        <Separator className="my-16" />

        {/* Teaching Experience */}
        <div className="text-center">
          <h3 className="text-3xl font-bold text-primary mb-8">教學經歷</h3>
          
          <Card className="academic-card max-w-4xl mx-auto">
            <CardContent className="p-8">
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h4 className="font-semibold text-primary mb-4">客座教授職位：</h4>
                  <div className="space-y-2 text-sm text-muted-foreground">
                    <p>• 南京大學中華文化研究院客座教授</p>
                    <p>• 北京大學佛教研究中心特聘研究員</p>
                    <p>• 中國人民大學特聘研究員</p>
                    <p>• 中國國際公益學院特聘教授</p>
                  </div>
                </div>
                
                <div>
                  <h4 className="font-semibold text-primary mb-4">台灣任教經歷：</h4>
                  <div className="space-y-2 text-sm text-muted-foreground">
                    <p>• 政治大學</p>
                    <p>• 慈濟大學</p>
                    <p>• 台灣藝術大學</p>
                  </div>
                </div>
              </div>
              
              <Separator className="my-6" />
              
              <div>
                <h4 className="font-semibold text-primary mb-4">國際講座經歷：</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  多次於哈佛大學、牛津大學、北京大學、人民大學、香港大學、英屬哥倫比亞大學、及梵蒂岡等進行專題講座；
                  其所撰之「利他思想」、「環境倫理」、「善經濟」等論文，分別收錄出版於英國牛津大學佛學期刊、
                  英國劍橋學術出版社、以及Taylor & Francis Publishing 出版社。
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default About;
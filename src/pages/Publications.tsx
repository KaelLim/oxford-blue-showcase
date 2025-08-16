import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { BookOpen, ExternalLink, ArrowLeft, Award, Globe, Heart, Users, Brain, Leaf } from "lucide-react";
import { Link } from "react-router-dom";
import bookCover from "@/assets/book-cover-1.jpg";

const Publications = () => {
  const books = [
    {
      id: "clean-water-love",
      title: "清水之愛：見證骨髓移植發展史",
      subtitle: "見證骨髓移植發展史",
      category: "醫學人文",
      publisher: "靜思文化",
      purchaseUrl: "https://www.books.com.tw/products/0010317870?srsltid=AfmBOorxil-1E-PuWXB_BwBSSPULKU-qHl6MCdkc-SLRPVo0Ce3J_JJV",
      icon: <Heart className="w-5 h-5" />,
      description: "造訪生命工程的締造者：證嚴上人要何日生去尋根，要他了解這項人類醫學史上重大的生命工程是如何開始的。而骨髓移植之所以可能，是因為湯瑪斯的天才、愛心和努力所締造的。",
      fullDescription: `佛萊德‧霍金森癌症醫學中心的創辦人不是醫師而是一位運動員，他是美國著名的棒球選手，因為罹患白血病，在生死邊緣掙扎之後終於痊癒。一九七○年代，白血病的治療因為湯瑪斯、約翰韓森博士等人的努力有了顯著的成效。

骨髓移植是一個龐大的醫療工程，它就像是一場生和死的拔河，在醫生和疾病之間，在病人和癌細胞之間，在家屬的毅力和絕望之間來回激盪。本書即為何日生走遍世界各國的尋根過程，也見證了骨髓移植的艱辛歷程。他以人文關懷的視角出發，除了讓大家瞭解骨髮移植的來龍去脈，也在捐髓者與受髓者身上體會生命的奧妙與可貴。`,
      coverImage: bookCover
    },
    {
      id: "one-thought",
      title: "一念間：我所體悟的慈濟思惟",
      subtitle: "我所體悟的慈濟思惟",
      category: "心靈成長",
      publisher: "靜思文化",
      purchaseUrl: "https://store.jingsi.com/products/9aeda5b2-bc4c-47b3-abe2-3dcd3e4b365f",
      icon: <Brain className="w-5 h-5" />,
      description: "有一種思惟，不是西方思惟，也不是東方思惟，而是慈濟式思惟。本書記錄何日生投入慈濟後，在覺醒路上的心路及思索。",
      fullDescription: `多年來，他思想的矛盾及對生命的困惑，在上人的提醒，以及在他看似平凡的言行之間，逐一地解開，給他生命一個從未被自己知曉及開啟的內在和外在世界。

他覺得自己不是智慧的人，他只是運氣好。正如同他自己所說：「我並不是徹悟之後才進慈濟，我是被一種奇異的『長情』牽引著進入慈濟世界，但是這種長情的牽引正是照見我生命本質的一種絕對力量。」

在覺悟的路上，他沒有選擇，他只是被揀選！是被上人的悲願所揀選，被一種更巨大的共善之力量所揀選！`,
      coverImage: bookCover
    },
    {
      id: "tzu-chi-aesthetics",
      title: "慈濟實踐美學",
      subtitle: "行入證嚴上人的思想與實踐",
      category: "宗教哲學",
      publisher: "靜思文化",
      purchaseUrl: "https://store.jingsi.com/products/58836739-9397-46b9-a024-d14e58391600",
      icon: <Users className="w-5 h-5" />,
      description: "慈濟學的真正意義，是證嚴上人開啟了一全新的領域，這領域「以實踐著手，經由實踐讓情感得到覺醒」。",
      fullDescription: `慈濟的實踐場域對於人性善的激發，是經由接觸苦與貧，而得到啟發。「以出世的心，做入世的事。」這是證嚴上人期許慈濟人在善的行動中最核心的觀念。

志工們的奉獻是自發的、自願的。行善對於慈濟人不是責任，而是使命；不是任務，而是終生，甚或永恆的願力。志工、醫生追隨證嚴上人做慈濟，到往生之際，還要將大體捐給醫學院學生做學習。他們對學生說：「有一天你們會解剖我，你們要記得，那是我圓滿生命最莊嚴的一刻。而我，寧願你們在我身上劃錯十刀、百刀、千刀，也不要你們將來在病人身上劃錯一刀。」這是最無私的大捨。`,
      coverImage: bookCover
    },
    {
      id: "constructive-journalism",
      title: "建構式新聞",
      subtitle: "",
      category: "新聞傳播",
      publisher: "五南圖書",
      purchaseUrl: "https://www.wunan.com.tw/bookdetail?NO=13545",
      icon: <BookOpen className="w-5 h-5" />,
      description: "當代新聞學，是從科學主義中沿襲了中立；在政治鬥爭中沿襲了批判。但是，新聞不是科學，也不是政治鬥爭的工具。",
      fullDescription: `新聞是表達一個時代的共同心聲，是社會溝通的場域。新聞不是政黨、財團與秀異分子的專利品，而是屬於全體公民，是公共意見充分表達與討論的平台，透過這個平台，我們為社會及個人找到真正的幸福與出路。

新聞作為公共輿論的理性論證場域，它應該提供各領域充分表達意見的機會，但不是急著為他人定罪。新聞不應該中立，而是應該公正。新聞不應該是冷漠，而是同理。只有同理心才能增進對事務的理解，只有充分理解問題，才能為問題找出路。

新聞不是批判，而是建言；新聞不是解構社會，而是協助建構一個更真善美的社會。這是建構式新聞的核心價值及實踐之道。`,
      coverImage: bookCover
    },
    {
      id: "altruism-to-enlightenment",
      title: "利他到覺悟",
      subtitle: "證嚴上人利他思想研究",
      category: "佛教哲學",
      publisher: "聯經出版",
      purchaseUrl: "https://www.linkingbooks.com.tw/books/120015",
      icon: <Heart className="w-5 h-5" />,
      description: "從證嚴上人的利他實踐精神出發，探究佛教利他思想的再現與保存。利他是覺悟必要過程，非只為覺悟後的願行。",
      fullDescription: `生活在當代科學主義至上、工業資本環境勃興、與多元價值並陳的我們，兩千多年前佛陀邁向覺悟境界的教法，是否可引以為今日吾人生命終極的追求？

證嚴上人以佛教之利他思想為基礎，在利益眾生之際，清淨自心，最終契入究竟覺悟之境。證嚴上人開立慈濟宗門，建立從行善到體現一切善行的佛教修行法門，從利他臻於究竟覺悟之境。其宗門之理想是以提供眾生身、境、心的圓滿具足為目標。

本書從慈濟宗門創立者證嚴上人的利他實踐精神出發，探究佛教利他思想的再現與保存，分析闡述慈濟宗門利他精神之要旨與從利他通向覺悟的思路。`,
      coverImage: bookCover
    },
    {
      id: "tzu-chi-studies",
      title: "慈濟學概論",
      subtitle: "",
      category: "宗教哲學",
      publisher: "聯經出版",
      purchaseUrl: "https://www.linkingbooks.com.tw/books/120024",
      icon: <Users className="w-5 h-5" />,
      description: "證嚴上人的「佛法生活化」，是期望每個人在生活中都能得到佛法的法益，不管是不是佛教徒，佛法都能增益其生命的成長。",
      fullDescription: `慈濟法門也同樣期望建構一個人人能「善己之善，善人之善，善善與共」的理想社會。慈濟學的建立，從故事到詮釋，詮釋建立模式，模式建構理論，理想是「闡明慈濟論述，提倡普世價值，建立共善典範」。

「慈濟學」的目標是希望佛法與慈濟法門讓世間不同的組織或個人，在吸收之後也能用他們的方法去實踐；運用慈濟的模式，非為複製，而是轉化，而是共善；從而共同致力於實現淨化人心、社會祥和，是慈濟學建立的根本與目標。`,
      coverImage: bookCover
    },
    {
      id: "good-economics",
      title: "善經濟：經濟的利他思想與實踐",
      subtitle: "經濟的利他思想與實踐",
      category: "經濟哲學",
      publisher: "聯經出版",
      purchaseUrl: "https://www.linkingbooks.com.tw/books/155204",
      icon: <Globe className="w-5 h-5" />,
      description: "善經濟，就是從利他的角度從事經濟活動，以善的動機、善的方法，達到善的結果。",
      fullDescription: `在東西方文明中，善一直是各文明的核心議題。對於西方，善是真理。對於中國，善是利益萬民、利益萬物。

本書從利他的角度，重新審視人類歷史上各文明經濟體系中的善和利他的思想與實踐，把推動每一個經濟文明背後的善與利他思想總結出來，闡述人類文明經濟體系中的善之模式，以及善如何在推動經濟發展中產生積極的作用。

善的動機、善的方法、達到善的結果，是善經濟的核心思想；「善經濟」就是從利他的角度從事經濟活動。利他，讓人類找到共贏、共榮之道。善經濟的目標，是以利他達到全體人類物質的均富與繁榮，以利他達到自我與群體社會的和諧與生命的圓滿。`,
      coverImage: bookCover,
      awards: [
        "中國「社會企業論壇」年度特殊研究獎（2020）",
        "第45屆台灣金鼎獎優良出版品（2021）",
        "美國捨衛國基金會首屆人文獎（2022）",
        "溫暖滿人間信仰力量獎（2023）"
      ]
    },
    {
      id: "good-governance",
      title: "善治理：圓型組織的思想與實踐探究",
      subtitle: "圓型組織的思想與實踐探究",
      category: "組織管理",
      publisher: "聯經出版",
      purchaseUrl: "https://www.linkingbooks.com.tw/books/155228",
      icon: <Users className="w-5 h-5" />,
      description: "歷史以來人類一直在探索一個理想的組織類型，這個理想組織能夠造福組織與國家中的每一個人，永續地享有個人暨群體的幸福與快樂。",
      fullDescription: `一個組織能以「信念」及「原則」為核心，用「愛」實現人人平等。人人基於信念、原則與愛的基礎下，平等地為組織服務。不同於金字塔的組織，圓型組織期望的每一個點都是中心，每一個人都可以是中心，這是組織人人平等的意義。

本書圓型組織的芻議將羅馬哲學家波力比烏斯的三種體制：君主、貴族、民主；與韋伯的家長、聖格與法治的核心元素融合一起，建構圓型善治理的理論。

以「信任為核心、以愛為連結、以原則為基礎」，圓型組織建構一個高智慧的、共責的、和合共善的人類組織治理。`,
      coverImage: bookCover
    },
    {
      id: "birth-of-poet",
      title: "一個詩人的誕生：對他者的生命敘事",
      subtitle: "對他者的生命敘事",
      category: "人物傳記",
      publisher: "聯經出版",
      purchaseUrl: "https://www.linkingbooks.com.tw/books/184677",
      icon: <BookOpen className="w-5 h-5" />,
      description: "人文學者何日生，回首過往十多年的新聞媒體從業生涯，揀選歷年編採探訪內容，以15篇人物專訪及思索回顧，引領讀者細細體觀生命思索。",
      fullDescription: `採訪人物與事件包括：海洋文學作家廖鴻基、白色恐怖下的受害者崔小萍導播、花蓮豐濱難產婦女理性、在臺深根的加拿大環保人士劉力學、花蓮專門超渡無名屍的修平法師、堅守信仰拒絕服役的邱家人、因血友病輸血而感染愛滋的病友李錦章等。

受訪者來自各階層角落，經歷人生重大挫折與考驗的受難者、默默為社會奉獻的利他之人，以及超越自我生命障礙的勇者。透過作者的洞察之眼、體念之心，盼願將這些人的生命經驗化為文字，見證社會中隱藏的堅韌與生命之詩。`,
      coverImage: bookCover
    },
    {
      id: "dharma-master-research",
      title: "證嚴上人佛教思想研究",
      subtitle: "",
      category: "佛教哲學",
      publisher: "聯經出版",
      purchaseUrl: "https://www.linkingbooks.com.tw/books/120029",
      icon: <Heart className="w-5 h-5" />,
      description: "證嚴上人立意將佛教思想理性化、實踐化、生活化，他所創立的慈濟功德會及慈濟四大志業，都是闡述佛教於人間、於生活中的理想。",
      fullDescription: `證嚴上人強調佛法是可實踐、可理性理解、可落實在生活中、可經世致用的文明體系。

何日生博士參與慈濟逾三十年，曾訪學哈佛、牛津、劍橋等大學，專研佛教哲學，將證嚴上人針對佛教經典義理、對應世間事理之開示，歸納出證嚴上人之佛教哲學思想，敘明其對於當代影響與時代意義。`,
      coverImage: bookCover
    },
    {
      id: "coexisting-earth",
      title: "Co-Existing with the Earth",
      subtitle: "Tzu Chi's Three Decades of Recycling",
      category: "環境保護",
      publisher: "World Scientific",
      purchaseUrl: "https://www.worldscientific.com/worldscibooks/10.1142/12141?srsltid=AfmBOoqqOY-cLoSkMzbF3YxJonCIOUaIiNqoO6l438CXhnVUDWg-HaJy#t=aboutBook",
      icon: <Leaf className="w-5 h-5" />,
      description: "The threat from global warming is growing and human activity is a major contributor to the problem. It is clear that we must change our wasteful behavior before it is too late.",
      fullDescription: `The Tzu Chi Foundation believes it can make a difference in addressing this critically important challenge. Over the last three decades it has embraced the cause of recycling and conserving resources to ensure a cleaner environment for future generations.

Tzu Chi has mobilized tens of thousands of people in this campaign, expanding from Taiwan to 19 countries and territories around the world. Co-Existing with the Earth tells the story of this uniquely effective grassroots effort and examines the reasons for its success. It also relates the stories of individual recycling volunteers and explains why they chose to join this international movement.`,
      coverImage: bookCover,
      coAuthor: "與華爾街日報資深撰述 William Kazer 合著"
    }
  ];

  const categories = [
    { name: "佛教哲學", count: 3, color: "bg-purple-100 text-purple-700" },
    { name: "經濟哲學", count: 1, color: "bg-blue-100 text-blue-700" },
    { name: "宗教哲學", count: 2, color: "bg-indigo-100 text-indigo-700" },
    { name: "新聞傳播", count: 1, color: "bg-green-100 text-green-700" },
    { name: "醫學人文", count: 1, color: "bg-red-100 text-red-700" },
    { name: "其他", count: 4, color: "bg-gray-100 text-gray-700" }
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
              <h1 className="text-4xl md:text-5xl font-bold mb-2">出版著作</h1>
              <p className="text-xl text-white/90">Publications & Academic Works</p>
            </div>
            <div className="hidden md:block w-24 h-24 bg-white/10 rounded-full border border-white/20 flex items-center justify-center">
              <BookOpen className="w-12 h-12 text-white" />
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-16">
        {/* Stats Overview */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          <Card className="academic-card text-center">
            <CardContent className="p-6">
              <div className="text-3xl font-bold text-accent mb-2">11</div>
              <div className="text-muted-foreground">出版著作</div>
            </CardContent>
          </Card>
          
          <Card className="academic-card text-center">
            <CardContent className="p-6">
              <div className="text-3xl font-bold text-accent mb-2">6</div>
              <div className="text-muted-foreground">研究領域</div>
            </CardContent>
          </Card>
          
          <Card className="academic-card text-center">
            <CardContent className="p-6">
              <div className="text-3xl font-bold text-accent mb-2">4</div>
              <div className="text-muted-foreground">重要獎項</div>
            </CardContent>
          </Card>
        </div>

        {/* Categories */}
        <div className="mb-12">
          <h3 className="text-2xl font-bold text-primary mb-6">研究領域分類</h3>
          <div className="flex flex-wrap gap-3">
            {categories.map((category, index) => (
              <Badge key={index} variant="secondary" className={`px-4 py-2 ${category.color}`}>
                {category.name} ({category.count})
              </Badge>
            ))}
          </div>
        </div>

        <Separator className="my-12" />

        {/* Featured Book - 善經濟 */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-primary mb-8 text-center">重點著作</h3>
          <Card className="academic-card overflow-hidden max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8 p-8">
              <div className="space-y-6">
                <div>
                  <Badge variant="secondary" className="mb-4">經濟哲學</Badge>
                  <h4 className="text-2xl font-bold text-primary mb-2">善經濟：經濟的利他思想與實踐</h4>
                  <p className="text-muted-foreground mb-4">
                    善經濟，就是從利他的角度從事經濟活動，以善的動機、善的方法，達到善的結果。
                  </p>
                </div>
                
                <div>
                  <h5 className="font-semibold text-primary mb-3 flex items-center">
                    <Award className="w-4 h-4 mr-2" />
                    獲獎紀錄
                  </h5>
                  <div className="space-y-2">
                    {books.find(book => book.id === "good-economics")?.awards?.map((award, index) => (
                      <div key={index} className="flex items-start space-x-2 text-sm">
                        <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-muted-foreground">{award}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <Button asChild>
                  <a href="https://www.linkingbooks.com.tw/books/155204" target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="w-4 h-4 mr-2" />
                    前往購買
                  </a>
                </Button>
              </div>
              
              <div className="flex items-center justify-center">
                <img 
                  src={bookCover} 
                  alt="善經濟書籍封面" 
                  className="w-64 h-80 object-cover rounded-lg shadow-lg"
                />
              </div>
            </div>
          </Card>
        </div>

        <Separator className="my-16" />

        {/* All Books Grid */}
        <div>
          <h3 className="text-3xl font-bold text-primary mb-8">完整著作列表</h3>
          <div className="grid lg:grid-cols-2 gap-8">
            {books.map((book) => (
              <Card key={book.id} className="academic-card overflow-hidden">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center mb-2">
                        <div className="text-accent mr-2">{book.icon}</div>
                        <Badge variant="outline">{book.category}</Badge>
                      </div>
                      <CardTitle className="text-xl mb-1">{book.title}</CardTitle>
                      {book.subtitle && (
                        <p className="text-sm text-muted-foreground mb-2">{book.subtitle}</p>
                      )}
                      <p className="text-sm text-muted-foreground">出版社：{book.publisher}</p>
                      {book.coAuthor && (
                        <p className="text-sm text-accent mt-1">{book.coAuthor}</p>
                      )}
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent>
                  <div className="flex gap-4 mb-4">
                    <img 
                      src={book.coverImage} 
                      alt={`${book.title}封面`}
                      className="w-20 h-28 object-cover rounded flex-shrink-0"
                    />
                    <div className="flex-1">
                      <p className="text-sm text-muted-foreground leading-relaxed line-clamp-4">
                        {book.description}
                      </p>
                    </div>
                  </div>

                  {book.awards && (
                    <div className="mb-4 p-3 bg-accent/5 rounded-lg">
                      <h5 className="text-sm font-semibold text-primary mb-2 flex items-center">
                        <Award className="w-3 h-3 mr-1" />
                        獲獎紀錄
                      </h5>
                      <div className="text-xs text-muted-foreground">
                        {book.awards.slice(0, 2).map((award, index) => (
                          <div key={index} className="mb-1">• {award}</div>
                        ))}
                        {book.awards.length > 2 && (
                          <div className="text-accent">...等{book.awards.length}項獎項</div>
                        )}
                      </div>
                    </div>
                  )}

                  <div className="flex items-center justify-between">
                    <Button variant="outline" size="sm" asChild>
                      <a href={book.purchaseUrl} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="w-4 h-4 mr-2" />
                        購買連結
                      </a>
                    </Button>
                    <Button variant="ghost" size="sm">
                      閱讀更多
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <Separator className="my-16" />

        {/* Academic Impact */}
        <div className="text-center">
          <h3 className="text-3xl font-bold text-primary mb-8">學術影響力</h3>
          <Card className="academic-card max-w-4xl mx-auto">
            <CardContent className="p-8">
              <div className="grid md:grid-cols-3 gap-8">
                <div className="text-center">
                  <Globe className="w-12 h-12 text-accent mx-auto mb-4" />
                  <h4 className="font-semibold text-primary mb-2">國際發表</h4>
                  <p className="text-sm text-muted-foreground">
                    論文收錄於英國牛津大學佛學期刊、劍橋學術出版社、Taylor & Francis Publishing
                  </p>
                </div>
                
                <div className="text-center">
                  <Award className="w-12 h-12 text-accent mx-auto mb-4" />
                  <h4 className="font-semibold text-primary mb-2">重要獎項</h4>
                  <p className="text-sm text-muted-foreground">
                    金鐘獎、國際艾美獎入選、金鼎獎、人文獎等多項殊榮
                  </p>
                </div>
                
                <div className="text-center">
                  <Users className="w-12 h-12 text-accent mx-auto mb-4" />
                  <h4 className="font-semibold text-primary mb-2">學術合作</h4>
                  <p className="text-sm text-muted-foreground">
                    與哈佛、牛津、劍橋等世界頂尖大學建立深度學術合作關係
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Publications;
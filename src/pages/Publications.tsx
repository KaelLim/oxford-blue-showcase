import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { BookOpen, ExternalLink, ArrowLeft, Award, Globe, Heart, Users, Brain, Leaf, Grid, List, Calendar, ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useState, useMemo } from "react";
import bookCover from "@/assets/book-cover-1.jpg";

const Publications = () => {
  const [viewMode, setViewMode] = useState<'grid' | 'list' | 'timeline'>('grid');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;
  
  const books = [
    {
      id: "clean-water-love",
      title: "清水之愛：見證骨髓移植發展史",
      subtitle: "見證骨髓移植發展史",
      category: "醫學人文",
      publisher: "靜思文化",
      year: 2005,
      purchaseUrl: "https://www.books.com.tw/products/0010317870?srsltid=AfmBOorxil-1E-PuWXB_BwBSSPULKU-qHl6MCdkc-SLRPVo0Ce3J_JJV",
      icon: <Heart className="w-5 h-5" />,
      description: "造訪生命工程的締造者：證嚴上人要何日生去尋根，要他了解這項人類醫學史上重大的生命工程是如何開始的。而骨髓移植之所以可能，是因為湯瑪斯的天才、愛心和努力所締造的。",
      coverImage: bookCover
    },
    {
      id: "one-thought",
      title: "一念間：我所體悟的慈濟思惟",
      subtitle: "我所體悟的慈濟思惟",
      category: "心靈成長",
      publisher: "靜思文化",
      year: 2008,
      purchaseUrl: "https://store.jingsi.com/products/9aeda5b2-bc4c-47b3-abe2-3dcd3e4b365f",
      icon: <Brain className="w-5 h-5" />,
      description: "有一種思惟，不是西方思惟，也不是東方思惟，而是慈濟式思惟。本書記錄何日生投入慈濟後，在覺醒路上的心路及思索。",
      coverImage: bookCover
    },
    {
      id: "tzu-chi-aesthetics",
      title: "慈濟實踐美學",
      subtitle: "行入證嚴上人的思想與實踐",
      category: "宗教哲學",
      publisher: "靜思文化",
      year: 2010,
      purchaseUrl: "https://store.jingsi.com/products/58836739-9397-46b9-a024-d14e58391600",
      icon: <Users className="w-5 h-5" />,
      description: "慈濟學的真正意義，是證嚴上人開啟了一全新的領域，這領域「以實踐著手，經由實踐讓情感得到覺醒」。",
      coverImage: bookCover
    },
    {
      id: "constructive-journalism",
      title: "建構式新聞",
      subtitle: "",
      category: "新聞傳播",
      publisher: "五南圖書",
      year: 2015,
      purchaseUrl: "https://www.wunan.com.tw/bookdetail?NO=13545",
      icon: <BookOpen className="w-5 h-5" />,
      description: "當代新聞學，是從科學主義中沿襲了中立；在政治鬥爭中沿襲了批判。但是，新聞不是科學，也不是政治鬥爭的工具。",
      coverImage: bookCover
    },
    {
      id: "altruism-to-enlightenment",
      title: "利他到覺悟",
      subtitle: "證嚴上人利他思想研究",
      category: "佛教哲學",
      publisher: "聯經出版",
      year: 2016,
      purchaseUrl: "https://www.linkingbooks.com.tw/books/120015",
      icon: <Heart className="w-5 h-5" />,
      description: "從證嚴上人的利他實踐精神出發，探究佛教利他思想的再現與保存。利他是覺悟必要過程，非只為覺悟後的願行。",
      coverImage: bookCover
    },
    {
      id: "tzu-chi-studies",
      title: "慈濟學概論",
      subtitle: "",
      category: "宗教哲學",
      publisher: "聯經出版",
      year: 2017,
      purchaseUrl: "https://www.linkingbooks.com.tw/books/120024",
      icon: <Users className="w-5 h-5" />,
      description: "證嚴上人的「佛法生活化」，是期望每個人在生活中都能得到佛法的法益，不管是不是佛教徒，佛法都能增益其生命的成長。",
      coverImage: bookCover
    },
    {
      id: "good-economics",
      title: "善經濟：經濟的利他思想與實踐",
      subtitle: "經濟的利他思想與實踐",
      category: "經濟哲學",
      publisher: "聯經出版",
      year: 2019,
      purchaseUrl: "https://www.linkingbooks.com.tw/books/155204",
      icon: <Globe className="w-5 h-5" />,
      description: "善經濟，就是從利他的角度從事經濟活動，以善的動機、善的方法，達到善的結果。",
      coverImage: bookCover,
      featured: true,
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
      year: 2021,
      purchaseUrl: "https://www.linkingbooks.com.tw/books/155228",
      icon: <Users className="w-5 h-5" />,
      description: "歷史以來人類一直在探索一個理想的組織類型，這個理想組織能夠造福組織與國家中的每一個人，永續地享有個人暨群體的幸福與快樂。",
      coverImage: bookCover
    },
    {
      id: "birth-of-poet",
      title: "一個詩人的誕生：對他者的生命敘事",
      subtitle: "對他者的生命敘事",
      category: "人物傳記",
      publisher: "聯經出版",
      year: 2022,
      purchaseUrl: "https://www.linkingbooks.com.tw/books/184677",
      icon: <BookOpen className="w-5 h-5" />,
      description: "人文學者何日生，回首過往十多年的新聞媒體從業生涯，揀選歷年編採探訪內容，以15篇人物專訪及思索回顧，引領讀者細細體觀生命思索。",
      coverImage: bookCover
    },
    {
      id: "dharma-master-research",
      title: "證嚴上人佛教思想研究",
      subtitle: "",
      category: "佛教哲學",
      publisher: "聯經出版",
      year: 2023,
      purchaseUrl: "https://www.linkingbooks.com.tw/books/120029",
      icon: <Heart className="w-5 h-5" />,
      description: "證嚴上人立意將佛教思想理性化、實踐化、生活化，他所創立的慈濟功德會及慈濟四大志業，都是闡述佛教於人間、於生活中的理想。",
      coverImage: bookCover
    },
    {
      id: "coexisting-earth",
      title: "Co-Existing with the Earth",
      subtitle: "Tzu Chi's Three Decades of Recycling",
      category: "環境保護",
      publisher: "World Scientific",
      year: 2024,
      purchaseUrl: "https://www.worldscientific.com/worldscibooks/10.1142/12141?srsltid=AfmBOoqqOY-cLoSkMzbF3YxJonCIOUaIiNqoO6l438CXhnVUDWg-HaJy#t=aboutBook",
      icon: <Leaf className="w-5 h-5" />,
      description: "The threat from global warming is growing and human activity is a major contributor to the problem. It is clear that we must change our wasteful behavior before it is too late.",
      coverImage: bookCover,
      coAuthor: "與華爾街日報資深撰述 William Kazer 合著"
    }
  ];

  const categories = [
    { name: "全部", count: books.length, color: "bg-gray-100 text-gray-700" },
    { name: "佛教哲學", count: 2, color: "bg-purple-100 text-purple-700" },
    { name: "經濟哲學", count: 1, color: "bg-blue-100 text-blue-700" },
    { name: "宗教哲學", count: 2, color: "bg-indigo-100 text-indigo-700" },
    { name: "新聞傳播", count: 1, color: "bg-green-100 text-green-700" },
    { name: "醫學人文", count: 1, color: "bg-red-100 text-red-700" },
    { name: "其他", count: 4, color: "bg-orange-100 text-orange-700" }
  ];

  const filteredBooks = useMemo(() => {
    if (selectedCategory && selectedCategory !== "全部") {
      return books.filter(book => book.category === selectedCategory || 
          (selectedCategory === "其他" && !["佛教哲學", "經濟哲學", "宗教哲學", "新聞傳播", "醫學人文"].includes(book.category)));
    }
    return books;
  }, [selectedCategory, books]);

  const totalPages = Math.ceil(filteredBooks.length / itemsPerPage);
  
  const paginatedBooks = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    return filteredBooks.slice(startIndex, endIndex);
  }, [filteredBooks, currentPage, itemsPerPage]);

  const featuredBook = books.find(book => book.featured);

  // Reset to first page when category changes
  const handleCategoryChange = (category: string | null) => {
    setSelectedCategory(selectedCategory === category ? null : category);
    setCurrentPage(1);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    // 移除自動滾動，讓用戶保持在當前滾動位置
  };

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
            <div className="hidden md:flex w-24 h-24 bg-white/10 rounded-full border border-white/20 items-center justify-center">
              <BookOpen className="w-12 h-12 text-white" />
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-16">
        {/* Categories Filter */}
        <div className="mb-12">
          <h3 className="text-2xl font-bold text-primary mb-6">研究領域分類</h3>
          <div className="flex flex-wrap gap-3">
            {categories.map((category, index) => (
              <Badge 
                key={index} 
                variant={selectedCategory === category.name ? "default" : "secondary"}
                className={`px-4 py-2 cursor-pointer transition-colors ${
                  selectedCategory === category.name 
                    ? 'bg-primary text-white' 
                    : category.color
                }`}
                onClick={() => handleCategoryChange(category.name)}
              >
                {category.name} ({category.count})
              </Badge>
            ))}
          </div>
        </div>

        <Separator className="my-12" />

        {/* Featured Book - Full Width */}
        {featuredBook && (
          <div className="mb-16">
            <h3 className="text-3xl font-bold text-primary mb-8 text-center">重點著作</h3>
            <Card className="academic-card overflow-hidden">
              <div className="grid md:grid-cols-3 gap-8 p-8">
                {/* Book Cover - Full Height */}
                <div className="flex items-center justify-center md:col-span-1">
                  <img 
                    src={featuredBook.coverImage} 
                    alt={`${featuredBook.title}封面`}
                    className="w-full max-w-64 h-80 object-cover rounded-lg shadow-lg"
                  />
                </div>
                
                {/* Book Details - Take 2/3 width */}
                <div className="md:col-span-2 space-y-6">
                  <div>
                    <Badge variant="secondary" className="mb-4">{featuredBook.category}</Badge>
                    <h4 className="text-3xl font-bold text-primary mb-2">{featuredBook.title}</h4>
                    {featuredBook.subtitle && (
                      <h5 className="text-xl text-muted-foreground mb-4">{featuredBook.subtitle}</h5>
                    )}
                    <p className="text-lg text-muted-foreground mb-4">
                      {featuredBook.description}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      出版社：{featuredBook.publisher} · {featuredBook.year}
                    </p>
                  </div>
                  
                  {featuredBook.awards && (
                    <div>
                      <h5 className="font-semibold text-primary mb-3 flex items-center">
                        <Award className="w-5 h-5 mr-2" />
                        獲獎紀錄
                      </h5>
                      <div className="grid md:grid-cols-2 gap-2">
                        {featuredBook.awards.map((award, index) => (
                          <div key={index} className="flex items-start space-x-2 text-sm">
                            <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0"></div>
                            <span className="text-muted-foreground">{award}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="flex gap-4 pt-4">
                    <Button asChild>
                      <a href={featuredBook.purchaseUrl} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="w-4 h-4 mr-2" />
                        前往購買
                      </a>
                    </Button>
                    <Button variant="outline">
                      閱讀詳情
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        )}

        <Separator className="my-16" />

        {/* View Mode Controls */}
        <div className="mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-3xl font-bold text-primary">完整著作列表</h3>
              <p className="text-sm text-muted-foreground mt-1">
                共 {filteredBooks.length} 本著作 · 第 {currentPage} / {totalPages} 頁
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant={viewMode === 'grid' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewMode('grid')}
              >
                <Grid className="w-4 h-4 mr-1" />
                網格
              </Button>
              <Button
                variant={viewMode === 'list' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewMode('list')}
              >
                <List className="w-4 h-4 mr-1" />
                列表
              </Button>
              <Button
                variant={viewMode === 'timeline' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewMode('timeline')}
              >
                <Calendar className="w-4 h-4 mr-1" />
                時間軸
              </Button>
            </div>
          </div>
        </div>

        {/* Books Display */}
        <div id="publications-list">
        {viewMode === 'grid' && (
          <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {paginatedBooks.map((book) => (
              <Card key={book.id} className="academic-card overflow-hidden h-full">
                <CardHeader className="pb-4">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center">
                      <div className="text-accent mr-2">{book.icon}</div>
                      <Badge variant="outline" className="text-xs">{book.category}</Badge>
                    </div>
                    <span className="text-xs text-muted-foreground">{book.year}</span>
                  </div>
                  <CardTitle className="text-lg leading-tight">{book.title}</CardTitle>
                  <p className="text-sm text-muted-foreground">{book.publisher}</p>
                </CardHeader>
                
                <CardContent className="pt-0">
                  <div className="flex gap-3 mb-4">
                    <img 
                      src={book.coverImage} 
                      alt={`${book.title}封面`}
                      className="w-16 h-20 object-cover rounded flex-shrink-0"
                    />
                    <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3 flex-1">
                      {book.description}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm" className="flex-1" asChild>
                      <a href={book.purchaseUrl} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="w-3 h-3 mr-1" />
                        購買
                      </a>
                    </Button>
                    <Button variant="ghost" size="sm">
                      詳情
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {viewMode === 'list' && (
          <div className="space-y-4">
            {paginatedBooks.map((book) => (
              <Card key={book.id} className="academic-card">
                <CardContent className="p-6">
                  <div className="flex items-center gap-6">
                    <img 
                      src={book.coverImage} 
                      alt={`${book.title}封面`}
                      className="w-16 h-20 object-cover rounded flex-shrink-0"
                    />
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="text-accent">{book.icon}</div>
                        <Badge variant="outline" className="text-xs">{book.category}</Badge>
                        <span className="text-sm text-muted-foreground">{book.year}</span>
                      </div>
                      <h4 className="text-xl font-semibold mb-1">{book.title}</h4>
                      <p className="text-sm text-muted-foreground mb-2">{book.publisher}</p>
                      <p className="text-sm text-muted-foreground line-clamp-2">{book.description}</p>
                    </div>
                    <div className="flex flex-col gap-2">
                      <Button variant="outline" size="sm" asChild>
                        <a href={book.purchaseUrl} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="w-3 h-3 mr-1" />
                          購買
                        </a>
                      </Button>
                      <Button variant="ghost" size="sm">詳情</Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {viewMode === 'timeline' && (
          <div className="space-y-8">
            {paginatedBooks.sort((a, b) => b.year - a.year).map((book, index) => (
              <div key={book.id} className="flex gap-6">
                <div className="flex flex-col items-center">
                  <div className="w-4 h-4 bg-primary rounded-full"></div>
                  {index !== paginatedBooks.length - 1 && (
                    <div className="w-0.5 bg-border flex-1 mt-2"></div>
                  )}
                </div>
                <div className="flex-1 pb-8">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="font-semibold text-primary">{book.year}</span>
                    <Badge variant="outline" className="text-xs">{book.category}</Badge>
                  </div>
                  <Card className="academic-card">
                    <CardContent className="p-6">
                      <div className="flex gap-4">
                        <img 
                          src={book.coverImage} 
                          alt={`${book.title}封面`}
                          className="w-20 h-26 object-cover rounded flex-shrink-0"
                        />
                        <div className="flex-1">
                          <h4 className="text-lg font-semibold mb-1">{book.title}</h4>
                          <p className="text-sm text-muted-foreground mb-2">{book.publisher}</p>
                          <p className="text-sm text-muted-foreground mb-4">{book.description}</p>
                          <Button variant="outline" size="sm" asChild>
                            <a href={book.purchaseUrl} target="_blank" rel="noopener noreferrer">
                              <ExternalLink className="w-3 h-3 mr-1" />
                              購買連結
                            </a>
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            ))}
          </div>
        )}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="mt-12 flex items-center justify-center">
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
              >
                <ChevronLeft className="w-4 h-4" />
                上一頁
              </Button>
              
              <div className="flex items-center gap-1">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <Button
                    key={page}
                    variant={currentPage === page ? "default" : "outline"}
                    size="sm"
                    onClick={() => handlePageChange(page)}
                    className="w-10 h-10"
                  >
                    {page}
                  </Button>
                ))}
              </div>
              
              <Button
                variant="outline"
                size="sm"
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
              >
                下一頁
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Publications;
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { BookOpen, Download, ExternalLink, Calendar, User } from "lucide-react";
import publicationsImage from "@/assets/publications.jpg";
import bookCover from "@/assets/book-cover-1.jpg";

const Publications = () => {
  const articles = [
    {
      title: "數位轉型對高等教育的影響與挑戰",
      authors: ["張明華", "李文珊", "王建國"],
      journal: "教育研究季刊",
      year: "2024",
      volume: "Vol. 68, No. 2",
      abstract: "本研究探討數位轉型如何重塑高等教育生態，分析其帶來的機遇與挑戰，並提出相應的適應策略。研究發現數位科技不僅改變了教學方式，也重新定義了學習體驗的本質。",
      category: "教育科技",
      downloadUrl: "#"
    },
    {
      title: "跨文化溝通在國際學術合作中的重要性",
      authors: ["陳雅琳", "林志明"],
      journal: "國際關係研究",
      year: "2024",
      volume: "Vol. 45, No. 1",
      abstract: "隨著全球化的深入發展，國際學術合作日益頻繁。本文分析跨文化溝通在建立有效學術合作關係中的關鍵作用，並提出改善跨文化溝通效果的實用建議。",
      category: "國際關係",
      downloadUrl: "#"
    },
    {
      title: "人工智能在學術研究中的應用前景",
      authors: ["黃志豪", "劉美玲", "吳彥良"],
      journal: "科技與社會",
      year: "2023",
      volume: "Vol. 32, No. 4",
      abstract: "人工智能技術正在改變學術研究的方法論。本研究評估AI技術在數據分析、文獻檢索、以及研究模式預測等方面的應用潛力，並討論相關的倫理考量。",
      category: "科技創新",
      downloadUrl: "#"
    }
  ];

  const books = [
    {
      title: "21世紀的學術創新：理論與實踐",
      authors: ["張教授", "李教授"],
      publisher: "學術出版社",
      year: "2024",
      isbn: "978-986-123-456-7",
      pages: "356頁",
      description: "本書系統性地探討21世紀學術創新的理論基礎與實踐經驗，涵蓋研究方法創新、跨學科合作模式、以及學術評價體系的變革。適合研究生、學者及對學術發展感興趣的讀者。",
      coverImage: bookCover,
      price: "NT$ 680",
      purchaseUrl: "#",
      category: "學術理論"
    },
    {
      title: "數位時代的教育變革",
      authors: ["王教授", "陳教授", "劉教授"],
      publisher: "教育研究出版社",
      year: "2024",
      isbn: "978-986-789-123-4",
      pages: "428頁",
      description: "深入分析數位科技如何重塑教育生態，從教學方法到學習評估，從課程設計到教育管理，全面探討數位時代教育變革的各個層面。",
      coverImage: bookCover,
      price: "NT$ 750",
      purchaseUrl: "#",
      category: "教育創新"
    }
  ];

  return (
    <section id="publications" className="professional-section bg-gradient-subtle">
      <div className="container mx-auto px-6">
        {/* Enhanced Section Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center px-6 py-3 rounded-full glass-morphism mb-8 bg-oxford-blue/5">
            <span className="text-sm font-semibold tracking-wider text-oxford-blue uppercase">Publications</span>
          </div>
          
          <h2 className="text-5xl lg:text-6xl font-display font-bold mb-6 text-oxford-blue">
            出版著作
          </h2>
          <p className="text-xl text-oxford-charcoal max-w-3xl mx-auto leading-relaxed">
            精選學術論文與專業著作，展現我們在各學術領域的研究成果與學術貢獻
          </p>
        </div>

        {/* Publications Hero */}
        <div className="mb-16">
          <Card className="academic-card overflow-hidden">
            <div className="grid md:grid-cols-2 gap-8 p-8">
              <div>
                <h3 className="text-2xl font-semibold text-primary mb-4">學術研究成果</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  我們的研究團隊致力於產出高品質的學術著作，涵蓋教育科技、國際關係、社會科學等多個領域。
                  每一篇論文都經過嚴格的同儕審查，確保學術品質與創新價值。
                </p>
                <div className="flex items-center space-x-6 text-sm text-muted-foreground">
                  <div className="flex items-center">
                    <BookOpen className="w-4 h-4 mr-2" />
                    <span>已發表論文 50+ 篇</span>
                  </div>
                  <div className="flex items-center">
                    <Calendar className="w-4 h-4 mr-2" />
                    <span>2024年新作 12 篇</span>
                  </div>
                </div>
              </div>
              <div className="relative">
                <img 
                  src={publicationsImage} 
                  alt="Academic publications and research materials" 
                  className="w-full h-64 object-cover rounded-lg"
                />
              </div>
            </div>
          </Card>
        </div>

        {/* Academic Articles */}
        <div className="mb-16">
          <h3 className="text-2xl font-semibold text-primary mb-8">學術論文</h3>
          <div className="space-y-6">
            {articles.map((article, index) => (
              <Card key={index} className="academic-card">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-xl mb-2">{article.title}</CardTitle>
                      <div className="flex items-center text-sm text-muted-foreground space-x-4 mb-2">
                        <div className="flex items-center">
                          <User className="w-4 h-4 mr-1" />
                          {article.authors.join(", ")}
                        </div>
                        <div className="flex items-center">
                          <Calendar className="w-4 h-4 mr-1" />
                          {article.year}
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {article.journal} • {article.volume}
                      </p>
                    </div>
                    <Badge variant="secondary">{article.category}</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    {article.abstract}
                  </p>
                  <div className="flex items-center space-x-4">
                    <Button variant="outline" size="sm" asChild>
                      <a href={article.downloadUrl}>
                        <Download className="w-4 h-4 mr-2" />
                        下載PDF
                      </a>
                    </Button>
                    <Button variant="ghost" size="sm">
                      <ExternalLink className="w-4 h-4 mr-2" />
                      查看詳情
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Books */}
        <div>
          <h3 className="text-2xl font-semibold text-primary mb-8">專業著作</h3>
          <div className="grid md:grid-cols-2 gap-8">
            {books.map((book, index) => (
              <Card key={index} className="academic-card overflow-hidden">
                <div className="flex">
                  <div className="w-32 flex-shrink-0">
                    <img 
                      src={book.coverImage} 
                      alt={`${book.title} book cover`}
                      className="w-full h-48 object-cover"
                    />
                  </div>
                  <div className="flex-1 p-6">
                    <div className="flex items-start justify-between mb-2">
                      <Badge variant="secondary" className="text-xs">
                        {book.category}
                      </Badge>
                      <span className="text-lg font-semibold text-accent">
                        {book.price}
                      </span>
                    </div>
                    
                    <h4 className="text-lg font-semibold text-primary mb-2">
                      {book.title}
                    </h4>
                    
                    <div className="text-sm text-muted-foreground mb-3 space-y-1">
                      <p>作者：{book.authors.join(", ")}</p>
                      <p>出版社：{book.publisher} ({book.year})</p>
                      <p>ISBN：{book.isbn}</p>
                      <p>頁數：{book.pages}</p>
                    </div>
                    
                    <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
                      {book.description}
                    </p>
                    
                    <div className="flex items-center space-x-3">
                      <Button size="sm" asChild>
                        <a href={book.purchaseUrl}>
                          <ExternalLink className="w-4 h-4 mr-2" />
                          購買連結
                        </a>
                      </Button>
                      <Button variant="outline" size="sm">
                        試讀章節
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Publications;
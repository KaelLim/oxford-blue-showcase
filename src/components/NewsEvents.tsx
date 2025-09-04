import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, MapPin, ArrowRight } from "lucide-react";

const NewsEvents = () => {
  const news = [
    {
      title: "國際學術研討會圓滿落幕",
      excerpt: "本院主辦的「21世紀人文社會科學發展趨勢」國際研討會成功舉行...",
      date: "2024年8月15日",
      category: "學術活動",
      image: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=400&h=250&fit=crop"
    },
    {
      title: "新書發表：《數位時代的教育變革》",
      excerpt: "本院教授最新著作探討數位科技對教育領域帶來的深刻影響...",
      date: "2024年8月10日",
      category: "出版動態",
      image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=250&fit=crop"
    },
    {
      title: "獲得國家科學委員會重要研究資助",
      excerpt: "本院三項研究計畫獲得國科會重要資助，總金額達新台幣兩千萬元...",
      date: "2024年8月5日",
      category: "研究成果",
      image: "https://images.unsplash.com/photo-1532619675605-1ede6c2ed2b0?w=400&h=250&fit=crop"
    }
  ];

  const events = [
    {
      title: "「未來學習」論壇",
      date: "2024年9月15日",
      time: "14:00 - 17:00",
      location: "學術會議廳",
      type: "論壇講座",
      status: "開放報名"
    },
    {
      title: "博士生學術發表會",
      date: "2024年9月22日",
      time: "09:00 - 12:00",
      location: "研究大樓",
      type: "學術發表",
      status: "即將開始"
    },
    {
      title: "國際合作夥伴交流會",
      date: "2024年10月1日",
      time: "10:00 - 16:00",
      location: "國際會議中心",
      type: "國際交流",
      status: "開放報名"
    }
  ];

  return (
    <section id="news" className="professional-section bg-background">
      <div className="container mx-auto px-6">
        {/* Enhanced Section Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center px-6 py-3 rounded-full glass-morphism mb-8 bg-oxford-blue/5">
            <span className="text-sm font-semibold tracking-wider text-oxford-blue uppercase">News & Events</span>
          </div>
          
          <h2 className="text-5xl lg:text-6xl font-display font-bold mb-6 text-oxford-blue">
            活動訊息
          </h2>
          <p className="text-xl text-oxford-charcoal max-w-3xl mx-auto leading-relaxed">
            掌握最新學術動態，參與重要學術活動，與學界同仁共同成長
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* News Section */}
          <div>
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-2xl font-semibold text-primary">最新消息</h3>
              <Button variant="outline" size="sm">
                查看全部 <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </div>
            
            <div className="space-y-6">
              {news.map((item, index) => (
                <Card key={index} className="academic-card overflow-hidden">
                  <div className="flex">
                    <img 
                      src={item.image} 
                      alt={item.title}
                      className="w-32 h-24 object-cover flex-shrink-0"
                    />
                    <div className="p-4 flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <Badge variant="secondary" className="text-xs">
                          {item.category}
                        </Badge>
                        <span className="text-xs text-muted-foreground">{item.date}</span>
                      </div>
                      <h4 className="font-semibold text-primary mb-1 line-clamp-1">
                        {item.title}
                      </h4>
                      <p className="text-sm text-muted-foreground line-clamp-2">
                        {item.excerpt}
                      </p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Events Section */}
          <div>
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-2xl font-semibold text-primary">近期活動</h3>
              <Button variant="outline" size="sm">
                活動報名 <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </div>
            
            <div className="space-y-4">
              {events.map((event, index) => (
                <Card key={index} className="academic-card">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg">{event.title}</CardTitle>
                      <Badge 
                        variant={event.status === "開放報名" ? "default" : "secondary"}
                        className="text-xs"
                      >
                        {event.status}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <div className="space-y-2 text-sm text-muted-foreground">
                      <div className="flex items-center">
                        <Calendar className="w-4 h-4 mr-2" />
                        {event.date}
                      </div>
                      <div className="flex items-center">
                        <Clock className="w-4 h-4 mr-2" />
                        {event.time}
                      </div>
                      <div className="flex items-center">
                        <MapPin className="w-4 h-4 mr-2" />
                        {event.location}
                      </div>
                    </div>
                    <Badge variant="outline" className="mt-3">
                      {event.type}
                    </Badge>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewsEvents;
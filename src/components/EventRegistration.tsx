import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, MapPin, Users, CheckCircle } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const EventRegistration = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { toast } = useToast();

  const upcomingEvents = [
    {
      id: 1,
      title: "「未來學習」國際論壇",
      date: "2024年9月15日",
      time: "14:00 - 17:00",
      location: "學術會議廳",
      capacity: "200人",
      registered: 156,
      description: "探討數位時代教育創新與未來學習趨勢，邀請國內外專家學者分享最新研究成果。",
      speakers: ["Prof. John Smith (Harvard)", "Prof. 李明華 (台大)", "Dr. Sarah Johnson (Oxford)"],
      fee: "免費",
      status: "開放報名"
    },
    {
      id: 2,
      title: "跨學科研究方法工作坊",
      date: "2024年9月22日",
      time: "09:00 - 16:00",
      location: "研究大樓 201室",
      capacity: "50人",
      registered: 38,
      description: "實務導向的研究方法工作坊，提供跨學科研究的理論基礎與實作經驗。",
      speakers: ["Prof. 王志明", "Dr. 陳美玲", "Prof. 劉建國"],
      fee: "NT$ 1,200",
      status: "開放報名"
    }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    toast({
      title: "報名成功！",
      description: "感謝您的報名，我們將於活動前一週寄送詳細資訊至您的信箱。",
    });
  };

  if (isSubmitted) {
    return (
      <section className="py-20 bg-secondary/20">
        <div className="container mx-auto px-6">
          <div className="max-w-2xl mx-auto text-center">
            <Card className="academic-card p-8">
              <div className="flex flex-col items-center">
                <CheckCircle className="w-16 h-16 text-green-500 mb-4" />
                <h2 className="text-2xl font-bold text-primary mb-2">報名成功！</h2>
                <p className="text-muted-foreground mb-6">
                  感謝您的報名，我們將於活動前一週寄送詳細資訊至您的信箱。
                </p>
                <Button 
                  onClick={() => setIsSubmitted(false)}
                  variant="outline"
                >
                  返回活動列表
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 bg-secondary/20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-primary">
            活動報名
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            參與我們的學術活動，與學界同仁交流互動，共同推動學術發展
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Event List */}
          <div className="lg:col-span-2 space-y-6">
            <h3 className="text-2xl font-semibold text-primary mb-6">即將舉辦的活動</h3>
            
            {upcomingEvents.map((event) => (
              <Card key={event.id} className="academic-card">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <CardTitle className="text-xl">{event.title}</CardTitle>
                    <div className="text-right">
                      <div className="text-lg font-semibold text-accent">{event.fee}</div>
                      <Badge className="mt-1" variant={event.status === "開放報名" ? "default" : "secondary"}>
                        {event.status}
                      </Badge>
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-4 mb-4">
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center text-muted-foreground">
                        <Calendar className="w-4 h-4 mr-2" />
                        {event.date}
                      </div>
                      <div className="flex items-center text-muted-foreground">
                        <Clock className="w-4 h-4 mr-2" />
                        {event.time}
                      </div>
                      <div className="flex items-center text-muted-foreground">
                        <MapPin className="w-4 h-4 mr-2" />
                        {event.location}
                      </div>
                      <div className="flex items-center text-muted-foreground">
                        <Users className="w-4 h-4 mr-2" />
                        {event.registered}/{event.capacity}
                      </div>
                    </div>
                    
                    <div>
                      <p className="text-sm text-muted-foreground mb-3">
                        {event.description}
                      </p>
                      <div className="text-sm">
                        <p className="font-medium text-primary mb-1">主講人：</p>
                        <ul className="text-muted-foreground space-y-1">
                          {event.speakers.map((speaker, index) => (
                            <li key={index}>• {speaker}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="text-sm text-muted-foreground">
                      剩餘名額：{parseInt(event.capacity) - event.registered} 人
                    </div>
                    <div className="w-full max-w-xs bg-muted rounded-full h-2 ml-4">
                      <div 
                        className="bg-accent h-2 rounded-full" 
                        style={{ width: `${(event.registered / parseInt(event.capacity)) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Registration Form */}
          <div>
            <Card className="academic-card sticky top-24">
              <CardHeader>
                <CardTitle>活動報名表</CardTitle>
                <p className="text-sm text-muted-foreground">
                  請填寫以下資訊完成報名
                </p>
              </CardHeader>
              
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <Label htmlFor="event">選擇活動 *</Label>
                    <Select required>
                      <SelectTrigger>
                        <SelectValue placeholder="請選擇要報名的活動" />
                      </SelectTrigger>
                      <SelectContent>
                        {upcomingEvents.map((event) => (
                          <SelectItem key={event.id} value={event.id.toString()}>
                            {event.title}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="name">姓名 *</Label>
                    <Input id="name" type="text" required placeholder="請輸入您的姓名" />
                  </div>

                  <div>
                    <Label htmlFor="email">電子信箱 *</Label>
                    <Input id="email" type="email" required placeholder="請輸入您的電子信箱" />
                  </div>

                  <div>
                    <Label htmlFor="phone">聯絡電話</Label>
                    <Input id="phone" type="tel" placeholder="請輸入您的聯絡電話" />
                  </div>

                  <div>
                    <Label htmlFor="affiliation">服務機構</Label>
                    <Input id="affiliation" placeholder="請輸入您的服務機構" />
                  </div>

                  <div>
                    <Label htmlFor="title">職稱</Label>
                    <Input id="title" placeholder="請輸入您的職稱" />
                  </div>

                  <div>
                    <Label htmlFor="dietary">特殊需求</Label>
                    <Textarea 
                      id="dietary" 
                      placeholder="如有飲食限制或其他特殊需求，請說明"
                      className="min-h-[80px]"
                    />
                  </div>

                  <div className="flex items-center space-x-2">
                    <Checkbox id="terms" required />
                    <Label htmlFor="terms" className="text-sm">
                      我同意遵守活動相關規定並接收活動通知 *
                    </Label>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Checkbox id="newsletter" />
                    <Label htmlFor="newsletter" className="text-sm">
                      我願意接收未來活動資訊
                    </Label>
                  </div>

                  <Button type="submit" className="w-full">
                    確認報名
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EventRegistration;
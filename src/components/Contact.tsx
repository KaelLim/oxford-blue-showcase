import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { toast } = useToast();

  const contactInfo = [
    {
      icon: <MapPin className="w-6 h-6 text-accent" />,
      title: "地址",
      content: "台北市大安區學術路123號\n研究大樓8樓",
      details: "Oxford Academic Institute"
    },
    {
      icon: <Phone className="w-6 h-6 text-accent" />,
      title: "電話",
      content: "+886-2-1234-5678",
      details: "服務時間：週一至週五 09:00-17:00"
    },
    {
      icon: <Mail className="w-6 h-6 text-accent" />,
      title: "電子信箱",
      content: "info@oxfordacademic.edu.tw",
      details: "一般諮詢與聯絡事宜"
    },
    {
      icon: <Clock className="w-6 h-6 text-accent" />,
      title: "辦公時間",
      content: "週一至週五 09:00-17:00",
      details: "國定假日休息"
    }
  ];

  const departments = [
    { value: "general", label: "一般諮詢" },
    { value: "research", label: "研究合作" },
    { value: "publications", label: "出版事宜" },
    { value: "events", label: "活動報名" },
    { value: "media", label: "媒體聯絡" },
    { value: "international", label: "國際事務" }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    toast({
      title: "訊息已送出！",
      description: "感謝您的聯絡，我們將在2個工作天內回覆您。",
    });
  };

  return (
    <section id="contact" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-primary">
            聯絡我們
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            歡迎與我們聯繫，我們樂意為您提供學術諮詢與合作機會
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Contact Information */}
          <div className="lg:col-span-1 space-y-6">
            <h3 className="text-2xl font-semibold text-primary mb-6">聯絡資訊</h3>
            
            {contactInfo.map((info, index) => (
              <Card key={index} className="academic-card p-6">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    {info.icon}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-primary mb-1">{info.title}</h4>
                    <p className="text-muted-foreground whitespace-pre-line mb-1">
                      {info.content}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {info.details}
                    </p>
                  </div>
                </div>
              </Card>
            ))}

            {/* Map Placeholder */}
            <Card className="academic-card overflow-hidden">
              <div className="aspect-video bg-muted relative">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="w-12 h-12 text-muted-foreground mx-auto mb-2" />
                    <p className="text-muted-foreground">地圖位置</p>
                    <p className="text-sm text-muted-foreground">台北市大安區學術路123號</p>
                  </div>
                </div>
              </div>
              <div className="p-4">
                <h4 className="font-semibold text-primary mb-2">交通資訊</h4>
                <div className="text-sm text-muted-foreground space-y-1">
                  <p>• 捷運：忠孝復興站 2號出口步行8分鐘</p>
                  <p>• 公車：復興幹線、204、212</p>
                  <p>• 停車：大樓地下室提供訪客停車位</p>
                </div>
              </div>
            </Card>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <Card className="academic-card">
              <CardHeader>
                <CardTitle className="text-2xl">聯絡表單</CardTitle>
                <p className="text-muted-foreground">
                  請填寫以下表單，我們將盡快回覆您的訊息
                </p>
              </CardHeader>
              
              <CardContent>
                {isSubmitted ? (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Send className="w-8 h-8 text-green-600" />
                    </div>
                    <h3 className="text-xl font-semibold text-primary mb-2">訊息已送出！</h3>
                    <p className="text-muted-foreground mb-6">
                      感謝您的聯絡，我們將在2個工作天內回覆您。
                    </p>
                    <Button 
                      onClick={() => setIsSubmitted(false)}
                      variant="outline"
                    >
                      發送新訊息
                    </Button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <Label htmlFor="name">姓名 *</Label>
                        <Input 
                          id="name" 
                          type="text" 
                          required 
                          placeholder="請輸入您的姓名" 
                        />
                      </div>
                      
                      <div>
                        <Label htmlFor="email">電子信箱 *</Label>
                        <Input 
                          id="email" 
                          type="email" 
                          required 
                          placeholder="請輸入您的電子信箱" 
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <Label htmlFor="phone">聯絡電話</Label>
                        <Input 
                          id="phone" 
                          type="tel" 
                          placeholder="請輸入您的聯絡電話" 
                        />
                      </div>
                      
                      <div>
                        <Label htmlFor="department">諮詢類別 *</Label>
                        <Select required>
                          <SelectTrigger>
                            <SelectValue placeholder="請選擇諮詢類別" />
                          </SelectTrigger>
                          <SelectContent>
                            {departments.map((dept) => (
                              <SelectItem key={dept.value} value={dept.value}>
                                {dept.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="organization">服務機構</Label>
                      <Input 
                        id="organization" 
                        placeholder="請輸入您的服務機構" 
                      />
                    </div>

                    <div>
                      <Label htmlFor="subject">主旨 *</Label>
                      <Input 
                        id="subject" 
                        required 
                        placeholder="請輸入訊息主旨" 
                      />
                    </div>

                    <div>
                      <Label htmlFor="message">訊息內容 *</Label>
                      <Textarea 
                        id="message" 
                        required 
                        placeholder="請詳細說明您的需求或問題"
                        className="min-h-[120px]"
                      />
                    </div>

                    <div className="flex items-center justify-between pt-4">
                      <p className="text-sm text-muted-foreground">
                        * 為必填欄位
                      </p>
                      <Button type="submit" size="lg">
                        <Send className="w-4 h-4 mr-2" />
                        送出訊息
                      </Button>
                    </div>
                  </form>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
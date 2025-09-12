import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import SimpleSelect from "@/components/ui/simple-select";
import { MapPin, Phone, Mail, Clock, Send, Loader2 } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useToast } from "@/hooks/use-toast";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { supabase } from "@/utils/supabase";

// Form validation schema
const contactFormSchema = z.object({
  name: z.string().min(1, "姓名為必填欄位"),
  email: z.string().email("請輸入有效的電子信箱"),
  phone: z.string().optional(),
  subject: z.string().min(1, "主旨為必填欄位"),
  message: z.string().min(10, "訊息內容至少需要10個字"),
  organization: z.string().optional(),
  department: z.string().min(1, "請選擇諮詢類別"),
});

type ContactFormData = z.infer<typeof contactFormSchema>;

const Contact = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();
  const { t } = useTranslation();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
    watch
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
  });

  const contactInfo = [
    {
      icon: <MapPin className="w-6 h-6 text-accent" />,
      title: t('contact.address', '地址'),
      content: "慈濟大學宗教與人文研究所\n花蓮縣花蓮市中央路三段701號",
      details: "Tzu Chi University"
    },
    {
      icon: <Phone className="w-6 h-6 text-accent" />,
      title: t('contact.phone', '電話'),
      content: "+886-3-856-5301",
      details: t('contact.office', '辦公時間：週一至週五 09:00-17:00')
    },
    {
      icon: <Mail className="w-6 h-6 text-accent" />,
      title: t('contact.email', '電子信箱'),
      content: "reysheng.her@gms.tcu.edu.tw",
      details: "學術交流與研究合作"
    },
    {
      icon: <Clock className="w-6 h-6 text-accent" />,
      title: t('contact.office', '辦公時間'),
      content: "週一至週五 09:00-17:00",
      details: "國定假日休息"
    }
  ];

  const departments = [
    { value: "general", label: "一般諮詢" },
    { value: "research", label: "研究合作" },
    { value: "publications", label: "出版事宜" },
    { value: "lecture", label: "演講邀請" },
    { value: "media", label: "媒體訪問" },
    { value: "academic", label: "學術交流" }
  ];

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    
    try {
      // Insert data into Supabase
      const { error } = await supabase
        .from('contacts')
        .insert({
          name: data.name,
          email: data.email,
          phone: data.phone || '',
          subject: data.subject,
          message: data.message,
          organization: data.organization || '',
        });

      if (error) {
        throw error;
      }

      // Success
      setIsSubmitted(true);
      reset();
      toast({
        title: "訊息已送出！",
        description: "感謝您的聯絡，我們將在2個工作天內回覆您。",
      });

      // Track analytics
      await supabase
        .from('analytics')
        .insert({
          page: 'contact_form_submit',
          visitor_id: localStorage.getItem('visitor_id') || 'anonymous',
          language: localStorage.getItem('preferredLanguage') || 'zh'
        });

    } catch (error) {
      console.error('Error submitting contact form:', error);
      toast({
        title: "發送失敗",
        description: "訊息發送時發生錯誤，請稍後再試或直接聯絡我們。",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-primary">
            {t('contact.title', '聯絡資訊')}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t('contact.getInTouch', '歡迎與我聯繫，我樂意為您提供學術諮詢與合作機會')}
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
                    <p className="text-sm text-muted-foreground">花蓮縣花蓮市中央路三段701號</p>
                  </div>
                </div>
              </div>
              <div className="p-4">
                <h4 className="font-semibold text-primary mb-2">交通資訊</h4>
                <div className="text-sm text-muted-foreground space-y-1">
                  <p>• 火車：花蓮車站轉搭計程車約20分鐘</p>
                  <p>• 飛機：花蓮機場轉搭計程車約15分鐘</p>
                  <p>• 停車：校園內提供訪客停車位</p>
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
                  請填寫以下表單，我將盡快回覆您的訊息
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
                      感謝您的聯絡，我將在2個工作天內回覆您。
                    </p>
                    <Button 
                      onClick={() => setIsSubmitted(false)}
                      variant="outline"
                    >
                      發送新訊息
                    </Button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <Label htmlFor="name">姓名 *</Label>
                        <Input 
                          id="name" 
                          type="text" 
                          placeholder="請輸入您的姓名"
                          {...register("name")}
                        />
                        {errors.name && (
                          <p className="text-sm text-red-500 mt-1">{errors.name.message}</p>
                        )}
                      </div>
                      
                      <div>
                        <Label htmlFor="email">電子信箱 *</Label>
                        <Input 
                          id="email" 
                          type="email" 
                          placeholder="請輸入您的電子信箱"
                          {...register("email")}
                        />
                        {errors.email && (
                          <p className="text-sm text-red-500 mt-1">{errors.email.message}</p>
                        )}
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <Label htmlFor="phone">聯絡電話</Label>
                        <Input 
                          id="phone" 
                          type="tel" 
                          placeholder="請輸入您的聯絡電話"
                          {...register("phone")}
                        />
                      </div>
                      
                      <div>
                        <Label htmlFor="department">諮詢類別 *</Label>
                        <SimpleSelect
                          options={departments}
                          placeholder="請選擇諮詢類別"
                          value={watch("department")}
                          onValueChange={(value) => setValue("department", value)}
                        />
                        {errors.department && (
                          <p className="text-sm text-red-500 mt-1">{errors.department.message}</p>
                        )}
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="organization">服務機構</Label>
                      <Input 
                        id="organization" 
                        placeholder="請輸入您的服務機構"
                        {...register("organization")}
                      />
                    </div>

                    <div>
                      <Label htmlFor="subject">主旨 *</Label>
                      <Input 
                        id="subject" 
                        placeholder="請輸入訊息主旨"
                        {...register("subject")}
                      />
                      {errors.subject && (
                        <p className="text-sm text-red-500 mt-1">{errors.subject.message}</p>
                      )}
                    </div>

                    <div>
                      <Label htmlFor="message">訊息內容 *</Label>
                      <Textarea 
                        id="message" 
                        placeholder="請詳細說明您的需求或問題"
                        className="min-h-[120px]"
                        {...register("message")}
                      />
                      {errors.message && (
                        <p className="text-sm text-red-500 mt-1">{errors.message.message}</p>
                      )}
                    </div>

                    <div className="flex items-center justify-between pt-4">
                      <p className="text-sm text-muted-foreground">
                        * 為必填欄位
                      </p>
                      <Button 
                        type="submit" 
                        size="lg"
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                            發送中...
                          </>
                        ) : (
                          <>
                            <Send className="w-4 h-4 mr-2" />
                            送出訊息
                          </>
                        )}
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
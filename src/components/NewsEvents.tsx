import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, MapPin, Users, Loader2 } from "lucide-react";
import { useState, useEffect } from "react";
import { useTranslation } from 'react-i18next';
import { supabase } from "@/utils/supabase";

interface EventData {
  title: string;
  description: string;
  venue: string;
  speaker: string;
  speaker_bio?: string;
}

interface Event {
  id: string;
  data_zh: EventData;
  data_en: EventData;
  event_type: string;
  event_date: string;
  start_time: string;
  end_time: string;
  max_participants?: number;
  registration_required: boolean;
  registration_deadline?: string;
  status: string;
  featured: boolean;
  registered_count?: number;
  available_slots?: number;
  can_register?: boolean;
}

const NewsEvents = () => {
  const { t, i18n } = useTranslation();
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      setLoading(true);
      setError(null);

      // Try to fetch from database first
      const { data, error: fetchError } = await supabase
        .from('events')
        .select('*')
        .eq('status', 'upcoming')
        .gte('event_date', new Date().toISOString().split('T')[0])
        .order('event_date', { ascending: true });

      if (fetchError) {
        throw fetchError;
      }

      // Add calculated fields for registration info
      const eventsWithCounts = (data || []).map(event => ({
        ...event,
        registered_count: 0, // Would be calculated by view in real implementation
        available_slots: event.max_participants || 999,
        can_register: event.registration_required && 
                      (!event.registration_deadline || new Date(event.registration_deadline) >= new Date())
      }));

      setEvents(eventsWithCounts);
    } catch (err) {
      console.error('Error fetching events:', err);
      setError('載入活動時發生錯誤');
      
      // Fallback data with JSON structure
      const fallbackEvents: Event[] = [
        {
          id: '1',
          data_zh: {
            title: '慈濟人文與社會實踐專題講座',
            description: '探討慈濟人文精神在現代社會實踐中的意義與價值。',
            venue: '慈濟大學人社院講堂',
            speaker: '何日生博士'
          },
          data_en: {
            title: 'Tzu Chi Humanities and Social Practice Lecture',
            description: 'Exploring the significance and value of Tzu Chi humanistic spirit.',
            venue: 'Tzu Chi University Humanities Auditorium', 
            speaker: 'Dr. Rey-Sheng Her'
          },
          event_type: 'lecture',
          event_date: '2024-10-15',
          start_time: '14:00:00',
          end_time: '16:00:00',
          max_participants: 100,
          registration_required: true,
          registration_deadline: '2024-10-10',
          status: 'upcoming',
          featured: true,
          registered_count: 15,
          available_slots: 85,
          can_register: true
        }
      ];
      setEvents(fallbackEvents);
    } finally {
      setLoading(false);
    }
  };

  const getEventData = (event: Event): EventData => {
    return i18n.language === 'en' ? event.data_en : event.data_zh;
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return i18n.language === 'en' 
      ? date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
      : date.toLocaleDateString('zh-TW', { year: 'numeric', month: 'long', day: 'numeric' });
  };

  const formatTime = (timeString?: string) => {
    return timeString ? timeString.slice(0, 5) : '';
  };

  const getCategoryLabel = (eventType: string) => {
    const categoryMap: Record<string, { zh: string; en: string }> = {
      'lecture': { zh: '學術演講', en: 'Lecture' },
      'conference': { zh: '學術會議', en: 'Conference' },
      'workshop': { zh: '工作坊', en: 'Workshop' },
      'seminar': { zh: '研討會', en: 'Seminar' }
    };
    
    return i18n.language === 'en' 
      ? categoryMap[eventType]?.en || eventType 
      : categoryMap[eventType]?.zh || eventType;
  };

  if (loading) {
    return (
      <section id="news" className="professional-section bg-background">
        <div className="container mx-auto px-6">
          <div className="text-center py-20">
            <Loader2 className="w-8 h-8 mx-auto animate-spin text-primary" />
            <p className="mt-4 text-muted-foreground">{t('common.loading')}</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="news" className="professional-section bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-primary">
            {t('events.title')}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t('events.subtitle')}
          </p>
          
          {error && (
            <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg max-w-md mx-auto">
              <p className="text-yellow-800 text-sm">{error}</p>
            </div>
          )}
        </div>

        {/* Featured Events */}
        {events.filter(event => event.featured).length > 0 && (
          <div className="mb-12">
            <h3 className="text-2xl font-bold text-primary mb-6">{t('events.featured')}</h3>
            <div className="grid md:grid-cols-2 gap-6">
              {events.filter(event => event.featured).map((event) => {
                const eventData = getEventData(event);
                return (
                  <Card key={event.id} className="academic-card overflow-hidden">
                    <div className="aspect-video bg-gradient-to-r from-oxford-blue to-oxford-blue-light relative">
                      <div className="absolute inset-0 flex items-center justify-center text-white">
                        <div className="text-center p-6">
                          <h4 className="text-xl font-bold mb-2">{eventData.title}</h4>
                          <p className="text-sm opacity-90">{formatDate(event.event_date)}</p>
                        </div>
                      </div>
                      <Badge className="absolute top-4 right-4 bg-oxford-gold text-oxford-blue">
                        {t('events.featured')}
                      </Badge>
                    </div>
                    <CardContent className="p-6">
                      <div className="space-y-3 mb-4">
                        <div className="flex items-center text-sm text-muted-foreground">
                          <Calendar className="w-4 h-4 mr-2" />
                          {formatDate(event.event_date)}
                        </div>
                        <div className="flex items-center text-sm text-muted-foreground">
                          <Clock className="w-4 h-4 mr-2" />
                          {formatTime(event.start_time)} - {formatTime(event.end_time)}
                        </div>
                        <div className="flex items-center text-sm text-muted-foreground">
                          <MapPin className="w-4 h-4 mr-2" />
                          {eventData.venue}
                        </div>
                        <div className="flex items-center text-sm text-muted-foreground">
                          <Users className="w-4 h-4 mr-2" />
                          {eventData.speaker}
                        </div>
                      </div>
                      
                      <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                        {eventData.description}
                      </p>

                      <div className="flex items-center justify-between">
                        <div className="text-xs text-muted-foreground">
                          {event.registration_required ? (
                            <span>
                              {event.available_slots} {t('events.available')} / {event.max_participants}
                            </span>
                          ) : (
                            <span>{t('events.free')}</span>
                          )}
                        </div>
                        <Button size="sm">
                          {t('events.registerNow')}
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        )}

        {/* All Events */}
        {events.filter(event => !event.featured).length > 0 && (
          <div>
            <h3 className="text-2xl font-semibold text-primary mb-6">{t('events.upcoming')}</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {events.filter(event => !event.featured).map((event) => {
                const eventData = getEventData(event);
                return (
                  <Card key={event.id} className="academic-card">
                    <CardHeader className="pb-3">
                      <div className="flex items-center justify-between mb-2">
                        <Badge variant="outline" className="text-xs">
                          {getCategoryLabel(event.event_type)}
                        </Badge>
                        <Badge variant="default" className="text-xs">
                          {event.can_register ? t('events.available') : t('events.eventFull')}
                        </Badge>
                      </div>
                      <CardTitle className="text-lg line-clamp-2">{eventData.title}</CardTitle>
                    </CardHeader>
                    
                    <CardContent className="pt-0">
                      <div className="space-y-2 mb-4">
                        <div className="flex items-center text-sm text-muted-foreground">
                          <Calendar className="w-4 h-4 mr-2" />
                          {formatDate(event.event_date)}
                        </div>
                        <div className="flex items-center text-sm text-muted-foreground">
                          <Clock className="w-4 h-4 mr-2" />
                          {formatTime(event.start_time)} - {formatTime(event.end_time)}
                        </div>
                        <div className="flex items-center text-sm text-muted-foreground">
                          <MapPin className="w-4 h-4 mr-2" />
                          {eventData.venue}
                        </div>
                      </div>
                      
                      <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                        {eventData.description}
                      </p>

                      <Button size="sm" className="w-full">
                        {t('events.register')}
                      </Button>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default NewsEvents;
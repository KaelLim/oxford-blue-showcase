import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Play, ExternalLink, Calendar } from "lucide-react";
import { useState } from "react";

const MediaVideo = () => {
  const [activeVideo, setActiveVideo] = useState<string | null>(null);

  const videos = [
    {
      id: "dQw4w9WgXcQ",
      title: "學術研究方法論講座",
      description: "探討現代學術研究的核心方法論，從理論建構到實證分析的完整流程。",
      speaker: "張教授",
      date: "2024年7月15日",
      duration: "45分鐘",
      thumbnail: "https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg"
    },
    {
      id: "jNQXAC9IVRw",
      title: "國際學術合作經驗分享",
      description: "分享與國際頂尖大學合作的寶貴經驗，以及如何建立有效的學術夥伴關係。",
      speaker: "李教授",
      date: "2024年7月8日",
      duration: "38分鐘",
      thumbnail: "https://img.youtube.com/vi/jNQXAC9IVRw/maxresdefault.jpg"
    },
    {
      id: "9bZkp7q19f0",
      title: "數位時代的教育創新",
      description: "探討數位科技如何改變傳統教育模式，以及未來教育發展的新趨勢。",
      speaker: "王教授",
      date: "2024年6月25日",
      duration: "52分鐘",
      thumbnail: "https://img.youtube.com/vi/9bZkp7q19f0/maxresdefault.jpg"
    },
    {
      id: "ScMzIvxBSi4",
      title: "跨學科研究的挑戰與機遇",
      description: "分析跨學科研究在當代學術環境中的重要性，以及如何克服相關挑戰。",
      speaker: "陳教授",
      date: "2024年6月18日",
      duration: "41分鐘",
      thumbnail: "https://img.youtube.com/vi/ScMzIvxBSi4/maxresdefault.jpg"
    }
  ];

  const handleVideoPlay = (videoId: string) => {
    setActiveVideo(videoId);
  };

  return (
    <section id="media" className="py-20 bg-secondary/20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-primary">
            影音視頻
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            精選學術講座與研討會視頻，與頂尖學者一同探索知識的前沿
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {videos.map((video, index) => (
            <Card key={index} className="academic-card overflow-hidden group">
              <div className="relative">
                {activeVideo === video.id ? (
                  <div className="aspect-video">
                    <iframe
                      width="100%"
                      height="100%"
                      src={`https://www.youtube.com/embed/${video.id}?autoplay=1`}
                      title={video.title}
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="rounded-t-lg"
                    ></iframe>
                  </div>
                ) : (
                  <div className="relative aspect-video overflow-hidden">
                    <img 
                      src={video.thumbnail} 
                      alt={video.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition-colors duration-300"></div>
                    <button
                      onClick={() => handleVideoPlay(video.id)}
                      className="absolute inset-0 flex items-center justify-center group-hover:scale-110 transition-transform duration-300"
                    >
                      <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center shadow-lg">
                        <Play className="w-6 h-6 text-primary ml-1" fill="currentColor" />
                      </div>
                    </button>
                  </div>
                )}
              </div>
              
              <CardHeader>
                <CardTitle className="text-xl group-hover:text-accent transition-colors">
                  {video.title}
                </CardTitle>
                <div className="flex items-center text-sm text-muted-foreground space-x-4">
                  <span className="flex items-center">
                    <Calendar className="w-4 h-4 mr-1" />
                    {video.date}
                  </span>
                  <span>{video.duration}</span>
                  <span>主講：{video.speaker}</span>
                </div>
              </CardHeader>
              
              <CardContent>
                <p className="text-muted-foreground mb-4">{video.description}</p>
                <div className="flex items-center justify-between">
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => handleVideoPlay(video.id)}
                    className="group-hover:border-accent group-hover:text-accent transition-colors"
                  >
                    <Play className="w-4 h-4 mr-2" />
                    播放視頻
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="sm"
                    asChild
                  >
                    <a 
                      href={`https://www.youtube.com/watch?v=${video.id}`} 
                      target="_blank" 
                      rel="noopener noreferrer"
                    >
                      <ExternalLink className="w-4 h-4 mr-2" />
                      YouTube
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MediaVideo;
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, List, Rss, AlertCircle } from "lucide-react";
import { useState, useEffect } from "react";

interface Video {
  id: string;
  title: string;
  description: string;
  publishedAt: string;
  thumbnail: string;
  author?: string;
}

const MediaVideo = () => {
  const [playlistVideos, setPlaylistVideos] = useState<Video[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showChannelEmbed, setShowChannelEmbed] = useState(false);
  
  // YouTube 頻道 ID
  const CHANNEL_ID = "UC73VRpYZaXC9-Px2rvs8sjA";
  
  // 從 YouTube RSS feed 解析影片資訊
  const parseRSSFeed = (xmlText: string): Video[] => {
    const parser = new DOMParser();
    const xmlDoc = parser.parseFromString(xmlText, "text/xml");
    const entries = xmlDoc.getElementsByTagName("entry");
    const videos: Video[] = [];
    
    for (let i = 0; i < Math.min(entries.length, 6); i++) {
      const entry = entries[i];
      
      // 獲取影片 ID
      const videoId = entry.getElementsByTagName("yt:videoId")[0]?.textContent || "";
      
      // 獲取標題
      const title = entry.getElementsByTagName("title")[0]?.textContent || "";
      
      // 獲取描述（媒體描述）
      const mediaGroup = entry.getElementsByTagName("media:group")[0];
      const description = mediaGroup?.getElementsByTagName("media:description")[0]?.textContent || "";
      
      // 獲取發布日期
      const published = entry.getElementsByTagName("published")[0]?.textContent || "";
      const publishedDate = new Date(published);
      const formattedDate = `${publishedDate.getFullYear()}年${publishedDate.getMonth() + 1}月${publishedDate.getDate()}日`;
      
      // 獲取作者
      const author = entry.getElementsByTagName("author")[0]?.getElementsByTagName("name")[0]?.textContent || "";
      
      // 構建縮圖 URL
      const thumbnail = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
      
      if (videoId && title) {
        videos.push({
          id: videoId,
          title: title.length > 50 ? title.substring(0, 50) + "..." : title,
          description: description.length > 100 ? description.substring(0, 100) + "..." : description,
          publishedAt: formattedDate,
          thumbnail,
          author
        });
      }
    }
    
    return videos;
  };

  useEffect(() => {
    const fetchChannelVideos = async () => {
      try {
        setLoading(true);
        setError(null);
        
        // YouTube RSS feed URL (using channel ID)
        const rssFeedUrl = `https://www.youtube.com/feeds/videos.xml?channel_id=${CHANNEL_ID}`;
        
        // 使用 CORS proxy (適用於開發環境)
        const corsProxyUrl = `https://api.allorigins.win/get?url=${encodeURIComponent(rssFeedUrl)}`;
        
        try {
          const response = await fetch(corsProxyUrl);
          const data = await response.json();
          
          if (data.contents) {
            const videos = parseRSSFeed(data.contents);
            if (videos.length > 0) {
              setPlaylistVideos(videos);
            } else {
              throw new Error("無法從 RSS feed 解析影片資料");
            }
          } else {
            throw new Error("無法獲取 RSS feed 內容");
          }
        } catch (fetchError) {
          // 如果 CORS proxy 失敗，使用備用資料
          console.error("RSS fetch failed:", fetchError);
          
          // 備用靜態資料
          const fallbackVideos: Video[] = [
            {
              id: "P60X968vsbU",
              title: "學術研究方法論講座",
              description: "探討現代學術研究的核心方法論。",
              publishedAt: "2024年7月15日",
              thumbnail: `https://img.youtube.com/vi/P60X968vsbU/hqdefault.jpg`
            },
            {
              id: "example2",
              title: "國際學術合作經驗分享",
              description: "分享與國際頂尖大學合作的經驗。",
              publishedAt: "2024年7月8日",
              thumbnail: `https://img.youtube.com/vi/example2/hqdefault.jpg`
            }
          ];
          
          setPlaylistVideos(fallbackVideos);
          setError("無法載入最新影片，顯示範例內容。");
        }
      } catch (err) {
        console.error("Error fetching videos:", err);
        setError("載入影片時發生錯誤");
      } finally {
        setLoading(false);
      }
    };

    fetchChannelVideos();
  }, []);

  const handleChannelView = () => {
    window.open(`https://www.youtube.com/channel/${CHANNEL_ID}`, '_blank');
  };

  const handleRSSFeed = () => {
    const rssFeedUrl = `https://www.youtube.com/feeds/videos.xml?channel_id=${CHANNEL_ID}`;
    window.open(rssFeedUrl, '_blank');
  };

  const handleVideoClick = (videoId: string) => {
    window.open(`https://www.youtube.com/watch?v=${videoId}`, '_blank');
  };

  if (loading) {
    return (
      <section id="media" className="py-12 bg-secondary/20">
        <div className="container mx-auto px-6">
          <div className="text-center">
            <p className="text-lg text-muted-foreground">載入影片中...</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="media" className="py-12 bg-secondary/20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-3 text-primary">
            影音視頻
          </h2>
          <p className="text-base text-muted-foreground max-w-2xl mx-auto mb-4">
            何日生博士的學術講座與影片
          </p>
          
          {/* 錯誤提示 */}
          {error && (
            <div className="mb-3 p-2 bg-yellow-50 border border-yellow-200 rounded-lg max-w-md mx-auto">
              <div className="flex items-center gap-2 text-yellow-800 text-xs">
                <AlertCircle className="w-3 h-3" />
                <span>{error}</span>
              </div>
            </div>
          )}
          
          {/* 頻道和 RSS 按鈕 */}
          <div className="flex justify-center gap-2">
            <Button 
              onClick={() => setShowChannelEmbed(!showChannelEmbed)}
              variant="outline"
              size="sm"
              className="text-xs"
            >
              <List className="w-3 h-3 mr-1" />
              {showChannelEmbed ? '隱藏' : '顯示'}頻道
            </Button>
            <Button 
              onClick={handleChannelView}
              variant="outline"
              size="sm"
              className="text-xs"
            >
              YouTube 頻道
            </Button>
            <Button 
              onClick={handleRSSFeed}
              variant="outline"
              size="sm"
              className="text-xs"
            >
              <Rss className="w-3 h-3 mr-1" />
              RSS
            </Button>
          </div>
        </div>

        {/* 頻道嵌入 (可摺疊) */}
        {showChannelEmbed && (
          <div className="mb-8 max-w-3xl mx-auto">
            <Card className="academic-card overflow-hidden">
              <CardHeader>
                <CardTitle className="text-2xl">何日生博士 YouTube 頻道</CardTitle>
              </CardHeader>
              <CardContent className="p-4">
                <div className="aspect-video">
                  <iframe
                    width="100%"
                    height="100%"
                    src={`https://www.youtube.com/embed/live_stream?channel=${CHANNEL_ID}`}
                    title="YouTube Channel"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    className="rounded-lg"
                  ></iframe>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* 影片展示 - 直接點擊跳轉 */}
        {playlistVideos.length > 0 && (
          <div className="grid md:grid-cols-3 gap-4 max-w-6xl mx-auto">
            {playlistVideos.map((video, index) => (
              <Card key={index} className="academic-card overflow-hidden group hover:shadow-lg transition-shadow">
                <div
                  className="block cursor-pointer"
                  onClick={() => handleVideoClick(video.id)}
                >
                  <div className="relative aspect-video overflow-hidden cursor-pointer">
                    <img 
                      src={video.thumbnail} 
                      alt={video.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      onError={(e) => {
                        const img = e.target as HTMLImageElement;
                        if (!img.src.includes('mqdefault')) {
                          img.src = `https://img.youtube.com/vi/${video.id}/mqdefault.jpg`;
                        } else {
                          img.src = `https://img.youtube.com/vi/${video.id}/default.jpg`;
                        }
                      }}
                    />
                    <div className="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition-colors duration-300"></div>
                  </div>
                  
                  <div className="p-4">
                    <h3 className="font-semibold text-sm mb-1 line-clamp-2 group-hover:text-accent transition-colors">
                      {video.title}
                    </h3>
                    <div className="flex items-center text-xs text-muted-foreground mb-2">
                      <Calendar className="w-3 h-3 mr-1" />
                      <span>{video.publishedAt}</span>
                      {video.author && (
                        <span className="ml-2 truncate">• {video.author}</span>
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground line-clamp-2">
                      {video.description}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}

        {/* RSS Feed 資訊 - 更精簡 */}
        <div className="mt-8 text-center">
          <div className="inline-flex items-center gap-2 text-xs text-muted-foreground">
            <Rss className="w-3 h-3 text-orange-500" />
            <span>RSS Feed 訂閱:</span>
            <code className="bg-muted px-2 py-0.5 rounded text-xs">
              channel_id={CHANNEL_ID}
            </code>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MediaVideo;
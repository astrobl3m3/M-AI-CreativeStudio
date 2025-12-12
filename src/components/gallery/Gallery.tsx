import { useState } from 'react'
import { GeneratedImage, GeneratedVideo, GeneratedMusic, GeneratedSpeech } from '@/lib/types'
import { ImageCard } from './ImageCard'
import { VideoCard } from './VideoCard'
import { MusicCard } from './MusicCard'
import { SpeechCard } from './SpeechCard'
import { ImageDetailDialog } from './ImageDetailDialog'
import { VideoDetailDialog } from './VideoDetailDialog'
import { MusicDetailDialog } from './MusicDetailDialog'
import { SpeechDetailDialog } from './SpeechDetailDialog'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { Image as ImageIcon, Video, MusicNotes, Microphone, Clock } from '@phosphor-icons/react'

interface GalleryProps {
  images: GeneratedImage[]
  videos: GeneratedVideo[]
  music?: GeneratedMusic[]
  speech?: GeneratedSpeech[]
  onCreateVariation?: (image: GeneratedImage) => void
  onDownloadImage?: (image: GeneratedImage) => void
  onDownloadVideo?: (video: GeneratedVideo) => void
  onDownloadMusic?: (music: GeneratedMusic) => void
  onDownloadSpeech?: (speech: GeneratedSpeech) => void
  onDeleteImage?: (imageId: string) => void
  onDeleteVideo?: (videoId: string) => void
  onDeleteMusic?: (musicId: string) => void
  onDeleteSpeech?: (speechId: string) => void
  onUpscaleImage?: (image: GeneratedImage) => void
  onEnhanceImage?: (imageId: string) => void
}

export function Gallery({
  images,
  videos,
  music = [],
  speech = [],
  onCreateVariation,
  onDownloadImage,
  onDownloadVideo,
  onDownloadMusic,
  onDownloadSpeech,
  onDeleteImage,
  onDeleteVideo,
  onDeleteMusic,
  onDeleteSpeech,
  onUpscaleImage,
  onEnhanceImage,
}: GalleryProps) {
  const [selectedImage, setSelectedImage] = useState<GeneratedImage | null>(null)
  const [selectedVideo, setSelectedVideo] = useState<GeneratedVideo | null>(null)
  const [selectedMusic, setSelectedMusic] = useState<GeneratedMusic | null>(null)
  const [selectedSpeech, setSelectedSpeech] = useState<GeneratedSpeech | null>(null)
  
  const sortedImages = [...images].sort((a, b) => b.createdAt - a.createdAt)
  const sortedVideos = [...videos].sort((a, b) => b.createdAt - a.createdAt)
  const sortedMusic = [...music].sort((a, b) => b.createdAt - a.createdAt)
  const sortedSpeech = [...speech].sort((a, b) => b.createdAt - a.createdAt)

  return (
    <div className="h-full flex flex-col">
      <div className="p-6 border-b border-border/50 bg-card/20 backdrop-blur-sm">
        <div className="flex items-center gap-2 mb-4">
          <Clock size={24} className="text-primary" weight="fill" />
          <h2 className="text-xl font-semibold">Generation History</h2>
        </div>

        <Tabs defaultValue="images" className="w-full">
          <TabsList className="w-full grid grid-cols-4 bg-muted/50">
            <TabsTrigger value="images" className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              <ImageIcon size={18} />
              Images ({images.length})
            </TabsTrigger>
            <TabsTrigger value="videos" className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              <Video size={18} />
              Videos ({videos.length})
            </TabsTrigger>
            <TabsTrigger value="music" className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              <MusicNotes size={18} />
              Music ({music.length})
            </TabsTrigger>
            <TabsTrigger value="speech" className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              <Microphone size={18} />
              Speech ({speech.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="images" className="mt-4">
            <ScrollArea className="h-[calc(100vh-280px)]">
              {sortedImages.length === 0 ? (
                <div className="text-center py-12 px-4">
                  <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/10 mb-4">
                    <ImageIcon size={48} className="text-primary" />
                  </div>
                  <p className="text-sm text-muted-foreground">
                    No images generated yet. Start creating with AI!
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pr-4">
                  {sortedImages.map((image) => (
                    <ImageCard
                      key={image.id}
                      image={image}
                      onCreateVariation={onCreateVariation}
                      onDownload={onDownloadImage}
                      onDelete={onDeleteImage}
                      onView={setSelectedImage}
                      onUpscale={onUpscaleImage}
                      onEnhance={onEnhanceImage}
                    />
                  ))}
                </div>
              )}
            </ScrollArea>
          </TabsContent>

          <TabsContent value="videos" className="mt-4">
            <ScrollArea className="h-[calc(100vh-280px)]">
              {sortedVideos.length === 0 ? (
                <div className="text-center py-12 px-4">
                  <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/10 mb-4">
                    <Video size={48} className="text-primary" />
                  </div>
                  <p className="text-sm text-muted-foreground">
                    No videos generated yet. Try creating a video!
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pr-4">
                  {sortedVideos.map((video) => (
                    <VideoCard
                      key={video.id}
                      video={video}
                      onDownload={onDownloadVideo}
                      onDelete={onDeleteVideo}
                      onView={setSelectedVideo}
                    />
                  ))}
                </div>
              )}
            </ScrollArea>
          </TabsContent>

          <TabsContent value="music" className="mt-4">
            <ScrollArea className="h-[calc(100vh-280px)]">
              {sortedMusic.length === 0 ? (
                <div className="text-center py-12 px-4">
                  <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/10 mb-4">
                    <MusicNotes size={48} className="text-primary" />
                  </div>
                  <p className="text-sm text-muted-foreground">
                    No music generated yet. Create some tracks!
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pr-4">
                  {sortedMusic.map((musicItem) => (
                    <MusicCard
                      key={musicItem.id}
                      music={musicItem}
                      onDownload={onDownloadMusic}
                      onDelete={onDeleteMusic}
                      onView={setSelectedMusic}
                    />
                  ))}
                </div>
              )}
            </ScrollArea>
          </TabsContent>

          <TabsContent value="speech" className="mt-4">
            <ScrollArea className="h-[calc(100vh-280px)]">
              {sortedSpeech.length === 0 ? (
                <div className="text-center py-12 px-4">
                  <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/10 mb-4">
                    <Microphone size={48} className="text-primary" />
                  </div>
                  <p className="text-sm text-muted-foreground">
                    No speech generated yet. Create some voiceovers!
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pr-4">
                  {sortedSpeech.map((speechItem) => (
                    <SpeechCard
                      key={speechItem.id}
                      speech={speechItem}
                      onDownload={onDownloadSpeech}
                      onDelete={onDeleteSpeech}
                      onView={setSelectedSpeech}
                    />
                  ))}
                </div>
              )}
            </ScrollArea>
          </TabsContent>
        </Tabs>
      </div>

      <ImageDetailDialog
        image={selectedImage}
        open={selectedImage !== null}
        onOpenChange={(open) => !open && setSelectedImage(null)}
        onUpscale={onUpscaleImage}
        onEnhance={onEnhanceImage}
      />

      <VideoDetailDialog
        video={selectedVideo}
        open={selectedVideo !== null}
        onOpenChange={(open) => !open && setSelectedVideo(null)}
      />

      <MusicDetailDialog
        music={selectedMusic}
        open={selectedMusic !== null}
        onOpenChange={(open) => !open && setSelectedMusic(null)}
      />

      <SpeechDetailDialog
        speech={selectedSpeech}
        open={selectedSpeech !== null}
        onOpenChange={(open) => !open && setSelectedSpeech(null)}
      />
    </div>
  )
}

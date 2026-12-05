import { youtubeEmbedUrl } from '../lib/media';

// Player de mídia: YouTube (embed), vídeo direto (mp4/webm) ou áudio (mp3).
export default function MediaPlayer({
  url,
  kind,
  title,
}: {
  url: string;
  kind: 'video' | 'audio';
  title: string;
}) {
  const yt = kind === 'video' ? youtubeEmbedUrl(url) : null;
  if (yt) {
    return (
      <div className="video-wrap">
        <iframe
          src={yt}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    );
  }
  if (kind === 'video') {
    return (
      <div className="video-wrap">
        <video src={url} controls preload="metadata" />
      </div>
    );
  }
  return <audio className="audio-player" src={url} controls preload="metadata" />;
}

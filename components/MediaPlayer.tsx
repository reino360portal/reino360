import { instagramEmbedUrl, youtubeEmbedUrl } from '../lib/media';

// Player de mídia: Instagram (embed oficial), YouTube (embed), vídeo direto
// (mp4/webm) ou áudio (mp3).
export default function MediaPlayer({
  url,
  kind,
  title,
}: {
  url: string;
  kind: 'video' | 'audio';
  title: string;
}) {
  const ig = kind === 'video' ? instagramEmbedUrl(url) : null;
  if (ig) {
    return (
      <div>
        <div className="video-wrap-vertical">
          <iframe src={ig} title={title} allowFullScreen />
        </div>
        <p className="muted">
          <a href={url} target="_blank" rel="noreferrer">
            Abrir no Instagram
          </a>
        </p>
      </div>
    );
  }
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

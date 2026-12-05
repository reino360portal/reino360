'use client';

import { useEffect, useRef, useState } from 'react';
import { formatDuration, saveLocalEpisode, type LocalEpisode } from '../lib/media';

// Estúdio de gravação no navegador (MediaRecorder + getUserMedia).
// Grava áudio ou vídeo, permite baixar o arquivo e salvar o episódio na
// lista deste navegador. O upload do arquivo para a nuvem ainda não está
// ligado: para o episódio aparecer para todos, faça o download, suba o
// arquivo (YouTube, Google Drive ou outro) e cadastre o link no painel.
export default function PodcastStudio({ onSaved }: { onSaved: (ep: LocalEpisode) => void }) {
  const [mode, setMode] = useState<'audio' | 'video'>('video');
  const [recording, setRecording] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [blobUrl, setBlobUrl] = useState('');
  const [hasBlob, setHasBlob] = useState(false);
  const [error, setError] = useState('');
  const [title, setTitle] = useState('');
  const [saved, setSaved] = useState(false);

  const streamRef = useRef<MediaStream | null>(null);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const previewRef = useRef<HTMLVideoElement | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  function stopStream() {
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
  }

  useEffect(
    () => () => {
      if (timerRef.current) clearInterval(timerRef.current);
      stopStream();
    },
    [],
  );

  function pickMimeType(video: boolean): string {
    if (typeof window === 'undefined' || !window.MediaRecorder) return '';
    const candidates = video
      ? ['video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm']
      : ['audio/webm;codecs=opus', 'audio/webm'];
    for (const c of candidates) {
      if (MediaRecorder.isTypeSupported(c)) return c;
    }
    return '';
  }

  async function start() {
    setError('');
    setSaved(false);
    setHasBlob(false);
    setBlobUrl('');
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: true,
        video: mode === 'video' ? { width: { ideal: 1280 }, height: { ideal: 720 } } : false,
      });
      streamRef.current = stream;
      if (previewRef.current) previewRef.current.srcObject = stream;
      const mimeType = pickMimeType(mode === 'video');
      const rec = mimeType ? new MediaRecorder(stream, { mimeType }) : new MediaRecorder(stream);
      chunksRef.current = [];
      rec.ondataavailable = (e) => {
        if (e.data.size) chunksRef.current.push(e.data);
      };
      rec.onstop = () => {
        const b = new Blob(chunksRef.current, {
          type: rec.mimeType || (mode === 'video' ? 'video/webm' : 'audio/webm'),
        });
        setHasBlob(true);
        setBlobUrl(URL.createObjectURL(b));
        stopStream();
      };
      recorderRef.current = rec;
      rec.start(250);
      setElapsed(0);
      timerRef.current = setInterval(() => setElapsed((s) => s + 1), 1000);
      setRecording(true);
    } catch {
      setError(
        'Não foi possível acessar a câmera/microfone. Permita o acesso no navegador e tente de novo. A gravação precisa de câmera e microfone no aparelho.',
      );
    }
  }

  function stop() {
    if (timerRef.current) clearInterval(timerRef.current);
    recorderRef.current?.stop();
    setRecording(false);
  }

  function save() {
    if (!hasBlob) return;
    const ep: LocalEpisode = {
      id: crypto.randomUUID(),
      title: title.trim() || `Episódio gravado em ${new Date().toLocaleDateString('pt-BR')}`,
      description: 'Episódio gravado no estúdio do Reino360 neste navegador.',
      media_kind: mode,
      duration_seconds: elapsed,
      published_at: new Date().toISOString(),
    };
    saveLocalEpisode(ep);
    onSaved(ep);
    setSaved(true);
  }

  const fileName = `podcast-reino360-${new Date().toISOString().slice(0, 10)}.webm`;

  return (
    <div className="card">
      <h3>Estúdio — gravar podcast ao vivo</h3>
      <p>
        Grave o episódio com áudio ou com vídeo, direto no navegador. Depois
        baixe o arquivo e salve o episódio na lista abaixo.
      </p>

      <div className="tabs">
        <button
          type="button"
          className={mode === 'video' ? 'active' : ''}
          onClick={() => {
            if (!recording) setMode('video');
          }}
        >
          Com vídeo
        </button>
        <button
          type="button"
          className={mode === 'audio' ? 'active' : ''}
          onClick={() => {
            if (!recording) setMode('audio');
          }}
        >
          Só áudio
        </button>
      </div>

      {mode === 'video' && (
        <video
          ref={previewRef}
          className="studio-video"
          autoPlay
          muted
          playsInline
          style={{ display: recording || hasBlob ? 'block' : 'none' }}
        />
      )}

      <p className="price">{formatDuration(elapsed)}</p>

      {error && <p className="error">{error}</p>}

      {!recording ? (
        <button className="btn" type="button" onClick={start}>
          ● Começar a gravar
        </button>
      ) : (
        <button className="btn" type="button" onClick={stop}>
          ■ Parar gravação
        </button>
      )}

      {hasBlob && blobUrl && (
        <>
          <h3>Ouça / assista a gravação</h3>
          {mode === 'video' ? (
            <div className="video-wrap">
              <video src={blobUrl} controls />
            </div>
          ) : (
            <audio className="audio-player" src={blobUrl} controls />
          )}
          <p>
            <a className="btn secondary" href={blobUrl} download={fileName}>
              Baixar gravação ({fileName})
            </a>
          </p>
          <label>
            Título do episódio
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Ex.: Fé em tempos difíceis — Ep. 1"
            />
          </label>
          <button className="btn" type="button" onClick={save}>
            Salvar episódio na lista
          </button>
          {saved && (
            <p className="notice">
              Episódio salvo na lista deste navegador. Lembre de baixar o arquivo
              para guardar a gravação — ela não fica salva na nuvem.
            </p>
          )}
        </>
      )}

      <p className="muted">
        A gravação fica salva só neste navegador. Para o episódio aparecer para
        todo mundo, faça o download, suba o arquivo (YouTube, Google Drive ou
        outro) e cadastre o link no painel da igreja, aba &ldquo;TV, Rádio e
        Podcast&rdquo;.
      </p>
    </div>
  );
}

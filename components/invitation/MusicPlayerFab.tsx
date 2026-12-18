"use client";

import {
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
  type ReactElement,
  type Ref,
} from "react";

export interface MusicPlayerHandle {
  playFromUserGesture: () => Promise<void>;
}

interface MusicPlayerFabProps {
  readonly src: string;
  readonly label: string;
  readonly ref?: Ref<MusicPlayerHandle>;
}

export function MusicPlayerFab({
  src,
  label,
  ref,
}: MusicPlayerFabProps): ReactElement {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasAudioError, setHasAudioError] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0.75;

    const handleEnded = () => setIsPlaying(false);
    const handlePause = () => setIsPlaying(false);
    const handlePlay = () => setIsPlaying(true);

    audio.addEventListener("ended", handleEnded);
    audio.addEventListener("pause", handlePause);
    audio.addEventListener("play", handlePlay);

    return () => {
      audio.removeEventListener("ended", handleEnded);
      audio.removeEventListener("pause", handlePause);
      audio.removeEventListener("play", handlePlay);
    };
  }, []);

  const attemptPlay = async () => {
    const audio = audioRef.current;
    if (!audio || hasAudioError) return;

    try {
      await audio.play();
      setIsPlaying(true);
    } catch {
      // El navegador bloqueó la reproducción automática; el usuario puede pulsar el botón manualmente.
      setIsPlaying(false);
    }
  };

  useImperativeHandle(ref, () => ({
    playFromUserGesture: attemptPlay,
  }));

  const handleToggle = async () => {
    const audio = audioRef.current;
    if (!audio || hasAudioError) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
      return;
    }

    await attemptPlay();
  };

  return (
    <>
      <audio
        ref={audioRef}
        loop
        preload="metadata"
        onError={() => setHasAudioError(true)}
      >
        <source src={src} type="audio/wav" />
      </audio>

      <button
        type="button"
        onClick={handleToggle}
        disabled={hasAudioError}
        aria-label={
          hasAudioError
            ? `${label} no disponible`
            : isPlaying
              ? `Pausar ${label}`
              : `Reproducir ${label}`
        }
        aria-pressed={isPlaying}
        title={isPlaying ? "Pausar música" : "Escuchar música"}
        className="animate-fab-pulse fixed bottom-5 right-5 z-40 flex h-14 w-14 cursor-pointer items-center justify-center rounded-full border-2 border-paper-cream bg-gradient-to-br from-backdrop-rose to-plum-deep text-paper-cream shadow-lg transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-paper-cream disabled:cursor-not-allowed disabled:opacity-50"
      >
        {isPlaying ? (
          <svg
            viewBox="0 0 24 24"
            className="h-6 w-6"
            fill="currentColor"
            aria-hidden="true"
          >
            <rect x="6" y="5" width="4" height="14" rx="1.2" />
            <rect x="14" y="5" width="4" height="14" rx="1.2" />
          </svg>
        ) : (
          <svg
            viewBox="0 0 24 24"
            className="h-6 w-6"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M9 18V5l12-2v13" />
            <circle cx="6" cy="18" r="3" fill="currentColor" />
            <circle cx="18" cy="16" r="3" fill="currentColor" />
          </svg>
        )}
      </button>
    </>
  );
}

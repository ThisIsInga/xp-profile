
import { useRef, useState } from 'react';
import style from './MusicPlayer.module.css';

interface MusicPlayerProps {
  url: string;
  title: string;
  artist: string;
}

export default function MusicPlayer({
  url,
  title,
  artist,
}: MusicPlayerProps) {
  const audioRef = useRef<HTMLAudioElement>(null);

  const [playing, setPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.5);

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      try {
        await audio.play();
      } catch (error) {
        console.error('Не удалось воспроизвести музыку:', error);
      }
    } else {
      audio.pause();
    }
  };

  const handleVolumeChange = (value: number) => {
    setVolume(value);

    if (audioRef.current) {
      audioRef.current.volume = value;
    }
  };

  const formatTime = (time: number) => {
    if (!Number.isFinite(time)) return '0:00';

    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);

    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  return (
    <div className={style.player}>
      <audio
        ref={audioRef}
        src={url}
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => {
          setDuration(e.currentTarget.duration);
          e.currentTarget.volume = volume;
        }}
        onEnded={() => setPlaying(false)}
      />

      <button
        className={style.playButton}
        onClick={togglePlay}
        aria-label={playing ? 'Pause' : 'Play'}
      >
        {playing ? '❚❚' : '▶'}
      </button>

      <div className={style.musicInfo}>
        <div className={style.musicTitle}>{title}</div>
        <div className={style.musicArtist}>{artist}</div>

        <input
          className={style.progress}
          type="range"
          min={0}
          max={duration || 0}
          step={0.1}
          value={Math.min(currentTime, duration || 0)}
          onChange={(e) => {
            const audio = audioRef.current;
            if (!audio) return;

            audio.currentTime = Number(e.target.value);
            setCurrentTime(audio.currentTime);
          }}
        />

        <div className={style.time}>
          <span>{formatTime(currentTime)}</span>
          <span>{formatTime(duration)}</span>
        </div>

        <div className={style.volumeControl}>
          <span>🔊</span>

          <input
            className={style.volume}
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={volume}
            onChange={(e) => handleVolumeChange(Number(e.target.value))}
            aria-label="Volume"
          />

          <span className={style.volumeValue}>
            {Math.round(volume * 100)}%
          </span>
        </div>
      </div>
    </div>
  );
}

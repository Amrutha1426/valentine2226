import { useState, useRef } from "react";
import { Music, Pause } from "lucide-react";

const MusicPlayer = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const togglePlay = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch((e) => {
        console.error("Audio failed to play:", e);
      });
    }

    setIsPlaying(!isPlaying);
  };

  return (
    <>
      {/* Audio Element — place adhento.mp3 in public/ folder */}
      <audio
        ref={audioRef}
        src="/adhento.mp3"
        loop
        preload="metadata"
      />

      <button
        onClick={togglePlay}
        className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-full border border-primary/30 bg-secondary/80 px-4 py-2 backdrop-blur-sm transition-all hover:bg-secondary hover:border-primary/60 animate-pulse-glow"
      >
        {isPlaying ? (
          <Pause className="h-4 w-4 text-primary" />
        ) : (
          <Music className="h-4 w-4 text-primary" />
        )}

        <span className="text-sm font-handwritten text-primary">
          {isPlaying ? "Playing..." : "Play Our Song"}
        </span>
      </button>
    </>
  );
};

export default MusicPlayer;

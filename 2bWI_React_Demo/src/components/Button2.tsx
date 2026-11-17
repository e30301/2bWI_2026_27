import { useRef } from "react";

type Props = {
  text: string;
  onClick: () => void;
};

export default function Button2({ text, onClick }: Props) {
  const audioRef = useRef<HTMLAudioElement>(null);

  function handleClick() {
    const audio = audioRef.current;

    if (audio) {
      audio.currentTime = 0;
      void audio.play()
    }

    onClick();
  }

  return (
    <div>
      <audio ref={audioRef} src="/src/assets/rickroll.mp3" preload="auto" />
      <button
        className="text-white w-40 h-15 bg-1 flex items-center justify-center cursor-pointer rounded-lg"
        onClick={handleClick}
      >
        {text}
      </button>
    </div>
  );
}

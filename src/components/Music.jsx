import { forwardRef, useImperativeHandle, useRef, useState } from "react";

const Music = forwardRef(function Music({ url }, ref) {
  const audio = useRef(null);
  const [error, setError] = useState("");
  const source = url
    ? /^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(url)
      ? url
      : `${import.meta.env.BASE_URL}${url.replace(/^\/+/, "")}`
    : undefined;

  useImperativeHandle(ref, () => ({
    play: async () => {
      if (!audio.current) return;
      try {
        await audio.current.play();
        setError("");
      } catch {
        setError("Music could not start. Check the MP3 file and your browser's audio settings.");
      }
    }
  }), []);

  return (
    <>
      <audio ref={audio} src={source} loop preload="auto" onLoadedMetadata={() => { if (audio.current) audio.current.volume = 0.2; }} onError={() => setError("The music file could not be loaded. Check public/music.mp3.")} />
      {error && <p role="alert" className="fixed bottom-4 right-4 z-40 max-w-[min(22rem,calc(100vw-2rem))] rounded-lg border border-gold bg-ivory px-4 py-3 text-sm text-ink shadow-lg">{error}</p>}
    </>
  );
});

export default Music;

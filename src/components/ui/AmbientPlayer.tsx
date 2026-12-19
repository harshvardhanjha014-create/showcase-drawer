"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";

interface SynthSession {
  context: AudioContext;
  master: GainNode;
  filter: BiquadFilterNode;
  voices: OscillatorNode[];
  timer: number;
  chordIndex: number;
}

const CHORDS: readonly (readonly [number, number, number])[] = [
  [110, 164.81, 220],
  [87.31, 130.81, 174.61],
  [98, 146.83, 196],
  [73.42, 110, 146.83],
];

function createSynth(isMuted: boolean): SynthSession {
  const context = new window.AudioContext();
  const filter = context.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.value = 1250;
  filter.Q.value = 0.65;

  const tremolo = context.createGain();
  tremolo.gain.value = 0.88;
  const master = context.createGain();
  master.gain.value = isMuted ? 0 : 0.16;
  filter.connect(tremolo);
  tremolo.connect(master);
  master.connect(context.destination);

  const voices = CHORDS[0].map((frequency, index) => {
    const oscillator = context.createOscillator();
    const voice = context.createGain();
    oscillator.type = index === 0 ? "triangle" : "sine";
    oscillator.frequency.value = frequency;
    voice.gain.value = index === 0 ? 0.16 : 0.1;
    oscillator.connect(voice);
    voice.connect(filter);
    oscillator.start();
    return oscillator;
  });

  const pulse = context.createOscillator();
  const pulseDepth = context.createGain();
  pulse.frequency.value = 0.16;
  pulseDepth.gain.value = 0.08;
  pulse.connect(pulseDepth);
  pulseDepth.connect(tremolo.gain);
  pulse.start();

  const session: SynthSession = { context, master, filter, voices, timer: 0, chordIndex: 0 };
  session.timer = window.setInterval(() => {
    session.chordIndex = (session.chordIndex + 1) % CHORDS.length;
    const nextChord = CHORDS[session.chordIndex];
    const now = context.currentTime;
    voices.forEach((voice, index) => {
      voice.frequency.setTargetAtTime(nextChord[index], now, 0.8);
    });
    filter.frequency.setTargetAtTime(session.chordIndex % 2 === 0 ? 1250 : 980, now, 1.2);
  }, 4200);

  return session;
}

export function AmbientPlayer() {
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [usingSynth, setUsingSynth] = useState(false);
  const [, setFileFailed] = useState(false);
  const [unavailable, setUnavailable] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  const sessionRef = useRef<SynthSession | null>(null);
  const mutedRef = useRef(false);
  const playingRef = useRef(false);
  const sourceRef = useRef<"file" | "synth" | null>(null);
  const fileFailedRef = useRef(false);

  useEffect(() => {
    mutedRef.current = muted;
    const audio = audioRef.current;
    if (audio) audio.volume = muted ? 0 : 0.8;
    const session = sessionRef.current;
    if (session) {
      session.master.gain.setTargetAtTime(muted ? 0 : 0.16, session.context.currentTime, 0.04);
    }
  }, [muted]);

  useEffect(() => () => {
    const audio = audioRef.current;
    audio?.pause();
    const session = sessionRef.current;
    if (session) {
      window.clearInterval(session.timer);
      void session.context.close();
      sessionRef.current = null;
    }
  }, []);

  const startSynthFallback = async (): Promise<void> => {
    let session = sessionRef.current;
    if (!session) {
      session = createSynth(mutedRef.current);
      sessionRef.current = session;
    }
    if (session.context.state === "suspended") await session.context.resume();
    sourceRef.current = "synth";
    setUsingSynth(true);
    setUnavailable(false);
    playingRef.current = true;
    setPlaying(true);
  };

  const togglePlayback = async (): Promise<void> => {
    if (playingRef.current) {
      if (sourceRef.current === "synth") {
        const session = sessionRef.current;
        if (session) await session.context.suspend();
      } else {
        audioRef.current?.pause();
      }
      playingRef.current = false;
      setPlaying(false);
      return;
    }

    setUnavailable(false);
    const audio = audioRef.current;
    if (!fileFailedRef.current && sourceRef.current !== "synth" && audio) {
      try {
        audio.volume = mutedRef.current ? 0 : 0.8;
        await audio.play();
        sourceRef.current = "file";
        setUsingSynth(false);
        playingRef.current = true;
        setPlaying(true);
        return;
      } catch {
        fileFailedRef.current = true;
        setFileFailed(true);
      }
    }

    try {
      await startSynthFallback();
    } catch {
      playingRef.current = false;
      setPlaying(false);
      setUnavailable(true);
    }
  };

  const handleFileError = (): void => {
    fileFailedRef.current = true;
    setFileFailed(true);
    if (playingRef.current) {
      audioRef.current?.pause();
      void startSynthFallback().catch(() => {
      playingRef.current = false;
      setPlaying(false);
      setUnavailable(true);
      });
    }
  };

  const toggleMute = (): void => setMuted((current) => !current);

  return (
    <div className="ambient-player" role="group" aria-label="Curious background music player">
      <audio
        aria-hidden="true"
        hidden
        loop
        onError={handleFileError}
        preload="none"
        ref={audioRef}
        src="/audio/curious.mp3"
      />
      <button
        aria-label={playing ? "Pause Curious background music" : "Play Curious background music"}
        aria-pressed={playing}
        className="ambient-play-button"
        onClick={() => { void togglePlayback(); }}
        type="button"
      >
        {playing ? <Pause size={14} fill="currentColor" /> : <Play size={14} fill="currentColor" />}
      </button>
      <div className="ambient-track-info">
        <span className="ambient-track-title">Curious</span>
        <span className={`ambient-equalizer${playing ? " ambient-equalizer-playing" : ""}`} aria-hidden="true">
          <i /><i /><i /><i />
        </span>
      </div>
      <button
        aria-label={muted ? "Unmute Curious background music" : "Mute Curious background music"}
        aria-pressed={muted}
        className="ambient-mute-button"
        onClick={toggleMute}
        type="button"
      >
        {muted ? <VolumeX size={15} /> : <Volume2 size={15} />}
      </button>
      {usingSynth && playing && <span className="ambient-error" role="status">Synth fallback</span>}
      {unavailable && <span className="ambient-error" role="status">Audio unavailable</span>}
    </div>
  );
}

import { useCallback, useEffect, useRef, useState } from "react";

const STORAGE_KEY = "snake-arcade-sound";
const NOTES = {
  start: [392, 523, 784], eat: [740, 988], pause: [440, 330],
  gameover: [330, 247, 165, 110], won: [523, 659, 784, 1047],
};

function readPreference() {
  try { return localStorage.getItem(STORAGE_KEY) !== "off"; }
  catch { return true; }
}

export default function useSound() {
  const [soundEnabled, setSoundEnabled] = useState(readPreference);
  const enabledRef = useRef(soundEnabled);
  const contextRef = useRef(null);
  const outputRef = useRef(null);

  const unlockAudio = useCallback(() => {
    if (!enabledRef.current) return null;
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return null;
    try {
      if (!contextRef.current || contextRef.current.state === "closed") {
        const context = new AudioContext();
        const output = context.createGain();
        output.gain.value = 0.16;
        output.connect(context.destination);
        contextRef.current = context;
        outputRef.current = output;
      }
      const context = contextRef.current;
      if (context.state === "suspended") void context.resume().catch(() => {});
      return context;
    } catch { return null; }
  }, []);

  const playSound = useCallback((name) => {
    if (!enabledRef.current || !Object.hasOwn(NOTES, name)) return;
    const context = unlockAudio();
    if (!context || !outputRef.current) return;
    try {
      NOTES[name].forEach((frequency, index) => {
        const oscillator = context.createOscillator();
        const envelope = context.createGain();
        const start = context.currentTime + index * 0.085;
        oscillator.type = "triangle";
        oscillator.frequency.setValueAtTime(frequency, start);
        envelope.gain.setValueAtTime(0, start);
        envelope.gain.linearRampToValueAtTime(0.5, start + 0.008);
        envelope.gain.exponentialRampToValueAtTime(0.001, start + 0.14);
        oscillator.connect(envelope);
        envelope.connect(outputRef.current);
        oscillator.start(start);
        oscillator.stop(start + 0.15);
        oscillator.onended = () => { oscillator.disconnect(); envelope.disconnect(); };
      });
    } catch { /* Audio support never blocks gameplay. */ }
  }, [unlockAudio]);

  const toggleSound = useCallback(() => {
    const next = !enabledRef.current;
    enabledRef.current = next;
    setSoundEnabled(next);
    if (outputRef.current && contextRef.current) {
      outputRef.current.gain.setValueAtTime(next ? 0.16 : 0, contextRef.current.currentTime);
    }
    try { localStorage.setItem(STORAGE_KEY, next ? "on" : "off"); }
    catch { /* Storage may be disabled. */ }
    if (next) playSound("eat");
  }, [playSound]);

  useEffect(() => {
    const unlock = () => { unlockAudio(); };
    window.addEventListener("pointerdown", unlock);
    window.addEventListener("keydown", unlock);
    return () => {
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("keydown", unlock);
      if (contextRef.current && contextRef.current.state !== "closed") {
        void contextRef.current.close().catch(() => {});
      }
      contextRef.current = null;
      outputRef.current = null;
    };
  }, [unlockAudio]);

  return { soundEnabled, toggleSound, playSound };
}

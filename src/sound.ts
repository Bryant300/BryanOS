export function playStartupSound() {
  const context = new AudioContext();
  const gain = context.createGain();
  const now = context.currentTime;

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(0.12, now + 0.03);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.55);
  gain.connect(context.destination);

  [392, 523.25, 659.25].forEach((frequency, index) => {
    const oscillator = context.createOscillator();
    const start = now + index * 0.12;

    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(frequency, start);
    oscillator.connect(gain);
    oscillator.start(start);
    oscillator.stop(start + 0.18);
  });

  window.setTimeout(() => {
    void context.close();
  }, 650);
}

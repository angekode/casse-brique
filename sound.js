export function play(frequency, durationMs, volume) {

    const audioCtx = new AudioContext();

    const oscillator = audioCtx.createOscillator();
    oscillator.type = "square";
    oscillator.frequency.setValueAtTime(frequency, audioCtx.currentTime);

    const gainNode = audioCtx.createGain();
    gainNode.gain.setValueAtTime(volume, audioCtx.currentTime);
    oscillator.connect(gainNode);
    gainNode.connect(audioCtx.destination);

    oscillator.start(audioCtx.currentTime);
    oscillator.stop(audioCtx.currentTime + durationMs / 1000);
}

export function playSequence(frequencies, durationMs, volume) {

    const audioCtx = new AudioContext();
    const startTime = audioCtx.currentTime;

    const oscillator = audioCtx.createOscillator();
    oscillator.type = "square";
    for (let i = 0; i < frequencies.length; i++) {
        oscillator.frequency.setValueAtTime(frequencies[i], startTime + i*(durationMs/1000));
    }

    const gainNode = audioCtx.createGain();
    gainNode.gain.setValueAtTime(volume, startTime + i*(durationMs/1000));
    oscillator.connect(gainNode);
    gainNode.connect(audioCtx.destination);

    oscillator.start(startTime);
    oscillator.stop(startTime + frequencies.length*(durationMs/1000));
}
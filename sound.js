/**
 * 
 * @param {number} frequency - Fréquence en Hz à jouer 
 * @param {number} durationMs - Durée unique pendant laquelle la fréquence sera jouée en millisecondes
 * @param {number} volume - Valeur [0,1] 
 */
export function play(frequency, durationMs, volume) {

    const audioCtx = new AudioContext();

    // Fréquence
    const oscillator = audioCtx.createOscillator();
    oscillator.type = "square";
    oscillator.frequency.setValueAtTime(frequency, audioCtx.currentTime);

    // Volume
    const gainNode = audioCtx.createGain();
    gainNode.gain.setValueAtTime(volume, audioCtx.currentTime);
    oscillator.connect(gainNode);
    gainNode.connect(audioCtx.destination);

    oscillator.start(audioCtx.currentTime);
    oscillator.stop(audioCtx.currentTime + durationMs / 1000);
}


/**
 * 
 * @param {Array<number>} frequencies - La liste des fréquences en Hz à jouer
 * @param {number} durationMs - Durée unique pendant laquelle chaque fréquence sera jouée en millisecondes
 * @param {number} volume - Valeur [0,1] 
 */
export function playSequence(frequencies, durationMs, volume) {

    const audioCtx = new AudioContext();
    const startTime = audioCtx.currentTime;

    // Fréquences à définir à chaque intervales de temps: startTime + i * durationMs
    const oscillator = audioCtx.createOscillator();
    oscillator.type = "square";
    for (let i = 0; i < frequencies.length; i++) {
        oscillator.frequency.setValueAtTime(frequencies[i], startTime + i*(durationMs/1000));
    }

    // Volume
    const gainNode = audioCtx.createGain();
    gainNode.gain.setValueAtTime(volume, startTime);
    oscillator.connect(gainNode);
    gainNode.connect(audioCtx.destination);

    oscillator.start(startTime);
    oscillator.stop(startTime + frequencies.length*(durationMs/1000));
}
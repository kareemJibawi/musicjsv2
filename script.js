let play = document.querySelector("#play");
let playing = document.querySelector("#playing");

play.addEventListener("click", async () => {
    play.style.display = "none";
    playing.style.display = "";

    await Tone.start();

    const synth = new Tone.PolySynth(Tone.Synth, {
        oscillator: { type: "sine" },
        envelope: {
            attack: 0.05,
            decay: 0.2,
            sustain: 0.7,
            release: 0.2
        },
        volume: -8
    }).toDestination();

    const melody = [
        ["C4", 0],
        ["C4", 0.5],
        ["G4", 1],
        ["G4", 1.5],
        ["A4", 2],
        ["A4", 2.5],
        ["G4", 3],

        ["F4", 4],
        ["F4", 4.5],
        ["E4", 5],
        ["E4", 5.5],
        ["D4", 6],
        ["D4", 6.5],
        ["C4", 7]
    ];

    melody.forEach(([note, time]) => {
        synth.triggerAttackRelease(note, "8n", time);
    });

    // Simple accompaniment
    synth.triggerAttackRelease(["C3", "E3", "G3"], "1n", 0);
    synth.triggerAttackRelease(["F3", "A3", "C4"], "1n", 4);
});
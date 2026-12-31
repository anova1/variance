import * as Tone from "tone";

let voices = [];
let master;
let reverb;
let started = false;

export async function startAudio() {
  if (started) return;
  await Tone.start();

  master = new Tone.Volume(-17).toDestination();
  reverb = new Tone.Reverb({ decay: 9, wet: 0.82 });
  await reverb.generate();
  reverb.connect(master);

  const configs = [
    { type: "sine", pan: -0.65 },
    { type: "triangle", pan: 0 },
    { type: "sine", pan: 0.65 }
  ];

  voices = configs.map(config => {
    const panner = new Tone.Panner(config.pan);
    const filter = new Tone.Filter(500, "lowpass");
    const synth = new Tone.Synth({
      oscillator: { type: config.type },
      envelope: { attack: 3.2, decay: 1.5, sustain: 0.72, release: 5.5 }
    });
    synth.connect(filter);
    filter.connect(panner);
    panner.connect(reverb);
    return { synth, filter, panner, active: false };
  });

  started = true;
}

export function updateAudio(means, spread, f) {
  if (!started) return;

  // Log mapping prevents extreme F values from overwhelming the controls.
  const targetSeparation = Number.isFinite(f)
    ? Math.max(0, Math.min(1, Math.log1p(Math.max(0, f)) / Math.log(101)))
    : 1;

  const baseMidi = means.map(mean => 43 + ((mean - 20) / 60) * 24);
  const centerMidi = baseMidi.reduce((sum, value) => sum + value, 0) / baseMidi.length;

  voices.forEach((voice, index) => {
    // At low F the pitches converge; at high F their differences become more apparent.
    const midi = centerMidi + (baseMidi[index] - centerMidi) * (0.12 + targetSeparation * 1.45);
    const frequency = Tone.Frequency(midi, "midi").toFrequency();

    if (!voice.active) {
      voice.synth.triggerAttack(frequency);
      voice.active = true;
    } else {
      voice.synth.frequency.rampTo(frequency, 2.4);
    }

    // Low F = more shared reverb and darker filtering; high F = clearer voices.
    voice.filter.frequency.rampTo(360 + spread * 48 + targetSeparation * 2200, 2.5);
    voice.panner.pan.rampTo([-1, 0, 1][index] * (0.08 + targetSeparation * 0.82), 2.5);
  });

  if (master) master.volume.rampTo(-20 + targetSeparation * 2, 2.5);
  if (reverb) reverb.wet.rampTo(0.88 - targetSeparation * 0.58, 2.5);
}

export function stopAudio() {
  if (!started) return;
  voices.forEach(({ synth }) => synth.triggerRelease());
  const oldVoices = voices;
  voices = [];
  started = false;
  window.setTimeout(() => oldVoices.forEach(({ synth, filter, panner }) => {
    synth.dispose();
    filter.dispose();
    panner.dispose();
  }), 6500);
  if (master) {
    const oldMaster = master;
    const oldReverb = reverb;
    master = null;
    reverb = null;
    window.setTimeout(() => {
      oldReverb?.dispose();
      oldMaster.dispose();
    }, 6500);
  }
}

export function isAudioStarted() {
  return started;
}
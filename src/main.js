import "./style.css";
import { createStandardNormalSamples, groupsFromSamples, oneWayAnova, fToSeparation } from "./statistics.js";
import { startAudio, updateAudio, stopAudio, isAudioStarted } from "./audio.js";
import { initVisuals, updateVisuals } from "./visuals.js";

const $ = id => document.getElementById(id);
const meanInputs = [$("mean-a"), $("mean-b"), $("mean-c")];
const meanOutputs = [$("mean-a-value"), $("mean-b-value"), $("mean-c-value")];
let standardSamples = [];
let currentGroups = [];
let currentStats = {};
let spread = 5;

function render() {
  const means = meanInputs.map(input => Number(input.value));
  spread = Number($("spread").value);
  meanOutputs.forEach((output, index) => { output.textContent = means[index]; });
  $("spread-value").textContent = spread.toFixed(1);

  currentGroups = groupsFromSamples(means, spread, standardSamples);
  currentStats = oneWayAnova(currentGroups);
  const separation = fToSeparation(currentStats.f);

  $("grand-mean").textContent = currentStats.grandMean.toFixed(2);
  $("ms-between").textContent = currentStats.msBetween.toFixed(2);
  $("ms-within").textContent = currentStats.msWithin.toFixed(2);
  $("f-stat").textContent = Number.isFinite(currentStats.f) ? currentStats.f.toFixed(2) : "∞";
  $("visual-f").textContent = `F = ${Number.isFinite(currentStats.f) ? currentStats.f.toFixed(2) : "∞"}`;
  $("separation-value").textContent = `${Math.round(separation * 100)}%`;

  updateVisuals(currentGroups, spread, currentStats.f);
  if (isAudioStarted()) updateAudio(currentStats.groupMeans, spread, currentStats.f);
}

function resample() {
  standardSamples = createStandardNormalSamples(3, 10);
  render();
}

meanInputs.forEach(input => input.addEventListener("input", render));
$("spread").addEventListener("input", render);
$("resample").addEventListener("click", () => {
  resample();
  $("resample").textContent = "✓ NEW SAMPLE";
  window.setTimeout(() => $("resample").textContent = "↻ RESAMPLE", 1100);
});

$("play").addEventListener("click", async () => {
  try {
    $("play").disabled = true;
    await startAudio();
    updateAudio(currentStats.groupMeans, spread, currentStats.f);
    $("sound-status").textContent = "SOUND ENGINE ACTIVE";
    $("sound-status").classList.add("active");
    $("stop").disabled = false;
    $("play").textContent = "▶ SOUND ACTIVE";
  } catch (error) {
    console.error(error);
    $("sound-status").textContent = "AUDIO ERROR — CHECK CONSOLE";
    $("play").disabled = false;
  }
});

$("stop").addEventListener("click", () => {
  stopAudio();
  $("sound-status").textContent = "ENGINE STANDBY";
  $("sound-status").classList.remove("active");
  $("stop").disabled = true;
  $("play").disabled = false;
  $("play").textContent = "▶ START SOUND";
});

initVisuals($("visualizer"));
resample();
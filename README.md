# VARIANCE

**A statistical instrument for sound and visual exploration.**

VARIANCE is an experimental browser instrument that translates the structure of a one-way ANOVA into an audiovisual system. Adjust three groups, change their within-group spread, and explore how the resulting variation appears in a generative particle field and an ambient three-voice synthesiser.

> **What if you could hear variance?**

## Explore

- Three adjustable groups, each represented by an ambient synthesiser voice.
- Random normal samples, with **Resample** generating a fresh draw.
- Live one-way ANOVA calculations from the current observations.
- A generative particle field whose cluster positions follow group means and whose radius responds to within-group spread.
- An audio mapping in which the F-statistic influences pitch separation, stereo width, filtering and reverb.

Audio begins only after pressing **Start Sound**, in keeping with browser audio-permission requirements. Use headphones at a comfortable volume.

## How the mapping works

| Statistical property | Sound | Visual |
|---|---|---|
| Group mean | Voice pitch | Cluster position |
| Within-group spread | Filter character | Particle radius |
| F-statistic | Pitch separation, stereo width and reverb | Displayed alongside the particle field |
| New random sample | Changes the resulting voice relationships | Changes the particle arrangement |

The F-statistic is mapped through a bounded logarithmic function so that very large values do not overwhelm the audio controls. Lower F values bring the voices closer together, narrow the stereo field and increase reverb; higher F values make the voices more distinct and spatially separated.

## Run locally

**Requirements:** Node.js and npm.

```bash
git clone https://github.com/anova1/variance.git
cd variance
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

To create and preview a production build:

```bash
npm run build
npm run preview
```

## Built with

- JavaScript
- Vite
- Tone.js
- HTML Canvas
- CSS

## Project status

**Early prototype.** VARIANCE is an exploration of creative coding and statistical sonification, not a statistical analysis package. Its generated samples and displayed F-statistic are intended for interactive exploration; the current prototype does not calculate inferential p-values or make claims about statistical significance.

## License

MIT — see [LICENSE](LICENSE).

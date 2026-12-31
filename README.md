# ANOVA — VARIANCE

**A statistical instrument for sound and visual exploration.**

VARIANCE explores how statistical variation can be translated into ambient sound and generative visuals.

## Experience

- Three adjustable statistical groups, each represented by a voice.
- Random normal samples; press **Resample** to generate a new draw.
- One-way ANOVA calculations update from the current sample.
- The F-statistic controls pitch separation, stereo width and reverb using a bounded logarithmic mapping.
- Group means influence pitch; within-group spread influences filtering and particle radius.
- A live particle field represents the three groups.

## Run locally

Requires Node.js 20+ and npm.

```bash
npm install
npm run dev
```

Open the local Vite URL, usually `http://localhost:5173`.

Build and preview:

```bash
npm run build
npm run preview
```

## Mapping

| Statistical property | Sound | Visual |
|---|---|---|
| Group mean | Voice pitch | Cluster position |
| Within-group spread | Filter character | Particle radius |
| F-statistic | Voice separation, stereo width and reverb | Displayed as a statistic |
| New random sample | Changes the resulting F and voice relationships | Changes particle arrangement |

F is mapped through a bounded logarithmic function so very large values do not overwhelm the audio controls. Low F values bring pitches closer together, narrow the stereo field and increase reverb; higher F values make the voices clearer and wider in stereo.

The displayed F-statistic is descriptive for the generated sample. This prototype does not calculate p-values or make inferential claims.

## Technology

- JavaScript / Vite
- Tone.js
- HTML Canvas
- CSS

## Project status

Early prototype — version 0.2.0.

## License

MIT.

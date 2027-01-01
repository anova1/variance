# VARIANCE

**What if you could hear variance?**

VARIANCE is an experimental statistical instrument that translates the structure of a one-way ANOVA into ambient sound and generative visuals.

It treats a statistical model as something to explore: adjust group means and within-group spread, generate new samples, watch the particle field respond, and listen to three evolving synthesiser voices.

> An experiment at the intersection of mathematics, sound and creative coding.

## Explore the instrument

The project is designed to run in a modern browser. Audio begins only after you press **Start Sound**, in accordance with browser audio-permission rules.

## How the mapping works

| Statistical property | Audio response | Visual response |
|---|---|---|
| Group mean | Sets each voice's pitch centre | Moves the corresponding particle cluster |
| Within-group spread | Changes filter character | Changes the cluster's spread / radius |
| F-statistic | Controls pitch separation, stereo width and reverb | Displayed alongside the particle field |
| Resampling | Generates a new set of observations and updates the voices | Reorganises the particle field |

The F-statistic is mapped through a bounded logarithmic function so that large values do not overwhelm the audio controls. In this prototype, lower F values bring the voices closer together and create a more blended spatial sound; higher values make the voices more distinct.

**Statistical note:** VARIANCE calculates a one-way ANOVA F-statistic from three generated groups. It is an exploratory audiovisual instrument, not a statistical analysis package. It does not currently report inferential p-values.

## Run locally

### Requirements

- Node.js 20 or later
- npm

### Install and start

```bash
git clone https://github.com/anova1/variance.git
cd variance
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

### Production build

```bash
npm run build
npm run preview
```

## Built with

- **JavaScript** — application logic and statistical calculations
- **Tone.js** — browser-based sound synthesis
- **HTML Canvas** — generative particle visualisation
- **Vite** — development server and production build

## Project status

**Early prototype · v0.2.0**

The instrument is actively evolving. The current focus is on refining the relationship between statistical behaviour, sound design and visual expression.

## License

MIT — see [LICENSE](LICENSE).

# remotion FFmpeg demo

Welcome to the **remotion FFmpeg demo**! This project utilizes [Remotion](https://www.remotion.dev/) to create programmable videos using React and interacts with `FFmpeg` to stitch pieces together into a finalized video production. The pipeline dynamically renders multiple composition scenes (Intro, Skills, Outro), concatenates them, adds background audio, and burns a text overlay (e.g., author's name).

## Project Details

This project demonstrates:

- Building scenes (`Intro`, `Skills`, `Outro`) visually in React using Remotion.
- Using a custom Node.js script (`pipeline.mjs`) to automate the Remotion rendering and `FFmpeg` post-processing.
- Incorporating video features such as clip concatenation, adding an audio track, and applying a watermark text overlay using pure CLI commands.

## Prerequisites & Node Setup

Before you start, ensure you have Node.js and `pnpm` installed. We recommend using `nvm` (Node Version Manager) to manage your Node versions.

### In case of an incompatible version

If you encounter version issues when running the project, switch to Node version 20:

```bash
nvm use 20
```

_(If you do not have Node 20 installed, run `nvm install 20` prior to using it)._

## Setup Instructions

If you just pulled the repository or want a clean start, you might need to remove old/corrupted modules:

1. **Clean previous installs**

   ```bash
   rm -rf node_modules pnpm-lock.yaml
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

## Running the Project

### 1. Start the Remotion Studio Preview

To visually edit and preview the React code (Remotion scenes):

```bash
pnpm exec remotion studio
```

This opens the Remotion Studio in your browser where you can see the unrendered components live.

### 2. Run the Custom Render Pipeline

To generate the final glued-together video using Remotion and FFmpeg, run the included pipeline script:

```bash
node pipeline.mjs
```

**What the pipeline does:**

- Renders the individual React components (`Intro`, `Skills`, `Outro`) into `.mp4` files using the Remotion CLI.
- Concatenates the clips sequentially using `FFmpeg`.
- Integrates an audio track from `./assets/audio.mp3` (if present).
- Burns a text overlay watermark.
- Outputs the finalized video to `./out/final.mp4`.

## Notes

- **AI Video Generation:** I initially tried to use Claude for the generation of these compositions, but the API requires a paid tier. The Claude skills for Remotion were already available and applied within this project setup.

some edits that are not redy to commmit (hol my beer)

this is to merge in main

this is my cherry.

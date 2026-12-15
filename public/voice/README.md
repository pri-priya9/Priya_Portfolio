# Hindi portfolio introduction

- Audio: `priya-hindi-intro.c4d0d62236a0.mp3` (419,904 bytes, about 70 seconds).
- Script: [`src/content/voice-intro.json`](../../src/content/voice-intro.json), supplied by the portfolio owner. All spoken words remain as supplied; the decorative heart is displayed in the transcript rather than spoken.
- Synthetic voice: `hi-IN-SwaraNeural`, rate `+35%`, pitch `-2Hz`, volume `+6%`, generated using `edge-tts` 7.4.2 after the owner explicitly approved sending this script to Microsoft/Edge's text-to-speech service. The narration is synthesized at a moderately quicker pace, adjusted to approximately 1 minute 10 seconds; browser playback stays at its normal rate. The original script remains unchanged.
- Generation script: [`scripts/prepare-voice-intro.py`](../../scripts/prepare-voice-intro.py). Requires Python and the `edge-tts` package. Run from the repository root with `python scripts/prepare-voice-intro.py` to regenerate after an approved script change. It writes a content-hashed MP3 and updates `src/content/voice-audio.json`.
- The published portfolio plays the local MP3. It does not submit visitor data or the script to a speech service, use a visitor's installed voices, or request microphone access.
- Playback begins only after a user action. `preload="none"` avoids downloading the audio during the initial page load.
- The assistant itself toggles play/pause without opening a popup. Clicking again resumes the narration from the paused position; after completion, a new click replays it from the beginning.

References: [edge-tts usage](https://github.com/rany2/edge-tts), [Microsoft speech voice support](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/language-support).

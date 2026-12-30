# <img src="s.png" width="32" alt=""> speaQer

**Ultralight tab volume and bass booster by Qennzo.**

Manifest V3 · Vivaldi and Chromium · v1.1 · 3,759 bytes zipped

Boost a quiet tab from 1× to 5× in steps of 0.1×. Turn on Bass boost separately, even at normal volume. Other tabs keep their own settings.

<img src="docs/panel.png" width="300" alt="speaQer at 3.2 times volume with bass boost on">

*Example settings in the extension popup.*

## Using speaQer

1. Start playback, open speaQer and raise the slider gradually. High gain can distort already loud recordings. Start low, especially with headphones.
2. Switch on **Bass boost** for an 8 dB low shelf at 150 Hz. A compressor helps control peaks.
3. Return to **1×** and switch Bass boost off to release capture. Closing the tab ends the session too.

The speaker is gray when idle. Bass alone turns it green without waves. Gain adds one to four waves. Protected pages and some media sources may prevent capture. Requires Chromium 116 or later with tab capture and offscreen documents.

## Install in Vivaldi

1. Open **Releases** on this repository and download `speaQer-1.1.zip`. Extract it to a permanent folder.
2. Go to `vivaldi://extensions/` or `chrome://extensions/` and enable **Developer mode**.
3. Click **Load unpacked** and select the folder containing `manifest.json`.
4. Pin speaQer to the toolbar and reload any open pages you want to test.

For a manual update, replace the files in the same folder and click **Reload** on the extension card. You can also load the repository root directly to test the readable source.

## Permissions

| Access | Purpose |
| --- | --- |
| `tabCapture` | Route audio from the selected tab through the gain and bass controls. |
| `offscreen` | Keep processing audio after the popup closes. |

[Privacy](PRIVACY.md) · [Version history](CHANGELOG.md) · [Build and test](DEVELOPMENT.md)

## Reporting a problem

Include the browser version, extension version, steps to reproduce and what you expected. Remove account details, private URLs and tokens before sharing screenshots or logs.

Created by **Qennzo**.

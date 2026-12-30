# Building speaQer

The root folder is loadable as a Manifest V3 extension. The release package contains only the runtime files listed in `build.py`.

To make a compact build, install Python 3.10+ and Node.js with npm, then run these commands from the repository root.

```sh
npm install --no-save --package-lock=false terser@5.51.4
python build.py
```

The script writes `dist/speaQer-1.1.zip`. The distributed asset uses Zopfli compression. This local build uses standard Deflate, so the ZIP size and checksum can differ even when its extracted files match.

## Manual check

Play quiet audio in two tabs. Increase one tab to 2× and reopen its popup. Check that the other tab stays at 1×. With only Bass boost active, verify the green speaker has no waves. Switch it off and check that capture stops.

The initial checks used Chromium with simulated extension APIs. Verify the unpacked extension in the intended browser before publishing a new release.

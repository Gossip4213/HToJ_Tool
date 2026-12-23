# HToJ Tool · Decisions in context

A research prototype by **Xinbo Gao** for creating, running and reviewing multilingual decision tasks. The visual editor and analysis workspace are called **Studio**. **Experiment** is the participant view. The narrative game is maintained separately.

**Pilot build** · For walkthroughs and testing. The example consent screen, translations, timing measures and data storage require review before participant recruitment.

## Start in a browser

From the repository root, with Python 3.10 or newer, run

```sh
python Studio/serve.py
```

- [Researcher workspace](http://127.0.0.1:8765/Studio/)
- [Participant view](http://127.0.0.1:8765/Studio/?run)

For a fully offline build, run `python Studio/bundle.py HToJ-Studio.html` and open the result in a modern desktop browser. No Node install is needed to use the checked-in example. Choose **Participant HTML** to create a separate self-contained participant file. Only share files after checking study text, illustration permissions and distribution requirements.

[English guide](Studio/GUIDE.md) · [Data dictionary](Studio/DATA.md) · [开发与验证报告](Studio/REPORT.zh.md)

## Two clients

| Feature | Browser | Unity desktop |
|---|---|---|
| Study source | Visual editor or imported .htoj package | Built-in Ink and Unity scenes |
| Example | Three cases, six languages, 13 investigation links | Same source text. Existing scene bindings and four-language UI |
| Per-case language pool | Yes | Pending |
| Decision telemetry | Schema 2, local export or optional loopback inbox | Schema 2, local backup and opt-in legacy Forms transport |
| Verification | Chromium integration and offline tests | Source inspection and Ink path checks. Editor verification pending |

Use Unity **6000.0.83f1** for the desktop project. The Web client is an independent renderer for a constrained two-choice template with an optional scripted follow-up. It consumes the example extracted from the same Ink sources. It does not run arbitrary Ink programs.

## Development

```sh
cd Studio
npm ci
npm test
```

The build regenerates compiled Ink assets and example.js. Commit both when changing the built-in scripts. The exporter assumes the example's option order and stable investigation IDs. Inspect all translations after editing. See the guide for browser tests and local data handling.

The repository includes existing artwork, fonts and third-party dependencies. Confirm permissions before external redistribution. No new license is asserted here.

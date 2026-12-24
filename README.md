# HToJ Tool · Decisions in context

A research prototype by **Xinbo Gao** for creating, running and reviewing multilingual decision tasks. The visual editor and analysis workspace are called **Studio**. **Experiment** is the participant view. The narrative game is maintained separately.

**Pilot build** · For walkthroughs and testing. The example consent screen, translations, timing measures and data storage require review before participant recruitment.

## Browser pilot 2.3.1

[Try the public demo](https://htoj-research-studio.persistentradish128.chatgpt.site/) · [Open Studio](https://htoj-research-studio.persistentradish128.chatgpt.site/Studio/index.html) · [Researcher guide](Studio/GUIDE.md)

The demo opens without signing in and does not collect answers. To try the editor, click a choice in the right-hand preview or select **Play case** for the participant experience. Sign in to publish a study link.

Each example outcome continues the original Unity illustration with two additional frames. Authors can import a video or an image sequence, or animate an object with position and size keyframes.

The editor has six interface languages independent of the study language. Designer offers a feedback timeline for both outcomes and per-line portrait motion. Hosted Studio adds immutable releases, link sharing and owner-scoped response review. [Hosted setup and limits](Studio/host/README.md).

## Start in a browser

To build or serve from source, install Node 22.13+ and Python 3.10+, then run from the repository root

```sh
npm ci --prefix Studio
python Studio/serve.py
```

- [Researcher workspace](http://127.0.0.1:8765/Studio/)
- [Participant view](http://127.0.0.1:8765/Studio/?run)

For a fully offline build, run `python Studio/bundle.py HToJ-Studio.html` and open the result in a modern desktop browser. Opening a bundled HTML file needs only a browser. Choose **Participant HTML** to create a separate self-contained participant file. Only share files after checking study text, illustration permissions and distribution requirements.

[English guide](Studio/GUIDE.md) · [Data dictionary](Studio/DATA.md) · [开发与验证报告](Studio/REPORT.zh.md)

## Direct a scene

Choose **Scene direction & sound** in Designer. Expand any line to adjust the cast, placement, music, effect, background and reveal speed. **Preview line** checks that moment. **Play case** rehearses the branching case without creating a research record. **Run study** includes the welcome, consent, language plan, case sequence and closing. All three paths and the exported HTML share one player.

## Two clients

| Feature | Browser | Unity desktop |
|---|---|---|
| Study source | Visual editor or imported .htoj package | Built-in Ink and Unity scenes |
| Example | Three cases, six languages, 13 investigation links | Same source text. Existing scene bindings and four-language UI |
| Per-case language pool | Yes | Pending |
| Decision telemetry | Schema 2, local export or optional loopback inbox | Schema 2, local backup and opt-in legacy Forms transport |
| Verification | Chromium integration and offline tests | Source inspection and Ink path checks. Editor verification pending |

Use Unity **6000.0.83f1** for the desktop project. The Web client is an independent renderer for a constrained two-choice template with an optional scripted follow-up. It compiles authored case blocks with inkjs. The example is extracted from the Unity Ink sources, including investigation returns, final acknowledgements and study interludes. It does not run arbitrary Ink programs.

## Development

```sh
cd Studio
npm ci
npm test
```

The build regenerates compiled Ink assets and example.js. Commit both when changing the built-in scripts. The exporter assumes the example's option order and stable investigation IDs. Inspect all translations after editing. See the guide for browser tests and local data handling.

The repository includes existing artwork, fonts and third-party dependencies. Confirm permissions before external redistribution. No new license is asserted here.

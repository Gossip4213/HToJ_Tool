# HToJ Tool · Decisions in context

**Design a multilingual decision study, share a link and follow each choice into the analysis.**

HToJ Tool is a research platform in development by **Xinbo Gao**. It grew out of *Heads, Tails or Justice?* and its illustrated moral dilemmas. The narrative game is maintained separately.

[Try the public demo](https://htoj-research-studio.persistentradish128.chatgpt.site/) · [Open Studio](https://htoj-research-studio.persistentradish128.chatgpt.site/Studio/index.html) · [Researcher guide](Studio/GUIDE.md) · [3.0 roadmap](#roadmap-to-30)

> **Current browser pilot · 2.3.3**  
> Use the public demo for walkthroughs and synthetic tests. It opens without sign-in and does not collect answers. The roadmap below describes planned work. The hosted submission and retrieval workflow still needs a full end-to-end check.

## The 3.0 experience

Imagine changing one detail in the trolley dilemma. What happens when someone makes a choice in a second language, sees the consequences and gets a chance to reconsider?

1. **Studio** lets a researcher duplicate a case, edit the translations, direct the scene after each choice and preview the result without writing code.
2. **Experiment** gives participants a single link. They review study information, choose eligible languages and experience each case in one language, with the artwork, sound and timing the researcher rehearsed.
3. **Server** lets the research team publish a fixed version and receive submissions while Studio is closed. The team chooses where records are held and when they expire. Offline studies can skip the server.
4. **Analysis in Studio** connects each result to its study version. Researchers inspect exclusions and language allocation, compare initial and final choices and regenerate a report from the exported data and analysis plan.

## Try the pilot today

Each example outcome continues the original Unity illustration with two additional frames. Authors can import a video or an image sequence, or animate an object with position and size keyframes.

Choose **Scene direction & sound** in Designer. Expand any line to adjust the cast, placement, music, effect, background and reveal speed. **Preview line** checks that moment. **Play case** rehearses the branching case without creating a research record. **Run study** includes the welcome, consent, language plan, case sequence and closing. All three paths and the exported HTML share one player.

### Languages and decisions

The editor interface supports English, Chinese, Japanese, Korean, German and Polish independently of the study language. In dynamic mode, participants can include their native language in the pool. A case keeps its assigned language throughout. Random selection alone does not guarantee balanced groups.

The example coin follows the authored script. Treat its outcome as part of the stimulus. Response latency and pointer hover duration describe observable behaviour. Neither establishes how long a participant read or whether they hesitated.

### Share and review

Sign in to hosted Studio to publish. Anyone with a participant link can forward it. Keep private instructions and credentials out of study materials.

| Mode | Where answers go |
| --- | --- |
| Demo | No response collection |
| Local JSON | A file the participant can save and transfer separately |
| Study database | Explicit submissions go to hosted storage for the study owner to review |

Hosted publication snapshots the authored study. The player and media still need version pinning. See [hosted setup and limits](Studio/host/README.md).

Open **Analysis** with simulated data or import JSON or CSV. Inspect validation issues, filter trials, review descriptive summaries and export tables or a starter R script. Google Forms is optional.

**Before recruitment**, have the study team review the translations, participant information, consent, scripted feedback, debrief, withdrawal procedure, storage and retention arrangements with the relevant institution. The bundled examples carry no ethics approval.

## Roadmap to 3.0

Work from top to bottom. Each issue includes acceptance criteria.

| Target | Researcher outcome | Work in order |
| --- | --- | --- |
| 2.4 | Verify what is submitted and give participants control | [Round trip #5](https://github.com/Gossip4213/HToJ_Tool/issues/5) · [Consent #6](https://github.com/Gossip4213/HToJ_Tool/issues/6) · [Debrief #7](https://github.com/Gossip4213/HToJ_Tool/issues/7) · [Withdrawal and retention #8](https://github.com/Gossip4213/HToJ_Tool/issues/8) |
| 2.5 | Run studies independently of the pilot host | [Server API #9](https://github.com/Gossip4213/HToJ_Tool/issues/9) · [Personal deployment #10](https://github.com/Gossip4213/HToJ_Tool/issues/10) · [Institutional deployment #11](https://github.com/Gossip4213/HToJ_Tool/issues/11) |
| 2.6 | Reproduce the analysis from exported records | [Traceable data #12](https://github.com/Gossip4213/HToJ_Tool/issues/12) · [Visual checks #13](https://github.com/Gossip4213/HToJ_Tool/issues/13) · [R reports #14](https://github.com/Gossip4213/HToJ_Tool/issues/14) |
| 3.0 | Share a reproducible study with another lab | [Pin player and media #15](https://github.com/Gossip4213/HToJ_Tool/issues/15) · [Independent walkthrough and release review #16](https://github.com/Gossip4213/HToJ_Tool/issues/16) |

## Run locally

To build or serve from source, install Node 22.13+ and Python 3.10+, then run from the repository root

```sh
npm ci --prefix Studio
python Studio/serve.py
```

- [Researcher workspace](http://127.0.0.1:8765/Studio/)
- [Participant view](http://127.0.0.1:8765/Studio/?run)

For a fully offline build, run `python Studio/bundle.py HToJ-Studio.html` and open the result in a modern desktop browser. Opening a bundled HTML file needs only a browser. Choose **Participant HTML** to create a separate self-contained participant file. Only share files after checking study text, illustration permissions and distribution requirements.

[English guide](Studio/GUIDE.md) · [Data dictionary](Studio/DATA.md) · [开发与验证报告](Studio/REPORT.zh.md)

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

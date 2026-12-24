# HToJ Studio · A researcher's first study

## Studio 2.4 preview

Use the top language menu to localize the editor. **Translation** separately selects the case script. User-authored text, exported field names and some diagnostics retain their original language.

### Share a study

In online Studio choose **Publish**. Sign in if asked. Choose **Demo** for a walkthrough with no responses, **Local JSON** for a participant-managed file, or **Study database** for explicit submission to this site's database. Enter the participant information, optional opening and closing dates in local time and your browser repeat preference. Choose **Create link** and then **Copy link**. Date limits also apply to submission. Leave time for participants to finish.

A release freezes its authored package. Publishing a revision generates a different link. Save the matching .htoj package and renderer version. From **My releases** select **View responses** to fetch the current database records into Analysis. **Close study** stops the link and keeps earlier responses. For an offline draft, export .htoj, open online Studio, import it, then publish. See [operational limits](host/README.md).

### Consent and debrief · 2.4 preview

In **Publish**, enable **Use study-specific information**. This also works offline. Selecting **Study database** enables it automatically. Fill in the English sheet first, then add translations. Preview the participant text and check the language list. Partly translated sheets block study runs and publication. An absent translation displays a marked English fallback. Only recruit people who can understand the information presented.

Keep purpose and risks short. The opening screen shows both, with procedures, access, withdrawal limits and contacts in expandable details. Include the time commitment, what is stored on this browser, who has access, where records go, risks, support and any limits on erasure after anonymisation. The agreement adds to the standard voluntary participation and behaviour recording notice. Update the sheet version after edits and retain the matching approved package. Confirm the wording and settings with your institution.

The final explanation follows the closing scene. If a coin was used, the player discloses its scripted outcome here. Keep that explanation out of the opening unless your protocol requires it. Check both branches in **Run study**. **Play case** rehearses one scene and skips the consent flow.

- **Decline** creates no response. **Stop** preserves progress. Use **Discard local session** to remove that copy. Shared devices require a cleanup procedure.
- **Discard answers** clears the pending run. **Save results** creates a separate file. Only the submit button sends answers. An interrupted request might already have arrived. Retry the same session or use the private receipt. Clearing the browser cannot withdraw a submitted record.
- Hosted collection starts with editable examples of 30 days in the active database and 7 days to withdraw, both counted from server receipt. Review them for each study. Zero withdrawal days disables codes. The window cannot exceed retention. These settings do not govern offline files, the optional local SQLite inbox, prior releases, external copies or backups.
- With codes enabled, save the receipt privately. Open its link and enter the code before the deadline, even if recruitment has ended. Anyone with both can withdraw that response. A lost code cannot be recovered through Studio.
- Under **View responses**, refresh the data, export JSON or delete a selected session. Recheck downloads and local analyses after a withdrawal. See [host operations](host/README.md) before enabling collection.

### Select feedback

Select any response in the right-hand layout to jump straight to that branch. The coin and its follow-up use the scripted outcome. **Preview result** also opens this branch preview. If participant feedback is disabled or neutral, Studio labels this audition **Preview only**. Choose **Enable effects** to turn on Custom feedback for that case. **Play case** always follows the actual participant settings.

Open **Feedback timeline**. Both final choices have their own tracks. Each row specifies a start and duration in seconds. Use **Preview result** to try a branch. Changing the illustration template resets its tracks. Editing a track switches to Custom. Sound duration caps playback. The strip previews motion silently. Use **Preview result** for the complete presentation.

- Each sample choice has a three-frame sequence including the opening illustration. Two AI-assisted variations per choice were derived from the project's Unity artwork. Check details and continuity before research use. Earlier studies now use this renderer as well.
- **Frames** imports up to 48 PNG, JPEG or WebP images in numeric filename order. Select a thumbnail to reorder or remove it. Set total seconds for equal frame times.
- **Moving object** overlays a single image. Scrub to a time, then drag on the image or enter X, Y and width as percentages. Motion between keys is linear. Changing duration scales the whole path. Up to 60 keys including endpoints.
- **Video** imports a single MP4 or WebM supported by the browser, 0.2 to 30 seconds. Enable its sound explicitly. Check codecs on the intended participant devices.
- Import replaces one branch's visual track and keeps its sounds. Each import accepts up to 8 MB. The complete online request is limited to 12 MB including base64 overhead. Export the .htoj to back up large drafts. **Restore artwork** restores the selected branch's default cues.
- None skips post-choice presentation. Neutral uses only the acknowledgement. Visual mutes feedback. Audiovisual excludes the sigh and sob cues. Emotional and Custom play the listed cues. Regular music has its own setting.

- The built-in example uses Emotional for demonstration. New blank cases use a neutral acknowledgement. Match feedback across experimental conditions or predefine it as a manipulation. Timing, audio and replay settings can change subsequent decisions.
- During an outcome, pause or reload restarts the segment after resumption. The original decision is retained. Check feedback_restart in Events.

## Participant controls

The stage ignores drags over the artwork and dialogue. Use History to select and copy previous lines. The editor and consent screen keep their native selection controls.

The gear opens sound, text speed, text size, contrast and motion controls. Reset settings returns to the defaults for this run. A new participant starts with fresh settings. A resumed local run restores its own preferences. Reduced motion limits interface animation and steps between object positions. It does not remove video or replace the authored outcome. The system's reduced motion preference takes priority.

Resuming a dialogue keeps the current text. Pausing a timed outcome or coin toss still restarts that segment on return.

## Five-minute walkthrough

1. Open **HToJ-Studio.html** locally in Chrome or Edge. Alternatively, start the [local server](../README.md). **Designer** opens the three-case example. Select a case on the left, edit the text in the middle and use the layout on the right to place investigation markers. Choose **▶ Play case** for the full participant presentation. On small screens the preview sits below the editor.
2. Choose **Run study**. Select the participant's native language. Select at least one additional language to reveal the dynamic option. Enable it and tick only the languages acceptable for the cases. For a predictable demonstration, choose English as native and German as the only allowed case language.
3. Read the local data notice and acknowledge the demo agreement. Click a line or press Space to reveal it, then advance. When dialogue ends, use a diamond marker or Explore to investigate. The gear in the upper right opens Settings and pauses playback. Esc also opens or dismisses Settings. History shows earlier dialogue. Try the coin, then accept or reject the result. Complete the three cases. **Inspect results** takes the current run directly to Analysis. **Save results** writes a JSON file.
4. In **Analysis**, inspect **Trials** for the final decisions and **Events** for the sequence. **Issues** shows exclusions to consider. **Try simulated data** replaces the view with a reproducible example of 100 artificial profiles and 300 trials. It does not submit responses.
5. Return to **Designer**. **Export .htoj** saves editable study content. **Participant HTML** creates one file containing the current study, its renderer and artwork. Open the exported file independently to check it. Study files and HTML contain the decision logic and fixed outcomes. They are unsuitable for concealing the design from a technically curious participant.

## Create a study

Open **Study settings → New blank study**. Assign a stable ID and a version, then edit the first case. Use letters, digits, hyphens or underscores in IDs. Keep A and B in the same conceptual order across translations. The version and case IDs should be meaningful in the lab's codebook.

- **Information items** adds optional evidence. Fill in both the short label and the text that opens on selection. Adding or removing items affects every translation. Finish all versions before export.
- **Illustration** selects one of the three existing scenes or removes the image. Upload a PNG, JPEG or WebP under 1.5 MB to use your own. Drag the numbered circles in the preview to reposition them. The same coordinates apply to all language variants. Check for visual occlusion. Without an image, participants can still open the text buttons.
- **Scripted coin** adds a third initial choice. Heads maps to A and tails to B. Write the fixed rule, result and follow-up labels. The first follow-up always accepts the result. The second rejects it. Check the **Coin follow-up** preview. Changing the outcome setting does not rewrite your prose.
- **Translation** starts an English copy for a missing language. Replace the text and mark the translation complete. The software checks structure, not semantic equivalence. Review with fluent speakers. English is required for fallback.
- **Show portraits** switches character art on or off throughout the study. **Portrait library** supports a base and an alternate PNG or WebP for each of five roles. Use a transparent background where possible.
- **Scene direction & sound** controls opening role, side, music, transition and speed. Each non-empty line is one beat. Expand its row to override the speaker, portrait, position, delay, illustration, track or effect. A zero delay shows a full line. The alternate portrait falls back to the base slot. Music changes persist within the case. Set the number of final situation lines to repeat after inspections, or use zero to return directly. Review line settings after editing line order.
- **▶ Preview line** isolates one cue, starting from the scene music. **▶ Play case** tests cue order, investigation, decision and outcome in the currently selected translation. Both are rehearsals with no saved responses. For a full test with records, use **Run study**.
- **Study opening & ending** controls the localized welcome and closing. Use the language selector to edit each version. Empty fields skip these screens. They use the interface language. Check any stated case count after adding cases or routes.
- **Outcome dialogue & routing** sets a localized acknowledgement and a shared destination for each final choice. Routes can go to the next case, a later case or the end. Recheck them after reordering or renaming cases. A single-case rehearsal always returns to Designer. Test the entire route via **Run study**.
- With a multi-line coin script the animation plays after the first line. With a single line it plays before the line. Check the rule, result, follow-up labels and both final paths together.

Studio keeps one working draft in browser storage. Export a package before switching projects, closing an incomplete draft, or replacing an example. Large custom images can exhaust local storage. If a draft fails validation on reopening, use the last valid export. The browser participant view at `?run` can load a package with its **.htoj** button. After reloading a custom run, reimport that exact file before resuming. The exported participant HTML already contains the study.

## Language policy

The non-case interface uses the supported native language, otherwise declared English, then the first declared supported language, then English. Case languages are drawn independently with replacement from the opted-in pool. An empty pool uses the interface language. If an assigned translation is unavailable the client tries the interface language and English, and records the fallback. Trial assignments are generated at start and survive resume. A native language outside the six supported languages is represented as Other. No age, gender or proficiency fields are requested.

Example materials use the following mapping. The final two columns describe the scripted coin path.

| Case | A | B | Shown outcome | Accept |
|---|---|---|---|---|
| trolley | Divert | Leave lever | Tails | B |
| heinz | Take dose | Leave dose | Tails | B |
| convoy | Seize | Let pass | Heads | A |

A and B are local option positions. They do not encode a common moral scale.

## Choose a data route

**Self-contained file.** Completed results stay in the browser until the participant saves and transfers the JSON file. Use **Import CSV / JSON** to read one or several files. There is no automatic upload from portable files. The browser holds a single resume slot per study ID, version and mode. Save results before starting again. Delete the local record on a shared machine. A resumed run restores the last decision stage and language assignment. The screen timer restarts and an interruption is flagged.

**Same-computer pilot.** Install dependencies once with `npm ci --prefix Studio` from the repository root, then run the following. Choose a new database file in an approved private location outside the project.

```sh
python Studio/serve.py --collect ../pilot.sqlite
```

Open [participant mode with local submission](http://127.0.0.1:8765/Studio/?run&collect). Press **Submit** after completion. Open [Studio](http://127.0.0.1:8765/Studio/) on that computer and choose **Analysis → Sync local inbox**. This reads SQLite without a spreadsheet round trip. Identical resubmissions return success. Different contents under the same ID fail. After a failure, retry or save JSON. The receiver is loopback-only, unencrypted at rest and lacks user authentication. Anyone with access to this local service may read the inbox. Do not expose it to a network. Deleting browser storage does not delete submitted records or downloaded files.

**Existing Google Forms responses.** Use either a CSV export containing an intact HToJ JSON field or the Google connection on a hosted Studio origin. In a researcher-controlled Google Cloud project, enable Forms API access, configure a web OAuth client and register the exact local origin. In Analysis enter the public web client ID and editable form ID, not a client secret or participant URL. Click **Authorize & refresh** to load sign-in, then click again when prompted. Authorize with an account entitled to read the responses. Only the read-only Forms responses scope is requested. Cursor pages are loaded into memory. The client ID and form ID are remembered locally. Sign-in loads Google code, so use this integration only on an approved research workstation. Test it with a separate dummy form first. Live Google authorization was not tested in this build.

The browser does not write into the existing Google form. The legacy Unity uploader remains available through the TelemetryManager inspector flag after external consent and endpoint configuration. Use a separate test destination. The legacy form field named DeviceID receives a generated installation identifier. That identifier can link records across runs.

## Review data

Each import or sync replaces the current view. The first record per session ID is retained. Review duplicate and malformed records against the originals before choosing which to retain. No missing decision is inferred from a translated string. Earlier schema records remain available as events and may have no trial rows.

Use the case and language filters to inspect a subset. **Download CSV** exports every row of the current filtered table, including rows beyond the 300-row screen preview. **Print report** uses the current view. Check print pagination. **R analysis script** downloads an exploratory example requiring unfiltered trials.csv and sessions.csv. It can use lme4 when installed. Check the experimental design, coding, sample size, repeated participants and convergence with the study statistician. The script has not been executed in this environment.

## Validation and administration

The demo agreement is illustrative. Before recruitment, review the information sheet, purpose, data controller, access rules, withdrawal process, retention schedule and debriefing of the scripted coin with the study team. Do not use experimental data in the public repository. Verify the approved storage and ensure subsequent users of a shared computer cannot access earlier responses.

Developers can run the following from Studio with Node 22.13+, Python, Playwright and Chromium. Set CHROME to the browser executable. The integration test requires an empty disposable inbox and uses synthetic submissions. The offline test writes HToJ-Experiment.html to the specified output directory.

```sh
npm ci
npm test
python serve.py --collect ../../disposable.sqlite
# In another terminal, from Studio
python tests/browser.py
mkdir ../../offline-test
python bundle.py ../../offline-test/HToJ-Studio.html
python tests/portable.py ../../offline-test
```

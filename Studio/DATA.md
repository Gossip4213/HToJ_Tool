# HToJ 2 · Data dictionary

A study package contains authored content only. A response payload contains one profile and one session. Keep the exact study package with the response archive. Apart from choice text and identifiers, the response does not preserve the material shown. Time stamps are UTC. Duration fields are seconds.

## Package

`format` is htoj-2. The study holds an ID, version, title, host portrait flag and an ordered array of cases. Each case has a unique ID, an optional built-in illustration or embedded image, optional marker positions in percentages, an outcome (none, heads or tails) and translations indexed by EN, ZH, JP, KR, DE or PL. Each translation has a title, prompt, information items, option labels and optional coin text and follow-up labels. English is mandatory. The sequence of information IDs must agree across translations. Treat the wording and the option order as experimental material. The browser computes a SHA-256 fingerprint of the serialized package to distinguish revisions. This fingerprint does not cover external artwork or the client software.

The Stage player accepts optional study-level portraits and localized interludes, case-level direction and forward routes, and translation-level cues, replay counts and outcome text. Line overrides use a group and a zero-based index such as opening_0. Archive both the package and the exact renderer. The code does not interpret user-supplied text as Ink instructions.

## Response

| Field | Meaning |
|---|---|
| schema_version | 2 for new records. Older session/event data remain readable |
| profile.user_uuid | Random identifier generated per new Web run or per desktop installation |
| profile.subject_id | Browser-generated pseudonym or local Unity profile ID. Do not assume global uniqueness |
| profile.native_language | Declared native language. OTHER on the Web when unsupported |
| profile.secondary_languages | Declared additional languages |
| profile.is_multilingual | Whether the participant reported additional languages |
| profile.locked_game_language | Non-case interface language |
| current_session.session_id | Unique run key. Used to identify repeated imports |
| study_id, study_version | Authored study identity and version |
| study_hash, client | Web content revision and platform. Studio infers desktop for unmarked v2 records |
| session_start, session_end, status | UTC start and completion or interruption. An end timestamp alone does not establish completion |
| consent_version, collection | Web demo agreement version and local/server mode. No automatic proof of approved consent |
| release_id, sheet_version, sheet_language, consented_at | Published link if applicable, information sheet version, actual sheet language and client ISO time of agreement. Older sessions may lack these values. |
| dynamic_requested, pool | Web opt-in and allowed languages. Empty pool selects fixed mode |
| assignment | Ordered Web array of trial ID, assigned language, actual presented language and fallback flag |
| route | Ordered list of started cases in browser-stage. Conditional routes can skip planned assignments |
| events | Ordered observations. Preserve sequence even when timestamps match |

## Hosted pilot and presentation changes in 2.2

Each online release has a release_id. The server checks its immutable study_hash, study version, and release-specific consent_version marker. The release mode determines whether data can be submitted. Demo launches do not save or submit response packets.

A case may include feedback with a scene, mode and two arrays a and b containing [action, start_seconds, duration_seconds]. feedback_start, feedback_restart and feedback_end use the final choice as target. extra_data on start records programmed duration, mode, scene, reduced-motion preference and enabled audio. feedback_audio_error marks a detected playback failure. These are software observations only. Audio delivery and subjective experience require separate verification. Final choice timing precedes the feedback. Retain raw JSON for nested fields.

## Event semantics

- **trial_start / trial_end** delimit one case. A repeated case receives a separate order index.
- **text_display** starts a displayed line and records configured text delay, scale, music setting and track. **text_revealed_early** records a request to finish the current line. **text_visible** measures elapsed time from starting that line to advancing. These intervals overlap. Playback settings do not establish that audio was audible or that the participant read the line.
- **choice_display** starts the current primary or follow-up decision clock. **investigate_object** records the target and time from the latest choice display. **information_menu** marks opening the alternative list. Returning from investigation redisplays the options and resets the clock.
- **hover** is pointer residence in seconds for mouse pointers on markers, list items and answers. Touch has no comparable hover measure. Unity tracks investigation objects.
- **info_visible** records a displayed information line until advance, pause or exit. Background time can be included. A sudden page close can leave the last interval unrecorded.
- **choice_made** stores the visible choice in target_id. Use choice_id for analysis. Direct a or b choices set final_choice immediately. The coin choice defers it until accept or reject. The follow-up records the scripted coin_outcome. **coin_toss** and **coin_presented** mark animation start and scheduled completion.
- **duration_sec** on browser-stage choices measures time since the most recent option display. Earlier browser records could include the investigation and its dialogue. Do not pool clients for latency analysis. Do not interpret elapsed time as reading time or hesitation.
- **pause, resume, blur, focus, resume_session, load_game** support timing review. Resume restarts the Web stage clock. Timings before and after interruptions should not be added without an explicit analysis policy. The recorded precision is not a calibration of display or input latency.

## Analysis tables

| Table | Unit | Interpretation |
|---|---|---|
| participants | profile tuple | Installation/run identifier plus local ID. Last profile metadata displayed. Web counts are profiles, not verified people |
| sessions | unique session ID | Run status, version, language settings, pool and consent marker |
| trials | case occurrence | Order, assigned and presented language, inspection sequence, summed hover and information visibility, primary and follow-up choices and times, final choice, interruption flag |
| route | Ordered list of started cases in browser-stage. Conditional routes can skip planned assignments |
| events | ordered observation | Raw event identifiers and timings with participant, session and revision keys. Keep original JSON for fields omitted from this normalized view |
| issues | flag | Input record number and session ID when available. One record can raise several flags |
| Summary | study × version × revision × client × source × case × language | Completed decisions, final A count, delegations, latency denominator and median primary latency |

The median excludes marked interrupted trials and missing times. Choice counts include completed decisions in incomplete sessions. Duplicate IDs retain the first record. Other issues do not automatically remove rows. Keep original files, document exclusion rules and check conflicts before analysis. Browser profile IDs change on a new run, so repeated visits by the same person are not detectable from them alone.

## Consent event in 2.4

A non-demo browser run records `consent` as the first event after opt-in, with the sheet language as `target_id`. The authored sheet is part of `study_hash`. Keep the matching package to resolve the version. A built-in offline notice uses the existing `demo-1` marker. The event documents an action on the client and cannot prove comprehension or identity. Client timestamps are separate from the server receipt clock. A receipt code belongs to the submission envelope only and is excluded from response JSON and CSV.
